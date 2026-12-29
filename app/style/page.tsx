import VarChip from "../../components/VarChip";

export const metadata = { title: "Style" };

const SIZES = ["--size--1", "--size-0", "--size-1", "--size-2", "--size-3"];
const SPACES = ["--space-1", "--space-2", "--space-3", "--space-4", "--space-5", "--space-6", "--space-7"];
const COLOURS = ["--bg", "--ink", "--muted", "--accent"];
const OTHER = ["--measure", "--leading", "--border-width", "--focus-width", "--font-body"];

// YOUR TURN start decisions
// Chapter 2.13. Write your four decisions. Each has a choice, a reason and what you rejected.
const decisions: { title: string; choice: string; reason: string; rejected: string }[] = [
  {
    title: "Type",
    choice: "Inter, in two weights: 400 for text and 700 for headings.",
    reason:
      "My pages are short factual sentences with figures in them, such as \"2,500+ users\" and \"$292K\". Inter stays easy to read at my 1.125rem text size, and its 700 is the same design made heavier, so a heading and a paragraph look like one voice. I gave up the bookish character a serif would add.",
    rejected: "Literata and Lora, and a second typeface for headings.",
  },
  {
    title: "Space",
    choice: "Seven steps from 0.25rem to 6rem, and no gap typed by hand.",
    reason:
      "Each project in content/site.md has four lines: What, Why, Result and Link. I put --space-3 (1rem) between those lines and --space-6 (4rem) before the next project, so PersonAI and the Jobber ETL each read as one block. I gave up adjusting single gaps by eye.",
    rejected: "One equal gap everywhere, and sizes between the steps.",
  },
  {
    title: "Colour",
    choice: "Palette C, Blue ink: #0f1b2d text on #f2f5f9, with one accent, #1d4ed8.",
    reason:
      "The accent reaches 6.13 to 1 on my background, and I use it only on the main heading, the sentence that names PersonAI. Everything else is ink or muted, so the eye lands on that sentence first. I gave up the dark theme my older site uses.",
    rejected: "Palettes A and B, and the accent on links or section headings.",
  },
  {
    title: "A thing only I would have",
    choice: "The figure $292K, set as plain text inside the Jobber ETL result.",
    reason:
      "It comes from this line in content/site.md: \"The cent-level check found that \"paid\" was understated by $292K, because the payments total from the API left out customer deposits.\" It tells a hiring manager what the work found, it is there for a reader who wants a result they can ask me about, and it is from my own project. I gave up a large animated number.",
    rejected: "Skill bars, a counter that counts up, and a chart with no real data behind it.",
  },
];
// YOUR TURN end decisions

export default function StylePage() {
  return (
    <main>
      <h1>Style</h1>
      <p>Every variable this site is built from, shown as it is used. A red chip says a value is missing.</p>

      <section aria-labelledby="sizes-heading">
        <h2 id="sizes-heading">Sizes</h2>
        {SIZES.map((name) => (
          <div key={name} style={{ fontSize: `var(${name})` }}>
            <VarChip name={name} />
          </div>
        ))}
      </section>

      <section aria-labelledby="space-heading">
        <h2 id="space-heading">Spacing</h2>
        {SPACES.map((name) => (
          <div key={name} className="space-row">
            <VarChip name={name} />
            <div className="space-bar" style={{ width: `var(${name})` }} />
          </div>
        ))}
      </section>

      <section aria-labelledby="colour-heading">
        <h2 id="colour-heading">Colour</h2>
        {COLOURS.map((name) => (
          <div key={name} className="swatch-row">
            <div className="swatch" style={{ background: `var(${name})` }} />
            <VarChip name={name} />
          </div>
        ))}
      </section>

      <section aria-labelledby="other-heading">
        <h2 id="other-heading">Width, line height, borders and typeface</h2>
        {OTHER.map((name) => (
          <p key={name}>
            <VarChip name={name} />
          </p>
        ))}
      </section>

      <section aria-labelledby="decisions-heading">
        <h2 id="decisions-heading">Four decisions</h2>
        {decisions.map((decision) => (
          <article key={decision.title} className="card" data-decision>
            <h3>{decision.title}</h3>
            <p>
              <span className="label">Choice</span> {decision.choice}
            </p>
            <p>
              <span className="label">Reason</span> {decision.reason}
            </p>
            <p>
              <span className="label">Rejected</span> {decision.rejected}
            </p>
          </article>
        ))}
      </section>
    </main>
  );
}
