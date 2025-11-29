// src/app/blog/page.tsx
"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { blogs } from "@/lib/data";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import BlogDate from "@/components/blog-date";

const allCategories = ["All", ...Array.from(new Set(blogs.map(blog => blog.category)))];

export default function BlogPage() {
  const [selectedCategory, setSelectedCategory] = useState("All");

  const sortedBlogs = blogs.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
  const filteredBlogs = selectedCategory === "All"
    ? sortedBlogs
    : sortedBlogs.filter(blog => blog.category === selectedCategory);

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
        {filteredBlogs.map((blog) => {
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
                    <BlogDate dateString={blog.date} />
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
