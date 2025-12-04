'use client';
import { notFound } from "next/navigation";
import Image from "next/image";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import BlogSuggestions from "@/components/blog-suggestions";
import BlogDate from "@/components/blog-date";
import { useFirebase, useDoc, useMemoFirebase } from "@/firebase";
import { doc, collection } from "firebase/firestore";
import type { Blog } from "@/lib/definitions";
import { Skeleton } from "@/components/ui/skeleton";

export default function BlogPostPage({ params }: { params: { slug: string } }) {
  const { firestore } = useFirebase();

  const blogDocRef = useMemoFirebase(() => {
    if (!firestore || !params.slug) return null;
    return doc(collection(firestore, "blogEntries"), params.slug);
  }, [firestore, params.slug]);

  const { data: post, isLoading } = useDoc<Blog>(blogDocRef);

  if (isLoading) {
    return (
      <article className="container mx-auto max-w-4xl px-4 py-16">
        <header className="mb-8 text-center">
          <Skeleton className="h-12 w-3/4 mx-auto" />
          <Skeleton className="h-6 w-1/2 mx-auto mt-4" />
        </header>
        <Skeleton className="relative mb-8 h-96 w-full rounded-lg" />
        <div className="prose prose-lg dark:prose-invert max-w-none mx-auto">
          <Skeleton className="h-6 w-full" />
          <Skeleton className="h-6 w-full mt-4" />
          <Skeleton className="h-6 w-5/6 mt-4" />
        </div>
      </article>
    );
  }

  if (!post) {
    notFound();
  }

  const postImage = PlaceHolderImages.find((p) => p.id === post.imageId);

  return (
    <article className="container mx-auto max-w-4xl px-4 py-16">
      <header className="mb-8 text-center">
        <h1 className="text-4xl font-bold tracking-tight md:text-5xl">
          {post.title}
        </h1>
        <div className="mt-4 text-muted-foreground">
          <span>By {post.author} on </span>
          <BlogDate dateString={post.date} />
        </div>
      </header>

      {postImage && (
        <div className="relative mb-8 h-64 md:h-96 w-full">
          <Image
            src={postImage.imageUrl}
            alt={post.title}
            fill
            className="rounded-lg object-cover shadow-lg"
            priority
            data-ai-hint={postImage.imageHint}
          />
        </div>
      )}
      
      <div className="prose prose-lg dark:prose-invert max-w-none mx-auto text-foreground/90">
        <p className="lead text-xl text-muted-foreground">{post.description}</p>
        <div className="space-y-6 text-lg">
        {post.content.split('\n\n').map((paragraph, index) => (
          <p key={index}>{paragraph}</p>
        ))}
        </div>
      </div>

      <BlogSuggestions blogContent={post.content} />
    </article>
  );
}
