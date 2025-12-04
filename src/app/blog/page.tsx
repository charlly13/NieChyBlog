// src/app/blog/page.tsx
"use client";

import { useState, useMemo } from "react";
import Image from "next/image";
import Link from "next/link";
import { useCollection, useFirebase, useMemoFirebase } from "@/firebase";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import BlogDate from "@/components/blog-date";
import { collection, orderBy, query } from "firebase/firestore";
import type { Blog } from "@/lib/definitions";
import { Skeleton } from "@/components/ui/skeleton";
import { PlusCircle } from "lucide-react";

export default function BlogPage() {
  const { firestore } = useFirebase();
  const [selectedCategory, setSelectedCategory] = useState("All");

  const blogsQuery = useMemoFirebase(() => {
    if (!firestore) return null;
    return query(collection(firestore, "blogEntries"), orderBy("date", "desc"));
  }, [firestore]);

  const { data: blogs, isLoading } = useCollection<Blog>(blogsQuery);

  const allCategories = useMemo(() => {
    if (!blogs) return ["All"];
    return ["All", ...Array.from(new Set(blogs.map(blog => blog.category)))];
  }, [blogs]);

  const filteredBlogs = useMemo(() => {
    if (!blogs) return [];
    if (selectedCategory === "All") {
      return blogs;
    }
    return blogs.filter(blog => blog.category === selectedCategory);
  }, [blogs, selectedCategory]);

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

       <div className="flex justify-center items-center mb-8">
        <Button asChild>
          <Link href="/blog/new">
            <PlusCircle className="mr-2 h-4 w-4" />
            New Post
          </Link>
        </Button>
      </div>

      <div className="flex justify-center flex-wrap gap-2 mb-8">
        {allCategories.map(category => (
          <Button
            key={category}
            variant={selectedCategory === category ? "default" : "outline"}
            onClick={() => setSelectedCategory(category)}
          >
            {category}
          </Button>
        ))}
      </div>

      <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
        {isLoading && Array.from({ length: 3 }).map((_, i) => (
          <Card key={i} className="flex flex-col">
            <Skeleton className="h-48 w-full" />
            <CardHeader>
              <Skeleton className="h-6 w-3/4" />
              <Skeleton className="h-4 w-1/2" />
            </CardHeader>
            <CardContent>
              <Skeleton className="h-4 w-full" />
              <Skeleton className="h-4 w-full mt-2" />
              <Skeleton className="h-4 w-2/3 mt-2" />
            </CardContent>
          </Card>
        ))}
        {!isLoading && filteredBlogs.map((blog) => {
          const blogImage = PlaceHolderImages.find(p => p.id === blog.imageId);
          return (
            <div key={blog.slug} className="group relative">
               <Button asChild variant="outline" size="sm" className="absolute top-4 right-4 z-10 opacity-0 group-hover:opacity-100 transition-opacity">
                <Link href={`/blog/edit/${blog.slug}`}>Edit</Link>
              </Button>
              <Link href={`/blog/${blog.slug}`}>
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
                      <BlogDate dateString={blog.date} />
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="flex-grow">
                    <p className="text-muted-foreground line-clamp-3">{blog.description}</p>
                  </CardContent>
                </Card>
              </Link>
            </div>
          );
        })}
      </div>
    </div>
  );
}
