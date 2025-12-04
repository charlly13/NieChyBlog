
'use server';

import { z } from 'zod';
import {
  getAuth,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
} from 'firebase/auth';
import { initializeFirebase } from '@/firebase';
import { redirect } from 'next/navigation';
import { revalidatePath } from 'next/cache';
import { FirebaseError } from 'firebase/app';

const emailSchema = z.string().email('Please enter a valid email address.');
const passwordSchema = z.string().min(6, 'Password must be at least 6 characters.');

const signUpSchema = z.object({
    email: emailSchema,
    password: passwordSchema,
});

const signInSchema = z.object({
    email: emailSchema,
    password: passwordSchema,
});


export type AuthFormState = {
  message?: string;
  issues?: string[];
  fields?: Record<string, string>;
};

function getFirebaseErrorMessage(error: unknown): string {
    if (error instanceof FirebaseError) {
        switch (error.code) {
            case 'auth/email-already-in-use':
                return 'This email is already in use. Please sign in or use a different email.';
            case 'auth/user-not-found':
            case 'auth/wrong-password':
            case 'auth/invalid-credential':
                 return 'Invalid email or password. Please try again.';
            case 'auth/weak-password':
                return 'The password is too weak. Please use at least 6 characters.';
            default:
                return error.message;
        }
    }
    if (error instanceof Error) {
        return error.message;
    }
    return 'An unknown error occurred.';
}


export async function handleSignUp(
  prevState: AuthFormState,
  formData: FormData
): Promise<AuthFormState> {
  const validatedFields = signUpSchema.safeParse(
    Object.fromEntries(formData.entries())
  );

  if (!validatedFields.success) {
    return {
      message: 'Please fix the errors below.',
      issues: validatedFields.error.issues.map((issue) => issue.message),
    };
  }
  
  const { email, password } = validatedFields.data;

  try {
    const { auth } = initializeFirebase();
    await createUserWithEmailAndPassword(auth, email, password);
    // Successful creation will be redirected by the auth state listener
  } catch (e) {
    return { message: getFirebaseErrorMessage(e) };
  }

  redirect('/admin/blog');
}


export async function handleSignIn(
  prevState: AuthFormState,
  formData: FormData
): Promise<AuthFormState> {
    const validatedFields = signInSchema.safeParse(Object.fromEntries(formData.entries()));

    if (!validatedFields.success) {
        return {
            message: 'Invalid email or password.',
            issues: validatedFields.error.issues.map((issue) => issue.message),
        }
    }

    const { email, password } = validatedFields.data;

    try {
        const { auth } = initializeFirebase();
        await signInWithEmailAndPassword(auth, email, password);
    } catch (e) {
        return { message: getFirebaseErrorMessage(e) };
    }

    redirect('/admin/blog');
}


export async function handleSignOut() {
    const { auth } = initializeFirebase();
    await signOut(auth);
    revalidatePath('/');
    redirect('/');
}
