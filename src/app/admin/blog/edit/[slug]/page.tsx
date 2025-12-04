// This is a placeholder file for the edit blog post page.
// We will build this out in the next steps.

export default function EditBlogPostPage({ params }: { params: { slug: string } }) {
  return (
    <div className="container mx-auto max-w-2xl px-4 py-16">
      <h1 className="text-4xl font-bold">Edit Blog Post</h1>
      <p className="mt-4 text-muted-foreground">
        This is where the form to edit the blog post with slug "{params.slug}" will go.
      </p>
    </div>
  );
}
