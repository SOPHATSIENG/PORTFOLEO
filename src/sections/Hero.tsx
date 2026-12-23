import { FiArrowUpRight, FiDownload, FiArrowDown } from "react-icons/fi";
import DynamicBackground from "../components/DynamicBackground";
import { profile } from "../data/profile";
import Socials from "../components/FloatingSocialBar";
export default function Hero() {
  return (
    <section id="hero">
      <DynamicBackground />
      <div className="hero-copy">
        <p className="availability">
          <span />
          Available for internships
        </p>
        <h1 aria-label={profile.name}>
          {profile.name.split(" ").map((word, i) => (
            <span
              key={word}
              aria-hidden
              style={{ animationDelay: i * 0.16 + "s" }}
            >
              {word}
            </span>
          ))}
        </h1>
        <p className="role">
          <span className="typing">
            Full-stack developer <span>in Cambodia</span>
          </span>
        </p>
        <div className="flex gap-3 justify-center flex-wrap mt-8">
          <a className="btn primary" href="#projects">
            View projects <FiArrowUpRight />
          </a>
          <a className="btn" href={profile.cv} download>
            <FiDownload /> Download CV
          </a>
        </div>
      </div>
      <div className="hero-bottom">
        <Socials />
        <a href="#about" className="scroll">
          Scroll down <FiArrowDown />
        </a>
      </div>
    </section>
  );
}
