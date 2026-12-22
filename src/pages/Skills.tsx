import { projects } from "../data";
import { Label, Heading, Next } from "../components/UI";
import "../skills-cards.css";

const groups = [
  {
    title: "Frontend",
    items: [
      ["React", "react", "Interfaces across my projects", "callcoach"],
      ["Next.js", "nextjs", "Argus AI application", "argus-ai"],
      ["Tailwind CSS", "tailwindcss", "Product layouts & styling", "argus-ai"],
      ["HTML & CSS", "html5", "Responsive pages", "potluck-pledge"],
    ],
  },
  {
    title: "Backend & Web3",
    items: [
      ["Node.js", "nodejs", "Potluck Pledge API", "potluck-pledge"],
      ["Java", "java", "CallCoach & TreasuryFlow", "callcoach"],
      ["Spring Boot", "spring", "REST APIs & WebSocket", "callcoach"],
      ["Solidity", "solidity", "Local payment contracts", "treasuryflow"],
    ],
  },
  {
    title: "Databases",
    items: [
      [
        "PostgreSQL",
        "postgresql",
        "CallCoach & TreasuryFlow data",
        "treasuryflow",
      ],
      ["DynamoDB", "dynamodb", "Potluck Pledge claims", "potluck-pledge"],
      ["MongoDB", "mongodb", "Course: MongoDB with Python", ""],
      ["SQL", "sql", "Queries & relational data", "treasuryflow"],
    ],
  },
  {
    title: "Cloud & deployment",
    items: [
      ["AWS", "aws", "Lambda, API Gateway, Amplify", "potluck-pledge"],
      ["Docker", "docker", "TreasuryFlow containers", "treasuryflow"],
      ["Vercel", "vercel", "CallCoach frontend", "callcoach"],
      ["Cloudflare", "cloudflare", "Workers & D1 deployment", "supplylens"],
    ],
  },
  {
    title: "Languages & tools",
    items: [
      ["TypeScript", "typescript", "Typed application code", "supplylens"],
      ["JavaScript", "javascript", "Web development", ""],
      ["Python", "python", "Coursework & practice", ""],
      ["Git", "git", "Version control & GitHub Actions", "callcoach"],
    ],
  },
];

export default function Skills({ embedded = false }: { embedded?: boolean }) {
  const GroupTitle = embedded ? "h3" : "h2";
  return (
    <div className="page skills-page">
      <Heading
        embedded={embedded}
        index="03 / CAPABILITIES"
        title="My everyday toolkit."
        copy="The tools in my projects, plus the languages I’m learning along the way."
      />
      {groups.map((group) => (
        <section className="tool-group" key={group.title}>
          <div className="tool-group-heading">
            <GroupTitle>{group.title}</GroupTitle>
            <span>{String(group.items.length).padStart(2, "0")} TOOLS</span>
          </div>
          <ul className="tool-grid">
            {group.items.map(([name, icon, note, project]) => {
              const content = (
                <>
                  <div className={"tool-logo tool-logo-" + icon}>
                    {icon === "sql" ? (
                      <svg
                        viewBox="0 0 64 64"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="3"
                        aria-hidden="true"
                      >
                        <ellipse cx="32" cy="14" rx="22" ry="9" />
                        <path d="M10 14v35c0 12 44 12 44 0V14M10 31c0 12 44 12 44 0" />
                      </svg>
                    ) : (
                      <img
                        src={"/tech/" + icon + ".svg"}
                        alt=""
                        width="64"
                        height="64"
                        loading="lazy"
                      />
                    )}
                    <span className="tool-card-hint">
                      {project ? "VIEW PROJECT ↗" : "LEARNING & PRACTICE"}
                    </span>
                  </div>
                  <div className="tool-caption">
                    <strong>{name}</strong>
                    <span>{note}</span>
                  </div>
                </>
              );
              return (
                <li key={name} className="tool-card">
                  {project ? (
                    <a
                      href={"/projects/" + project}
                      aria-label={name + " — " + note + ". View project."}
                    >
                      {content}
                    </a>
                  ) : (
                    <div>{content}</div>
                  )}
                </li>
              );
            })}
          </ul>
        </section>
      ))}
      <section className="tool-support">
        <Label>ALSO IN THE PROJECTS</Label>
        <p>
          Gemini API · JUnit · Vitest · AWS SAM · Render · Three.js · Solana
          web3.js · Wallet Adapter · Kamino SDK · ethers.js · Ganache · Recharts
          · Drizzle ORM · Zod · D1 · R2
        </p>
        <p className="tool-support-note">
          I’m exploring risk modeling and demand forecasting through Argus AI
          and SupplyLens.
        </p>
      </section>
      {!embedded && (
        <section className="section skill-inventory">
          <Label>PROJECT STACKS</Label>
          {projects.map((p) => (
            <div key={p.slug}>
              <h3>
                <a href={"/projects/" + p.slug}>{p.name} ↗</a>
              </h3>
              <p>{p.stack.join(" / ")}</p>
            </div>
          ))}
        </section>
      )}
      {!embedded && <Next href="/projects" label="See the tools in practice" />}
    </div>
  );
}
