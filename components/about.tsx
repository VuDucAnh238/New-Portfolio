import { Badge } from "@/components/ui/badge";
import { about } from "@/lib/about";

export default function About() {
  return (
    <section id="about" className="mx-auto max-w-screen-xl px-6 py-24 text-center">
      <div className="max-w-3xl mx-auto">
        <Badge variant="secondary" className="rounded-full px-2 py-1">
          About
        </Badge>

        <h2 className="mt-4 text-4xl font-bold">
          {about.title}
        </h2>

        <p className="mt-6 leading-8 text-muted-foreground">
          {about.description}
        </p>

        <div className="mt-8 flex flex-wrap gap-3 justify-center">
          {about.highlights.map((item) => (
            <Badge key={item} variant="outline" className="rounded-full px-2 py-1">
              {item}
            </Badge>
          ))}
        </div>
      </div>
    </section>
  );
}