import { education } from "../data/education";
import Title from "../components/SectionDivider";
export default function Education() {
  return (
    <section id="education" className="wrap">
      <Title title="Education" />
      {education.map((e) => (
        <article
          key={e.title}
          className="timeline grid md:grid-cols-[1fr_3fr] gap-3"
        >
          <strong>{e.date}</strong>
          <div>
            <h3>{e.title}</h3>
            <p>{e.school}</p>
            {e.achievements.map((a) => (
              <p key={a} className="mt-3">
                {a}
              </p>
            ))}
          </div>
        </article>
      ))}
    </section>
  );
}
