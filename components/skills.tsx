"use client";

import { skillGroups } from "@/lib/skill";

export default function Skills() {
  return (
    <section id="skills" className="mx-auto max-w-screen-xl px-6 py-24">
      <div className="mb-12 text-center">
        <span className="inline-flex rounded-full bg-muted px-4 py-1 text-sm">
          Skills
        </span>

        <h2 className="mt-4 text-4xl font-bold lg:text-5xl">
          My Skills
        </h2>
      </div>

      <div className="space-y-12">
        {skillGroups.map((group) => (
          <div key={group.title}>
            <h3 className="mb-6 text-2xl font-semibold">
              {group.title}
            </h3>

            <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6">
              {group.skills.map((skill) => {
                const Icon = skill.icon;

                return (
                  <div key={skill.name} className="group flex h-40 flex-col items-center justify-center rounded-xl border bg-card p-5 text-center shadow-sm transition-all duration-300 hover:-translate-y-2 hover:shadow-xl">
                    <Icon className={`size-14 transition-transform duration-300 group-hover:scale-110 ${skill.color}`}/>
                    <span className="mt-5 text-base font-medium">
                      {skill.name}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}