
"use server";

import { z } from "zod";
import { analyzeFeedbackSentiment } from "@/ai/flows/analyze-feedback-sentiment";
import { generateBlogSuggestions } from "@/ai/flows/generate-blog-suggestions";
import { revalidatePath } from "next/cache";
import { collection, doc, deleteDoc } from "firebase/firestore";
import { initializeFirebase, addDocumentNonBlocking, setDocumentNonBlocking, deleteDocumentNonBlocking } from "@/firebase";
import { slugify } from "./utils";
import { redirect } from "next/navigation";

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

const blogPostSchema = z.object({
    title: z.string().min(5, 'Title must be at least 5 characters.'),
    description: z.string().min(10, 'Description must be at least 10 characters.'),
    content: z.string().min(50, 'Content must be at least 50 characters.'),
    author: z.string().min(3, 'Author name must be at least 3 characters.'),
    category: z.string().min(3, 'Category must be at least 3 characters.'),
    imageId: z.string().min(3, 'Image ID must be at least 3 characters.')
});


export type BlogFormState = {
    message?: string;
    issues?: string[];
    fields?: Record<string, string>;
}

export async function createBlogPost(prevState: BlogFormState, formData: FormData): Promise<BlogFormState> {
    const validatedFields = blogPostSchema.safeParse(Object.fromEntries(formData.entries()));

    if (!validatedFields.success) {
        const fields: Record<string, string> = {};
        for (const key of Object.keys(Object.fromEntries(formData.entries()))) {
            fields[key] = formData.get(key)?.toString() ?? "";
        }
        return {
            message: "Please fix the errors below.",
            issues: validatedFields.error.issues.map((issue) => issue.message),
            fields
        };
    }

    const { firestore } = initializeFirebase();
    if (!firestore) {
        return { message: "Database not available. Please try again later." };
    }

    const slug = slugify(validatedFields.data.title);
    const postRef = doc(firestore, 'blogEntries', slug);

    try {
        const newPost = {
            ...validatedFields.data,
            id: slug,
            slug: slug,
            date: new Date().toISOString().split('T')[0], // YYYY-MM-DD
        };
        
        setDocumentNonBlocking(postRef, newPost, { merge: false });

        revalidatePath('/blog');
        revalidatePath('/admin/blog');
    
    } catch (e) {
        return { message: "Failed to create post. Please try again." }
    }

    redirect('/admin/blog');
}

export async function updateBlogPost(slug: string, prevState: BlogFormState, formData: FormData): Promise<BlogFormState> {
    const { firestore } = initializeFirebase();
    const intent = formData.get('intent');

    if (intent === 'delete') {
        try {
            const postRef = doc(firestore, 'blogEntries', slug);
            deleteDocumentNonBlocking(postRef);
            revalidatePath('/blog');
            revalidatePath('/admin/blog');
        } catch (e) {
            return { message: "Failed to delete post. Please try again." };
        }
        redirect('/admin/blog');
    }

    if (intent === 'update') {
        const validatedFields = blogPostSchema.safeParse(Object.fromEntries(formData.entries()));

        if (!validatedFields.success) {
            const fields: Record<string, string> = {};
            for (const key of Object.keys(Object.fromEntries(formData.entries()))) {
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
            // If slug changes, we need to create a new document and delete the old one
            if (slug !== newSlug) {
                 const newPostRef = doc(firestore, 'blogEntries', newSlug);
                 const postData = {
                    ...validatedFields.data,
                    id: newSlug,
                    slug: newSlug,
                    date: new Date().toISOString().split('T')[0],
                };
                setDocumentNonBlocking(newPostRef, postData, { merge: false });
                deleteDocumentNonBlocking(postRef);

            } else {
                 const postData = {
                    ...validatedFields.data,
                };
                setDocumentNonBlocking(postRef, postData, { merge: true });
            }
           
            revalidatePath('/blog');
            revalidatePath(`/blog/${slug}`);
            if (slug !== newSlug) {
                revalidatePath(`/blog/${newSlug}`);
            }
            revalidatePath('/admin/blog');

        } catch (e) {
            return { message: "Failed to update post. Please try again." };
        }

        if (slug !== newSlug) {
            redirect('/admin/blog');
        }

        return { message: "Post updated successfully!" };
    }
    
    return { message: "Invalid action."};
}
