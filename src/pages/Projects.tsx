import { useState } from "react";
import { projects } from "../data";
import { Heading, ProjectCard, Next } from "../components/UI";
import ProjectOverview from "../components/ProjectOverview";
const filters = ["All", ...new Set(projects.map((p) => p.category))];
export default function Projects() {
  const [filter, setFilter] = useState("All");
  const shown = (f: string) =>
    projects.filter((p) => f === "All" || p.category === f);
  return (
    <div className="page">
      <Heading
        index="02 / PROJECTS"
        title="A collection of considered experiments."
        copy="From spoken interviews and shared lists to programmable payments, connected inventories and modeled risk. Explore the thinking, architecture and boundaries behind each build."
      />
      <ProjectOverview />
      <div className="filter-row" aria-label="Filter projects">
        {filters.map((x) => (
          <button
            key={x}
            aria-pressed={filter === x}
            onClick={() => setFilter(x)}
          >
            {x}
            <span>{String(shown(x).length).padStart(2, "0")}</span>
          </button>
        ))}
      </div>
      <p className="sr-only" role="status">
        {shown(filter).length}{" "}
        {shown(filter).length === 1 ? "project" : "projects"} shown
      </p>
      <div className="project-index">
        {shown(filter).map((p) => (
          <ProjectCard key={p.slug} p={p} wide />
        ))}
      </div>
      <Next href="/contact" label="What should we build next?" />
    </div>
  );
}
