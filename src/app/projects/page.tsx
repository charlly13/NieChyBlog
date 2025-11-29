
import Image from "next/image";
import { projects } from "@/lib/data";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { ExternalLink, Github } from "lucide-react";
import { Separator } from "@/components/ui/separator";

export default function ProjectsPage() {
  return (
    <div className="container mx-auto max-w-5xl px-4 py-16">
      <div className="text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-bold tracking-tight">
          My Projects
        </h1>
        <p className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground">
          A collection of my work, from cloud infrastructure to web security tools. Please note that the live demos and source code are not yet linked.
        </p>
      </div>

      <div className="space-y-16">
        {projects.map((project, index) => {
          const projectImage = PlaceHolderImages.find(p => p.id === project.imageId);
          const isReversed = index % 2 !== 0;

          return (
            <div key={project.id} id={project.id}>
              <div className={`grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 items-center`}>
                <div className={`relative ${isReversed ? 'md:order-2' : ''}`}>
                    {projectImage && (
                        <Image
                            src={projectImage.imageUrl}
                            alt={project.title}
                            width={600}
                            height={400}
                            className="rounded-lg object-cover shadow-lg"
                            data-ai-hint={projectImage.imageHint}
                        />
                    )}
                </div>
                <div className={`${isReversed ? 'md:order-1' : ''}`}>
                  <h2 className="text-3xl font-bold">{project.title}</h2>
                  <p className="mt-4 text-muted-foreground text-lg">{project.longDescription}</p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {project.technologies.map((tech) => (
                      <Badge key={tech} variant="secondary">{tech}</Badge>
                    ))}
                  </div>
                  <div className="mt-6 flex gap-4">
                    {project.liveLink && (
                      <Button asChild disabled>
                        <a href={project.liveLink} target="_blank" rel="noopener noreferrer">
                          <ExternalLink className="mr-2 h-4 w-4" /> Live Demo
                        </a>
                      </Button>
                    )}
                    {project.repoLink && (
                      <Button variant="outline" asChild disabled>
                        <a href={project.repoLink} target="_blank" rel="noopener noreferrer">
                          <Github className="mr-2 h-4 w-4" /> Source Code
                        </a>
                      </Button>
                    )}
                  </div>
                </div>
              </div>
              {index < projects.length - 1 && <Separator className="mt-16" />}
            </div>
          );
        })}
      </div>
    </div>
  );
}
