export default function TextBlock({ section }) {
  return (
    <section className="site-textblock">
      {section.heading && <h2>{section.heading}</h2>}
      {section.paragraphs.map((p, i) => <p key={i}>{p}</p>)}
    </section>
  );
}
