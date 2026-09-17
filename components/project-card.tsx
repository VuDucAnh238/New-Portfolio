import Image from "next/image";
import Link from "next/link";

import { ExternalLink } from "lucide-react";
import { FaGithub } from "react-icons/fa";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
    Card,
    CardContent,
    CardFooter,
    CardHeader,
    CardTitle,
} from "@/components/ui/card";

type Project = {
    title: string;
    description: string;
    image: string;
    technologies: string[];
    github: string;
    demo: string;
};

type ProjectCardProps = {
    project: Project;
};
export default function ProjectCard({
    project,
}: ProjectCardProps) {
    return (
        <Card className="overflow-hiddentransition-all duration-300 hover:-translate-y-2 transition-shadow hover:shadow-xl">
            <div className="relative overflow-hidden">
                <Image src={project.image} alt={project.title} width={800} height={450} className="aspect-video w-full object-contain transition-transform duration-300 hover:scale-105" />
            </div>
            <CardHeader>
                <CardTitle className="text-2xl">
                    {project.title}
                </CardTitle>
                <p className="leading-7 text-muted-foreground">
                    {project.description}
                </p>
            </CardHeader>
            <CardContent>
                <div className="flex flex-wrap gap-2">
                    {project.technologies.map((tech) => (
                        <Badge key={tech} variant="secondary">
                            {tech}
                        </Badge>
                    ))}
                </div>
            </CardContent>
            <CardFooter className="gap-3">
                <Link href={project.demo}>
                    <Button>
                        Demo
                        <ExternalLink className="size-4"/>
                    </Button>
                </Link>
                <Link href={project.github} target="_blank">
                    <Button variant="outline">
                        <FaGithub className="size-5"/>
                        GitHub
                    </Button>
                </Link>
            </CardFooter>
        </Card>
    );
}