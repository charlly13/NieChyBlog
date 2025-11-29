import Image from "next/image";
import Link from "next/link";
import { blogs } from "@/lib/data";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

export default function BlogPage() {
  const sortedBlogs = blogs.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

  return (
    <div className="container mx-auto max-w-6xl px-4 py-16">
      <div className="text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-bold tracking-tight">
          Cybersecurity Blog
        </h1>
        <p className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground">
          Thoughts and insights on cybersecurity, cloud, and technology.
        </p>
      </div>

      <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
        {sortedBlogs.map((blog) => {
          const blogImage = PlaceHolderImages.find(p => p.id === blog.imageId);
          return (
            <Link key={blog.slug} href={`/blog/${blog.slug}`} className="group">
              <Card className="h-full flex flex-col overflow-hidden transition-all group-hover:shadow-xl group-hover:-translate-y-1">
                {blogImage && (
                  <div className="overflow-hidden">
                    <Image
                      src={blogImage.imageUrl}
                      alt={blog.title}
                      width={600}
                      height={400}
                      className="h-48 w-full object-cover transition-transform duration-300 group-hover:scale-105"
                      data-ai-hint={blogImage.imageHint}
                    />
                  </div>
                )}
                <CardHeader>
                  <CardTitle className="group-hover:text-primary transition-colors">{blog.title}</CardTitle>
                  <CardDescription>
                    <time dateTime={blog.date}>{new Date(blog.date).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}</time>
                  </CardDescription>
                </CardHeader>
                <CardContent className="flex-grow">
                  <p className="text-muted-foreground line-clamp-3">{blog.description}</p>
                </CardContent>
              </Card>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
