
'use client';
import { useActionState } from "react";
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
import { createBlogPost, type BlogFormState } from "@/lib/actions";
import { useFormStatus } from "react-dom";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { AlertCircle } from "lucide-react";
import Link from "next/link";


function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" disabled={pending}>
      {pending ? "Creating..." : "Create Post"}
    </Button>
  );
}

export default function NewBlogPostPage() {
    const initialState: BlogFormState = {};
    const [state, formAction] = useActionState(createBlogPost, initialState);

  return (
    <div className="container mx-auto max-w-2xl px-4 py-16">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-4xl font-bold">Create New Blog Post</h1>
        <Button variant="outline" asChild>
          <Link href="/blog">Cancel</Link>
        </Button>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Blog Post Details</CardTitle>
          <CardDescription>
            Fill out the form below to create a new blog post.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form action={formAction} className="space-y-6">
            {state.message && (
              <Alert variant={state.issues ? "destructive" : "default"}>
                <AlertCircle className="h-4 w-4" />
                <AlertTitle>{state.message}</AlertTitle>
                {state.issues && (
                    <AlertDescription>
                        <ul className="list-disc list-inside">
                            {state.issues.map(issue => <li key={issue}>{issue}</li>)}
                        </ul>
                    </AlertDescription>
                )}
              </Alert>
            )}

            <div className="space-y-2">
              <Label htmlFor="title">Title</Label>
              <Input
                id="title"
                name="title"
                placeholder="Your blog post title"
                defaultValue={state.fields?.title}
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="description">Description</Label>
              <Textarea
                id="description"
                name="description"
                placeholder="A short summary of your post"
                defaultValue={state.fields?.description}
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
                defaultValue={state.fields?.content}
                required
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                    <Label htmlFor="author">Author</Label>
                    <Input id="author" name="author" defaultValue="Nicole Charlly A. Matanguihan" required />
                </div>
                <div className="space-y-2">
                    <Label htmlFor="category">Category</Label>
                    <Input id="category" name="category" placeholder="e.g., Cybersecurity" defaultValue={state.fields?.category} required />
                </div>
            </div>
            
            <div className="space-y-2">
                <Label htmlFor="image">Featured Image</Label>
                <Input id="image" name="image" type="file" required accept="image/png, image/jpeg, image/webp" />
                 <p className="text-sm text-muted-foreground">
                    Upload an image for the blog post (max 5MB).
                 </p>
            </div>


            <div className="flex gap-4">
                <SubmitButton />
                <Button variant="outline" type="reset">Clear</Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
