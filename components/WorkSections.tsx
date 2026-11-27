import ProjectList from "./ProjectList";
import { experience, personalProjects } from "@/content/projects";

/** The work list in two parts: paid work for real employers first, then concepts and projects. */
export default function WorkSections() {
  const groups = [
    { id: "experience", label: "Work experience", note: "real roles, real results", items: experience, start: 0 },
    { id: "projects", label: "Projects", note: "concepts, school & personal", items: personalProjects, start: experience.length },
  ];
  return (
    <div className="mt-16 flex flex-col gap-20">
      {groups.map((g) => (
        <section key={g.id} aria-labelledby={`work-${g.id}`}>
          <div className="flex max-w-5xl items-baseline justify-between gap-6">
            <h3 id={`work-${g.id}`} className="text-[10px] font-medium uppercase tracking-[0.04em]">
              {g.label} <span className="font-normal tabular-nums">({g.items.length})</span>
            </h3>
            <p className="rotate-[-3deg] font-script text-[1.3rem] leading-none">{g.note}</p>
          </div>
          <ProjectList projects={g.items} start={g.start} className="mt-4" />
        </section>
      ))}
    </div>
  );
}
