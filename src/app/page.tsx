
import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ArrowRight, Cloud, Code, ShieldCheck, Cog, Network, Handshake } from "lucide-react";
import { projects, skills } from "@/lib/data";
import { PlaceHolderImages } from "@/lib/placeholder-images";

export default function Home() {
  const featuredProjects = projects.slice(0, 3);
  const profileImage = PlaceHolderImages.find(p => p.id === 'profile-picture');

  return (
    <div className="container mx-auto px-4 py-8 md:py-16">
      <section className="text-center">
        <div className="mx-auto mb-8 h-32 w-32 md:h-40 md:w-40">
          {profileImage && (
            <Image
              src={profileImage.imageUrl}
              alt={profileImage.description}
              width={160}
              height={160}
              className="rounded-full object-cover shadow-lg"
              data-ai-hint={profileImage.imageHint}
            />
          )}
        </div>
        <h1 className="text-4xl font-bold tracking-tight text-foreground md:text-6xl">
          Nicole Charlly A. Matanguihan
        </h1>
        <p className="mx-auto mt-4 max-w-2xl text-lg text-muted-foreground md:text-xl">
          Aspiring IT professional with a passion for cloud technologies and cybersecurity.
          Exploring the digital frontier one project at a time.
        </p>
        <div className="mt-8 flex justify-center gap-4">
          <Button asChild size="lg">
            <Link href="/projects">My Work <ArrowRight className="ml-2" /></Link>
          </Button>
          <Button asChild variant="outline" size="lg">
            <Link href="/about">About Me</Link>
          </Button>
        </div>
      </section>

      <section id="skills" className="mt-20 md:mt-28">
        <h2 className="text-center text-3xl font-bold md:text-4xl">Technical Skills & Competencies</h2>
        <p className="text-center mt-2 text-muted-foreground">A selection of my technical abilities and certifications.</p>
        <div className="mt-8 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          <Card>
            <CardHeader className="flex-row items-center gap-4">
              <Cloud className="h-8 w-8 text-primary" />
              <CardTitle>Cloud & Virtualization</CardTitle>
            </CardHeader>
            <CardContent className="flex flex-wrap gap-2">
              {skills.cloud.map(skill => <Badge key={skill} variant="secondary">{skill}</Badge>)}
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex-row items-center gap-4">
              <Code className="h-8 w-8 text-primary" />
              <CardTitle>Languages & Tools</CardTitle>
            </CardHeader>
            <CardContent className="flex flex-wrap gap-2">
              {skills.programming.map(skill => <Badge key={skill} variant="secondary">{skill}</Badge>)}
            </CardContent>
          </Card>
           <Card>
            <CardHeader className="flex-row items-center gap-4">
              <Cog className="h-8 w-8 text-primary" />
              <CardTitle>Software Development</CardTitle>
            </CardHeader>
            <CardContent className="flex flex-wrap gap-2">
              {skills.development.map(skill => <Badge key={skill} variant="secondary">{skill}</Badge>)}
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex-row items-center gap-4">
              <Network className="h-8 w-8 text-primary" />
              <CardTitle>Core Security & Analysis</CardTitle>
            </CardHeader>
            <CardContent className="flex flex-wrap gap-2">
              {skills.security.map(skill => <Badge key={skill} variant="secondary">{skill}</Badge>)}
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex-row items-center gap-4">
              <ShieldCheck className="h-8 w-8 text-primary" />
              <CardTitle>Web App & Pen Testing</CardTitle>
            </CardHeader>
            <CardContent className="flex flex-wrap gap-2">
              {skills.pentesting.map(skill => <Badge key={skill} variant="secondary">{skill}</Badge>)}
            </CardContent>
          </Card>
        </div>
      </section>

      <section id="soft-skills" className="mt-20 md:mt-28">
        <h2 className="text-center text-3xl font-bold md:text-4xl">Professional & Soft Skills</h2>
         <div className="mt-8 grid grid-cols-1 gap-8">
            <Card>
                <CardHeader className="flex-row items-center gap-4">
                <Handshake className="h-8 w-8 text-primary" />
                <CardTitle>Key Attributes</CardTitle>
                </CardHeader>
                <CardContent className="flex flex-wrap gap-2">
                {skills.soft.map(skill => <Badge key={skill} variant="secondary">{skill}</Badge>)}
                </CardContent>
            </Card>
        </div>
      </section>

      <section id="projects" className="mt-20 md:mt-28">
        <h2 className="text-center text-3xl font-bold md:text-4xl">Featured Projects</h2>
        <p className="text-center mt-2 text-muted-foreground">Here are a few things I've been working on.</p>
        <div className="mt-8 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {featuredProjects.map((project) => {
             const projectImage = PlaceHolderImages.find(p => p.id === project.imageId);
            return (
              <Card key={project.title} className="flex flex-col overflow-hidden">
                {projectImage && (
                  <Image
                    src={projectImage.imageUrl}
                    alt={project.title}
                    width={600}
                    height={400}
                    className="h-48 w-full object-cover"
                    data-ai-hint={projectImage.imageHint}
                  />
                )}
                <CardHeader>
                  <CardTitle>{project.title}</CardTitle>
                </CardHeader>
                <CardContent className="flex-grow">
                  <p className="text-muted-foreground">{project.description}</p>
                </CardContent>
                <div className="p-6 pt-0">
                  <Button asChild variant="link" className="p-0">
                    <Link href={`/projects#${project.id}`}>View Details <ArrowRight className="ml-2" /></Link>
                  </Button>
                </div>
              </Card>
            )
          })}
        </div>
        <div className="mt-8 text-center">
            <Button asChild variant="outline">
                <Link href="/projects">View All Projects</Link>
            </Button>
        </div>
      </section>
    </div>
  );
}
