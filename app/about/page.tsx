export const metadata = { title: "About" };

export default function About() {
  return (
    <main>
      {/* YOUR TURN start about-body */}
      <h1>About</h1>
      {/* Photo decision (chapter 3.5): no photo. The story carries the page. */}
      <div className="about-text">
        <p>Early versions of PersonAI planned from stale context.</p>
        <p>The AI kept acting on what a user said earlier and ignored what they had just typed.</p>
        <p>I found it by using the app myself, not from a test.</p>
        <p>I added a layer that summarizes earlier context before it reaches the model.</p>
        <p>That resolved 80 to 90% of those cases. Next time I would build the evaluation harness first.</p>
        <p className="ask">
          Email me at <a href="mailto:hamzaaliics@gmail.com">hamzaaliics@gmail.com</a> about a full-stack or AI
          engineering role, remote or in the UAE.
        </p>
      </div>
      {/* YOUR TURN end about-body */}
    </main>
  );
}
