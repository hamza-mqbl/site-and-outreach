import { projects } from "../projects";

export default function Home() {
  return (
    <main>
      {/* YOUR TURN start home-hero */}
      <h1>
        I am Hamza Maqbool, a full-stack and AI engineer who built PersonAI, an AI day planner that is live on iOS and
        Android with 2,500+ users.
      </h1>
      <p className="lead">
        I want a remote or UAE-based role in full-stack, backend, frontend or AI engineering, and I am available now.
      </p>
      <p>
        <a href="mailto:hamzaaliics@gmail.com">hamzaaliics@gmail.com</a>
      </p>
      {/* YOUR TURN end home-hero */}
      {/* YOUR TURN start project-cards */}
      <h2>Projects</h2>
      <ul className="projects">
        {projects.map((p) => (
          <li key={p.title}>
            <h3>{p.title}</h3>
            <p>{p.what}</p>
            <p>{p.why}</p>
            <p>{p.result}</p>
            {p.link ? (
              <p>
                <a href={p.link}>Open {p.title}</a>
              </p>
            ) : (
              <p>{p.noLinkReason}</p>
            )}
          </li>
        ))}
      </ul>
      {/* YOUR TURN end project-cards */}
    </main>
  );
}
