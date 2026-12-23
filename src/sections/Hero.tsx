import { FiArrowUpRight, FiDownload, FiArrowDown } from "react-icons/fi";
import DynamicBackground from "../components/DynamicBackground";
import { useContext } from "react";
import Socials from "../components/FloatingSocialBar";
import { HeroContext } from "../cms/hero";
export default function Hero() {
  const text = useContext(HeroContext);
  return (
    <section id="hero">
      <DynamicBackground />
      <div className="hero-copy">
        <p className="availability">
          <span />
          {text.badge}
        </p>
        <h1 aria-label={[text.name, text.highlight].filter(Boolean).join(" ")}>
          <span aria-hidden>{text.name}</span>
          {text.highlight && (
            <span aria-hidden style={{ animationDelay: "0.16s" }}>
              {text.highlight}
            </span>
          )}
        </h1>
        <p className="role">
          <span className="typing">
            {text.role} {text.location && <span>{text.location}</span>}
          </span>
        </p>
        <div className="flex gap-3 justify-center flex-wrap mt-8">
          <a className="btn primary" href="#projects">
            View projects <FiArrowUpRight />
          </a>
          <a className="btn" href={text.cv} download>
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
