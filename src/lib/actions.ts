"use server";

import { z } from "zod";
import { analyzeFeedbackSentiment } from "@/ai/flows/analyze-feedback-sentiment";
import { generateBlogSuggestions } from "@/ai/flows/generate-blog-suggestions";
import { revalidatePath } from "next/cache";
import { collection } from "firebase/firestore";
import { initializeFirebase, addDocumentNonBlocking } from "@/firebase";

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
