"use client";

import { useState, useEffect } from "react";

export default function BlogDate({ dateString }: { dateString: string }) {
  const [formattedDate, setFormattedDate] = useState("");

  useEffect(() => {
    setFormattedDate(
      new Date(dateString).toLocaleDateString("en-US", {
        year: "numeric",
        month: "long",
        day: "numeric",
      })
    );
  }, [dateString]);

  if (!formattedDate) {
    // Render a placeholder or nothing on the server and initial client render
    return <time dateTime={dateString}></time>;
  }

  return <time dateTime={dateString}>{formattedDate}</time>;
}
