
'use client';

import { useActionState } from "react";
import { useFirebase, useDoc, useMemoFirebase } from "@/firebase";
import { doc, collection } from "firebase/firestore";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Blog } from "@/lib/definitions";
import { updateBlogPost, type BlogFormState } from "@/lib/actions";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { useFormStatus } from "react-dom";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { AlertCircle, Trash2 } from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" disabled={pending} name="intent" value="update">
      {pending ? "Updating..." : "Update Post"}
    </Button>
  );
}

function DeleteButton() {
    const { pending } = useFormStatus();
    return (
        <Button variant="destructive" name="intent" value="delete" disabled={pending}>
            <Trash2 className="mr-2 h-4 w-4" />
            {pending ? "Deleting..." : "Delete Post"}
        </Button>
    )
}

export default function EditBlogPostPage({ params }: { params: { slug: string } }) {
  const { firestore } = useFirebase();

  const blogDocRef = useMemoFirebase(() => {
    if (!firestore) return null;
    return doc(collection(firestore, "blogEntries"), params.slug);
  }, [firestore, params.slug]);

  const { data: post, isLoading } = useDoc<Blog>(blogDocRef);

  const initialState: BlogFormState = {};
  const updateBlogPostWithSlug = updateBlogPost.bind(null, params.slug);
  const [state, formAction] = useActionState(updateBlogPostWithSlug, initialState);

  if (isLoading) {
    return (
        <div className="container mx-auto max-w-2xl px-4 py-16">
            <div className="flex justify-between items-center mb-8">
                <Skeleton className="h-10 w-64" />
                <Skeleton className="h-10 w-24" />
            </div>
            <Card>
                <CardHeader>
                    <Skeleton className="h-8 w-48" />
                    <Skeleton className="h-4 w-96 mt-2" />
                </CardHeader>
                <CardContent className="space-y-6">
                    <div className="space-y-2">
                        <Skeleton className="h-4 w-16" />
                        <Skeleton className="h-10 w-full" />
                    </div>
                     <div className="space-y-2">
                        <Skeleton className="h-4 w-16" />
                        <Skeleton className="h-20 w-full" />
                    </div>
                    <div className="space-y-2">
                        <Skeleton className="h-4 w-16" />
                        <Skeleton className="h-40 w-full" />
                    </div>
                    <div className="flex gap-4">
                        <Skeleton className="h-10 w-28" />
                        <Skeleton className="h-10 w-28" />
                    </div>
                </CardContent>
            </Card>
        </div>
    );
  }

  if (!post) {
    notFound();
  }

  return (
    <div className="container mx-auto max-w-2xl px-4 py-16">
       <div className="flex justify-between items-center mb-8">
        <h1 className="text-4xl font-bold">Edit Blog Post</h1>
        <Button variant="outline" asChild>
          <Link href="/admin/blog">Cancel</Link>
        </Button>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Editing &quot;{post.title}&quot;</CardTitle>
          <CardDescription>
            Make your changes below and click save.
          </CardDescription>
        </CardHeader>
        <CardContent>
           <form action={formAction} className="space-y-6">
            {state.message && state.issues && (
              <Alert variant="destructive">
                <AlertCircle className="h-4 w-4" />
                <AlertTitle>{state.message}</AlertTitle>
                <AlertDescription>
                  <ul className="list-disc list-inside">
                    {state.issues.map(issue => <li key={issue}>{issue}</li>)}
                  </ul>
                </AlertDescription>
              </Alert>
            )}
             {state.message && !state.issues && (
                 <Alert>
                    <AlertCircle className="h-4 w-4" />
                    <AlertTitle>{state.message}</AlertTitle>
                </Alert>
             )}

            <div className="space-y-2">
              <Label htmlFor="title">Title</Label>
              <Input
                id="title"
                name="title"
                placeholder="Your blog post title"
                defaultValue={state.fields?.title ?? post.title}
                required
              />
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="description">Description</Label>
              <Textarea
                id="description"
                name="description"
                placeholder="A short summary of your post"
                defaultValue={state.fields?.description ?? post.description}
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="content">Content</Label>
              <Textarea
                id="content"
                name="content"
                placeholder="Write your blog post here..."
                rows={10}
                defaultValue={state.fields?.content ?? post.content}
                required
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                    <Label htmlFor="author">Author</Label>
                    <Input id="author" name="author" defaultValue={state.fields?.author ?? post.author} required />
                </div>
                <div className="space-y-2">
                    <Label htmlFor="category">Category</Label>
                    <Input id="category" name="category" placeholder="e.g., Cybersecurity" defaultValue={state.fields?.category ?? post.category} required />
                </div>
            </div>
            
            <div className="space-y-2">
                <Label htmlFor="imageId">Image ID</Label>
                <Input id="imageId" name="imageId" placeholder="e.g., blog-intro-security" defaultValue={state.fields?.imageId ?? post.imageId} required />
                 <p className="text-sm text-muted-foreground">
                    Find available IDs in <code className="bg-muted px-1 rounded">src/lib/placeholder-images.json</code>
                 </p>
            </div>

            <div className="flex justify-between items-center">
                <div className="flex gap-4">
                    <SubmitButton />
                    <Button variant="outline" type="reset">Reset</Button>
                </div>
                <DeleteButton />
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
