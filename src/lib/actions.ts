
"use server";

import { z } from "zod";
import { analyzeFeedbackSentiment } from "@/ai/flows/analyze-feedback-sentiment";
import { generateBlogSuggestions } from "@/ai/flows/generate-blog-suggestions";
import { revalidatePath } from "next/cache";
import { collection, doc } from "firebase/firestore";
import { getStorage, ref, uploadString, getDownloadURL, deleteObject } from "firebase/storage";
import { initializeFirebase, addDocumentNonBlocking, setDocumentNonBlocking, deleteDocumentNonBlocking } from "@/firebase";
import { slugify } from "./utils";
import { redirect } from "next/navigation";
import { v4 as uuidv4 } from 'uuid';

const feedbackSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters."),
  email: z.string().email("Please enter a valid email address."),
  feedback: z.string().min(10, "Feedback must be at least 10 characters."),
});

export type FeedbackFormState = {
  message: string;
  sentiment?: string;
  fields?: Record<string, string>;
  issues?: string[];
};

export async function handleFeedback(
  prevState: FeedbackFormState,
  formData: FormData
): Promise<FeedbackFormState> {
  const validatedFields = feedbackSchema.safeParse(
    Object.fromEntries(formData.entries())
  );

  if (!validatedFields.success) {
    const fields: Record<string, string> = {};
    for (const key of Object.keys(Object.fromEntries(formData.entries()))) {
      fields[key] = formData.get(key)?.toString() ?? "";
    }
    return {
      message: "Error: Please check the fields.",
      fields,
      issues: validatedFields.error.issues.map((issue) => issue.message),
    };
  }

  const feedbackText = validatedFields.data.feedback;

  try {
    const { firestore } = initializeFirebase();
    const feedbackCollection = collection(firestore, "feedback");
    
    addDocumentNonBlocking(feedbackCollection, {
      ...validatedFields.data,
      submissionDate: new Date().toISOString(),
    });
    
    const sentimentAnalysis = await analyzeFeedbackSentiment({ feedbackText });

    revalidatePath("/feedback");

    return {
      message: `Thank you for your feedback! Our AI analyzed its sentiment as:`,
      sentiment: sentimentAnalysis.sentiment,
    };
  } catch (error) {
    console.error("Error handling feedback:", error);
    return {
      message: "An unexpected error occurred. Please try again later.",
      fields: validatedFields.data,
    };
  }
}

export type BlogSuggestionState = {
    suggestions?: string[];
    error?: string;
}

export async function getBlogSuggestions(blogContent: string): Promise<BlogSuggestionState> {
    if (!blogContent) {
        return { error: "Blog content is empty." };
    }
    try {
        const result = await generateBlogSuggestions({ blogContent });
        return { suggestions: result.suggestions };
    } catch (error) {
        console.error("Error generating blog suggestions:", error);
        return { error: "Failed to generate suggestions. Please try again." };
    }
}

const fileSchema = z.object({
    image: z
        .any()
        .refine((file) => file?.size > 0, "Image is required.")
        .refine(
            (file) => file?.size < 5 * 1024 * 1024,
            "Max image size is 5MB."
        )
        .refine(
            (file) => ["image/jpeg", "image/png", "image/webp"].includes(file?.type),
            "Only .jpg, .png, and .webp formats are supported."
        ),
});

const blogPostSchema = z.object({
    title: z.string().min(5, 'Title must be at least 5 characters.'),
    description: z.string().min(10, 'Description must be at least 10 characters.'),
    content: z.string().min(50, 'Content must be at least 50 characters.'),
    author: z.string().min(3, 'Author name must be at least 3 characters.'),
    category: z.string().min(3, 'Category must be at least 3 characters.'),
    imageUrl: z.string().optional(),
});


export type BlogFormState = {
    message?: string;
    issues?: string[];
    fields?: Record<string, string>;
}

async function uploadImageToStorage(image: File): Promise<string> {
    const { storage } = initializeFirebase();
    const fileExtension = image.name.split('.').pop();
    const fileName = `${uuidv4()}.${fileExtension}`;
    const storageRef = ref(storage, `blog-images/${fileName}`);
    
    const arrayBuffer = await image.arrayBuffer();
    const buffer = Buffer.from(arrayBuffer);
    const base64 = buffer.toString('base64');
    const dataUrl = `data:${image.type};base64,${base64}`;

    await uploadString(storageRef, dataUrl, 'data_url');
    const downloadUrl = await getDownloadURL(storageRef);
    return downloadUrl;
}

export async function createBlogPost(prevState: BlogFormState, formData: FormData): Promise<BlogFormState> {
    const rawData = Object.fromEntries(formData.entries());
    const imageFile = rawData.image as File;

    const validatedFields = blogPostSchema.safeParse(rawData);
     if (!validatedFields.success) {
        const fields: Record<string, string> = {};
        for (const key of Object.keys(rawData)) {
            fields[key] = formData.get(key)?.toString() ?? "";
        }
        return {
            message: "Please fix the errors below.",
            issues: validatedFields.error.issues.map((issue) => issue.message),
            fields
        };
    }
    
    const validatedFile = fileSchema.safeParse({ image: imageFile });
    if (!validatedFile.success) {
        const fields: Record<string, string> = {};
        for (const key of Object.keys(rawData)) {
            fields[key] = formData.get(key)?.toString() ?? "";
        }
        return {
            message: "Please fix the errors below.",
            issues: validatedFile.error.issues.map((issue) => issue.message),
            fields
        };
    }

    const { firestore } = initializeFirebase();
    if (!firestore) {
        return { message: "Database not available. Please try again later." };
    }

    try {
        const imageUrl = await uploadImageToStorage(imageFile);
        const slug = slugify(validatedFields.data.title);
        const postRef = doc(firestore, 'blogEntries', slug);
        
        const newPost = {
            ...validatedFields.data,
            id: slug,
            slug: slug,
            imageUrl,
            date: new Date().toISOString().split('T')[0], // YYYY-MM-DD
        };
        
        setDocumentNonBlocking(postRef, newPost, { merge: false });

        revalidatePath('/blog');
        revalidatePath('/blog/new');
    
    } catch (e) {
        console.error(e);
        return { message: "Failed to create post. Please try again." }
    }

    redirect('/blog');
}

export async function updateBlogPost(slug: string, prevState: BlogFormState, formData: FormData): Promise<BlogFormState> {
    const { firestore, storage } = initializeFirebase();
    const intent = formData.get('intent');
    const rawData = Object.fromEntries(formData.entries());

    if (intent === 'delete') {
        try {
            const postRef = doc(firestore, 'blogEntries', slug);
            
            // Delete associated image from storage
            const imageUrl = formData.get('imageUrl')?.toString();
            if (imageUrl) {
                try {
                    const imageRef = ref(storage, imageUrl);
                    await deleteObject(imageRef);
                } catch (storageError: any) {
                    // Log error but don't block deletion of post if image deletion fails
                    console.warn(`Could not delete image ${imageUrl} from storage:`, storageError);
                }
            }

            deleteDocumentNonBlocking(postRef);
            revalidatePath('/blog');
            revalidatePath(`/blog/edit/${slug}`);
        } catch (e) {
            return { message: "Failed to delete post. Please try again." };
        }
        redirect('/blog');
    }

    if (intent === 'update') {
        const imageFile = rawData.image as File;

        const validatedFields = blogPostSchema.safeParse(rawData);

        if (!validatedFields.success) {
            const fields: Record<string, string> = {};
            for (const key of Object.keys(rawData)) {
                if (key !== 'intent') {
                    fields[key] = formData.get(key)?.toString() ?? "";
                }
            }
            return {
                message: "Please fix the errors below.",
                issues: validatedFields.error.issues.map((issue) => issue.message),
                fields
            };
        }
        
        const postRef = doc(firestore, 'blogEntries', slug);
        const newSlug = slugify(validatedFields.data.title);

        try {
            let newImageUrl = formData.get('imageUrl')?.toString();

            // If a new image is uploaded, upload it and delete the old one
            if (imageFile && imageFile.size > 0) {
                 const validatedFile = fileSchema.safeParse({ image: imageFile });
                 if (!validatedFile.success) {
                     return { 
                         message: "Image validation failed.", 
                         issues: validatedFile.error.issues.map(i => i.message)
                    };
                 }

                // Delete old image
                if (newImageUrl) {
                   try {
                        const oldImageRef = ref(storage, newImageUrl);
                        await deleteObject(oldImageRef);
                    } catch (storageError: any) {
                        console.warn(`Could not delete old image ${newImageUrl}:`, storageError);
                    }
                }
                // Upload new image
                newImageUrl = await uploadImageToStorage(imageFile);
            }
            
            const postData = {
                ...validatedFields.data,
                imageUrl: newImageUrl
            };


            // If slug changes, we need to create a new document and delete the old one
            if (slug !== newSlug) {
                 const newPostRef = doc(firestore, 'blogEntries', newSlug);
                 const fullPostData = {
                    ...postData,
                    id: newSlug,
                    slug: newSlug,
                    date: new Date().toISOString().split('T')[0],
                };
                setDocumentNonBlocking(newPostRef, fullPostData, { merge: false });
                deleteDocumentNonBlocking(postRef);

            } else {
                setDocumentNonBlocking(postRef, postData, { merge: true });
            }
           
            revalidatePath('/blog');
            revalidatePath(`/blog/${slug}`);
            if (slug !== newSlug) {
                revalidatePath(`/blog/${newSlug}`);
            }
             revalidatePath(`/blog/edit/${slug}`);
             revalidatePath(`/blog/edit/${newSlug}`);

        } catch (e) {
            console.error(e);
            return { message: "Failed to update post. Please try again." };
        }

        if (slug !== newSlug) {
            redirect(`/blog/edit/${newSlug}`);
        }

        return { message: "Post updated successfully!" };
    }
    
    return { message: "Invalid action."};
}
