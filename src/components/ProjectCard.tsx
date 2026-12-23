import { useRef } from "react";
import {
  FiArrowRight,
  FiArrowUpRight,
  FiGithub,
  FiCloudLightning,
  FiPackage,
  FiX,
} from "react-icons/fi";
import type { projects } from "../data/projects";
export default function ProjectCard({
  project: p,
}: {
  project: (typeof projects)[number];
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const preview = p.image ? (
    <img src={p.image} alt="" loading="lazy" />
  ) : (
    <div className="project-art">
      {p.id === 3 ? <FiCloudLightning /> : <FiPackage />}
    </div>
  );
  return (
    <article className="portfolio-card">
      {preview}
      <h3>{p.title}</h3>
      <p>{p.description}</p>
      <button
        className="details"
        aria-label={"Details for " + p.title}
        aria-haspopup="dialog"
        onClick={() => dialog.current?.showModal()}
      >
        Details <FiArrowRight />
      </button>
      <dialog
        ref={dialog}
        aria-labelledby={"detail-" + p.id}
        onClick={(e) => {
          if (e.target === e.currentTarget) dialog.current?.close();
        }}
      >
        <div className="project-detail">
          <header>
            <h3 id={"detail-" + p.id}>{p.title}</h3>
            <button
              aria-label="Close details"
              onClick={() => dialog.current?.close()}
            >
              <FiX />
            </button>
          </header>
          {preview}
          <p>{p.description}</p>
          <div className="flex flex-wrap gap-2">
            {p.tags.map((t) => (
              <span key={t}>{t}</span>
            ))}
          </div>
          <div className="flex flex-wrap gap-3">
            {p.demoLink && (
              <a className="details" href={p.demoLink}>
                {p.category === "design" ? "Prototype" : "Live demo"}{" "}
                <FiArrowUpRight />
              </a>
            )}
            {p.link && (
              <a href={p.link}>
                <FiGithub /> Code
              </a>
            )}
          </div>
        </div>
      </dialog>
    </article>
  );
}
