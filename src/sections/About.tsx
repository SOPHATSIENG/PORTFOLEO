import Title from "../components/SectionDivider";
import { profile } from "../data/profile";
import { FiArrowUpRight } from "react-icons/fi";
export default function About() {
  return (
    <section
      id="about"
      className="wrap grid md:grid-cols-[1fr_1.6fr] gap-12 items-center"
    >
      <img
        className="portrait"
        src="/sophat-portrait.webp"
        width="640"
        height="640"
        alt={profile.name}
        loading="lazy"
      />
      <div>
        <Title title="About me" />
        <p>
          I’m Sophat, a second-year web development student at Passerelles
          Numériques Cambodia. I work on both sides of a web application, from
          the interface people see to the APIs and databases behind it.
        </p>
        <p className="my-5">
          I built Nissaet to help Cambodian students find internships and
          connect with companies. I’m looking for an internship where I can
          learn from other developers and contribute to a team.
        </p>
        <a className="btn" href="#contact">
          Get in touch <FiArrowUpRight />
        </a>
      </div>
    </section>
  );
}
