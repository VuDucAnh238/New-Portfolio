import { projects } from "@/lib/projects";
import ProjectCard from "@/components/project-card";
import FadeIn from "./animations/fade-in";

export default function Projects() {
  return (
    <section id="projects" className="mx-auto max-w-screen-xl px-6 py-24">
      <h2 className="mb-12 text-center text-4xl font-bold">
        Projects
      </h2>

      <div className="grid gap-8 lg:grid-cols-2">
        {projects.map((project, index) => (
          <FadeIn key={project.title} delay={index * 0.15}>
            <ProjectCard project={project}/>
          </FadeIn>
        ))}
      </div>
    </section>
  );
}