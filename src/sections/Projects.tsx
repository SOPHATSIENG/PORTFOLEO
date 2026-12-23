import PhotoCollage from "./PhotoCollage";
import Contact from "./Contact";
import Footer from "../components/Footer";
import { useState, type KeyboardEvent, type ReactNode } from "react";
import { useProjectScroll } from "../motion/useProjectScroll";
import { FiAward, FiCode, FiChevronLeft, FiChevronRight } from "react-icons/fi";
import { FaTrophy } from "react-icons/fa";
import { motion, useReducedMotion } from "framer-motion";
import { useContent } from "../cms/content";
import ProjectCard from "../components/ProjectCard";
import ProjectBackground from "../components/ProjectBackground";
import PortfolioFolder from "../components/PortfolioFolder";
import PortfolioIntro from "../components/PortfolioIntro";
import Title from "../components/SectionDivider";

export default function Projects({ children }: { children: ReactNode }) {
  const { projects, certificates, awards, gallery, status } = useContent();
  const tabs = [
    { label: "Projects", icon: FiCode, items: projects },
    { label: "Certificates", icon: FiAward, items: certificates },
    { label: "Awards", icon: FaTrophy, items: awards },
  ];
  const [active, setActive] = useState(0);
  const reduced = useReducedMotion();
  const { label, items } = tabs[active];
  const { runway, track, overflow } = useProjectScroll(
    label + items.length,
    reduced,
  );
  function switchTab(e: KeyboardEvent<HTMLDivElement>) {
    const next: Record<string, number> = {
      ArrowRight: (active + 1) % tabs.length,
      ArrowLeft: (active + tabs.length - 1) % tabs.length,
      Home: 0,
      End: tabs.length - 1,
    };
    if (!(e.key in next)) return;
    e.preventDefault();
    setActive(next[e.key]);
    e.currentTarget.querySelectorAll("button")[next[e.key]].focus();
  }
  function move(step: number) {
    const node = track.current;
    if (!node || node.children.length < 2) return;
    const stride =
      node.children[1].getBoundingClientRect().left -
      node.children[0].getBoundingClientRect().left;
    const end = node.scrollWidth - node.clientWidth;
    const left =
      step > 0 && node.scrollLeft >= end - 2
        ? 0
        : step < 0 && node.scrollLeft <= 2
          ? end
          : node.scrollLeft + stride * step;
    const section = runway.current;
    if (section?.classList.contains("pinned") && !reduced) {
      const start =
        window.scrollY +
        section.getBoundingClientRect().top -
        parseFloat(section.style.getPropertyValue("--pin"));
      window.scrollTo({
        top: start + Math.min(end, Math.max(0, left)),
        behavior: "smooth",
      });
    } else {
      node.scrollTo({ left, behavior: reduced ? "instant" : "smooth" });
    }
  }
  return (
    <>
      <div className="learning-sections">
        <ProjectBackground dark interactive={false} />
        {children}
      </div>
      <section id="folders" aria-label="Portfolio folders">
        <div className="wrap folders">
          {tabs.map((tab, index) => (
            <PortfolioFolder
              key={tab.label}
              {...tab}
              onSelect={() => {
                setActive(index);
                track.current?.scrollTo({ left: 0, behavior: "instant" });
                document
                  .getElementById("tab-" + index)
                  ?.focus({ preventScroll: true });
              }}
            />
          ))}
        </div>
      </section>
      <PortfolioIntro />
      <div className="portfolio-gallery">
        <ProjectBackground />
        <section id="projects" ref={runway}>
          <div className="project-pin">
            <Title title="Portfolio" />
            <div
              className="portfolio-tabs"
              role="tablist"
              aria-label="Portfolio"
              onKeyDown={switchTab}
            >
              {tabs.map(({ label, icon: Icon }, i) => (
                <button
                  key={label}
                  id={"tab-" + i}
                  role="tab"
                  aria-controls="portfolio-panel"
                  aria-selected={active === i}
                  tabIndex={active === i ? 0 : -1}
                  onClick={() => setActive(i)}
                >
                  {active === i && (
                    <motion.span
                      className="tab-highlight"
                      layoutId={reduced ? undefined : "portfolio-tab"}
                      transition={{
                        type: "spring",
                        stiffness: 340,
                        damping: 32,
                      }}
                    />
                  )}
                  <Icon />
                  {label}
                </button>
              ))}
            </div>
            <div
              role="tabpanel"
              id="portfolio-panel"
              aria-labelledby={"tab-" + active}
            >
              {items.length ? (
                <div className="carousel">
                  <div className="project-track" key={label} ref={track}>
                    {items.map((item) =>
                      "category" in item ? (
                        <ProjectCard key={item.id} project={item} />
                      ) : (
                        <a
                          className="portfolio-card"
                          href={item.url}
                          key={item.id}
                        >
                          <img src={item.image} alt="" />
                          {item.title}
                        </a>
                      ),
                    )}
                  </div>
                  {overflow &&
                    [-1, 1].map((step) => (
                      <button
                        key={step}
                        className={
                          "slide-control " + (step < 0 ? "prev" : "next")
                        }
                        aria-label={
                          (step < 0 ? "Previous " : "Next ") +
                          label.toLowerCase()
                        }
                        onClick={() => move(step)}
                      >
                        {step < 0 ? <FiChevronLeft /> : <FiChevronRight />}
                      </button>
                    ))}
                </div>
              ) : (
                <p className="portfolio-empty">
                  {status || `No ${label.toLowerCase()} published yet.`}
                </p>
              )}
            </div>
          </div>
        </section>
        {gallery.length > 0 && <PhotoCollage gallery={gallery} />}
        <Contact />
        <Footer />
      </div>
    </>
  );
}
