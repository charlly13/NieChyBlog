"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { getBlogSuggestions, type BlogSuggestionState } from "@/lib/actions";
import { Loader2, Wand2 } from "lucide-react";

interface BlogSuggestionsProps {
  blogContent: string;
}

export default function BlogSuggestions({ blogContent }: BlogSuggestionsProps) {
  const [state, setState] = useState<BlogSuggestionState>({});
  const [isLoading, setIsLoading] = useState(false);

  const handleGetSuggestions = async () => {
    setIsLoading(true);
    setState({});
    const result = await getBlogSuggestions(blogContent);
    setState(result);
    setIsLoading(false);
  };

  return (
    <div className="mt-16 border-t pt-8">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Wand2 className="text-primary"/>
            AI-Powered Content Ideas
          </CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-muted-foreground mb-4">
            Curious what could come next? Click the button to generate related blog post ideas based on this article.
          </p>
          <Button onClick={handleGetSuggestions} disabled={isLoading}>
            {isLoading ? (
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
            ) : (
              <Wand2 className="mr-2 h-4 w-4" />
            )}
            Generate Suggestions
          </Button>

          {state.suggestions && (
            <div className="mt-6">
              <h4 className="font-semibold mb-2">Here are some ideas:</h4>
              <ul className="list-disc list-inside space-y-2 text-muted-foreground">
                {state.suggestions.map((suggestion, index) => (
                  <li key={index}>{suggestion}</li>
                ))}
              </ul>
            </div>
          )}
          {state.error && (
            <p className="mt-4 text-destructive">{state.error}</p>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
