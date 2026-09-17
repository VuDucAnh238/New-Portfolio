import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { experiences } from "@/lib/experience";
import FadeIn from "./animations/fade-in";

export default function Experience() {
    return (
        <section id="experience" className="mx-auto max-w-screen-xl px-6 py-24">
            <FadeIn>
                <div className="mb-12 text-center">
                    <Badge variant="secondary" className="mb-4 rounded-full px-4 py-1">
                        My Journey
                    </Badge>

                    <h2 className="text-4xl font-bold tracking-tight">
                        Experience
                    </h2>

                    <p className="mx-auto mt-4 max-w-2xl text-muted-foreground">
                        My learning journey and experience in web development.
                    </p>
                </div>
            </FadeIn>

            <div className="relative mx-auto max-w-3xl">
                <div className="absolute left-3 top-0 h-full w-px bg-border md:left-1/2 md:-translate-x-1/2" />

                <div className="space-y-12">
                    {experiences.map((experience, index) => (
                        <FadeIn key={`${experience.year}-${experience.title}`} delay={index * 0.15}>
                            <div className="relative grid md:grid-cols-2 md:gap-12">

                                <div className={`${index % 2 === 0 ? "md:text-right" : "md:col-start-2"} pl-10 md:pl-0`}>
                                    <Card>
                                        <CardHeader>
                                            <div className="mb-2">
                                                <Badge variant="outline">
                                                    {experience.year}
                                                </Badge>
                                            </div>

                                            <CardTitle>
                                                {experience.title}
                                            </CardTitle>

                                            <p className="text-sm text-primary">
                                                {experience.company}
                                            </p>
                                        </CardHeader>

                                        <CardContent>
                                            <p className="leading-7 text-muted-foreground">
                                                {experience.description}
                                            </p>
                                        </CardContent>
                                    </Card>
                                </div>
                                <div className="absolute left-3 top-6 flex h-2.5 w-2.5 -translate-x-1/2 rounded-full bg-primary ring-4 ring-background md:left-1/2" />
                            </div>
                        </FadeIn>
                    ))}
                </div>
            </div>
        </section>
    );
}