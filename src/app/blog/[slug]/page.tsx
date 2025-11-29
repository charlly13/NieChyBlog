import { notFound } from "next/navigation";
import Image from "next/image";
import { blogs } from "@/lib/data";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import BlogSuggestions from "@/components/blog-suggestions";
import { Badge } from "@/components/ui/badge";

export async function generateStaticParams() {
  return blogs.map((post) => ({
    slug: post.slug,
  }));
}

export default function BlogPostPage({ params }: { params: { slug: string } }) {
  const post = blogs.find((p) => p.slug === params.slug);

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
          <time dateTime={post.date}>
            {new Date(post.date).toLocaleDateString("en-US", {
              year: "numeric",
              month: "long",
              day: "numeric",
            })}
          </time>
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
