import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Download, Github, Linkedin, Mail } from "lucide-react";
import { PlaceHolderImages } from "@/lib/placeholder-images";

export default function AboutPage() {
    const profileImage = PlaceHolderImages.find(p => p.id === 'profile-picture');

  return (
    <div className="container mx-auto max-w-4xl px-4 py-16">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12 items-center">
        <div className="md:col-span-1 flex justify-center">
            {profileImage && (
                <Image
                    src={profileImage.imageUrl}
                    alt={profileImage.description}
                    width={250}
                    height={250}
                    className="rounded-full object-cover shadow-2xl aspect-square"
                    data-ai-hint={profileImage.imageHint}
                />
            )}
        </div>
        <div className="md:col-span-2">
          <h1 className="text-4xl md:text-5xl font-bold tracking-tight">
            About Me
          </h1>
          <p className="mt-6 text-lg text-muted-foreground">
            Hello! I&apos;m Nicole Charlly A. Matanguihan, a passionate and driven student currently pursuing my degree at{" "}
            <span className="font-semibold text-foreground">New Era University</span>. My journey into the world of technology is fueled by a deep curiosity for how things work and a desire to build secure, efficient, and scalable digital solutions.
          </p>
          <p className="mt-4 text-lg text-muted-foreground">
            I am particularly fascinated by the intersection of cloud computing and cybersecurity. I believe that a secure cloud infrastructure is the backbone of modern innovation, and I am dedicated to mastering the skills needed to protect it. My coursework and personal projects are focused on gaining hands-on experience with leading cloud platforms and security tools.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <Button asChild size="lg">
              <a href="/resume.pdf" download>
                <Download className="mr-2 h-5 w-5" />
                Download Resume
              </a>
            </Button>
            <div className="flex items-center gap-2">
                <Button variant="outline" size="icon" asChild>
                    <a href="https://github.com" target="_blank" rel="noopener noreferrer">
                        <Github className="h-5 w-5" />
                        <span className="sr-only">GitHub</span>
                    </a>
                </Button>
                <Button variant="outline" size="icon" asChild>
                    <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer">
                        <Linkedin className="h-5 w-5" />
                        <span className="sr-only">LinkedIn</span>
                    </a>
                </Button>
                <Button variant="outline" size="icon" asChild>
                    <a href="mailto:email@example.com">
                        <Mail className="h-5 w-5" />
                        <span className="sr-only">Email</span>
                    </a>
                </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
