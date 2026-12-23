import { skillBlocks, softSkills } from "../data/skills";
import Title from "../components/SectionDivider";
export default function Skills() {
  return (
    <section id="skills" className="wrap">
      <Title title="Skills & tools" />
      <div className="grid md:grid-cols-2 gap-5">
        {skillBlocks.map(({ title, icon: Icon, items }) => (
          <article className="card p-7" key={title}>
            <h3>
              <Icon />
              {title}
            </h3>
            <div className="skill-badges flex flex-wrap gap-2 mt-5">
              {items.map((i) => (
                <span className="tag" key={i.name}>
                  <img src={i.imageUrl} width="22" height="22" alt="" />
                  {i.name}
                </span>
              ))}
            </div>
          </article>
        ))}
      </div>
      <div className="flex flex-wrap justify-between gap-5 mt-9">
        {softSkills.map(({ title, icon: Icon }) => (
          <span key={title} className="flex gap-2 items-center">
            <Icon />
            {title}
          </span>
        ))}
      </div>
    </section>
  );
}
