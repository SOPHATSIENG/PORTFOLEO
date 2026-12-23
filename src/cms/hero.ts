import { readPublic } from "./cache";
import { profile } from "../data/profile";
import { createContext, useEffect, useState } from "react";
import { configured, valid, url, key } from "./content";

const initial = {
  badge: "Available for internships",
  name: "Sieng",
  highlight: "Sophat",
  role: "Full-stack developer",
  location: "in Cambodia",
};
export type HeroText = typeof initial;

export const HeroContext = createContext({ ...initial, cv: profile.cv });
// This upload predates filename metadata. Match only this revision.
const originalVersion = "8cfe414e-0233-4966-888f-16e41e684134";
export function cvUrl(file?: string, version?: string, name = "CV.pdf") {
  return file
    ? url +
        "/storage/v1/object/public/portfolio-cv/" +
        encodeURIComponent(file) +
        "?download=" +
        encodeURIComponent(name) +
        (version ? "&v=" + encodeURIComponent(version) : "")
    : profile.cv;
}

export function useHeroText(bypass = false) {
  const [text, setText] = useState({
    ...initial,
    cv: profile.cv,
    cvName: profile.cv.split("/").pop()!,
    cvSize: 0,
  });
  const [state, setState] = useState(configured ? "loading" : "preview");
  useEffect(() => {
    if (!configured) return;
    const controller = new AbortController();
    async function load() {
      try {
        if (!valid) throw Error();
        const [row] = await readPublic(
          url + "/rest/v1/portfolio_hero?id=eq.1",
          key,
          controller.signal,
          bypass,
        );
        if (!row) throw Error();
        const original = row.cv_version === originalVersion;
        const cvName = original
          ? "SIENG SOPHAT - Web Developer.pdf"
          : row.cv_file || profile.cv.split("/").pop();
        setText({
          ...row,
          cvName,
          cvSize: original ? 86735 : 0,
          cv: cvUrl(row.cv_file, row.cv_version, cvName),
        });
        setState("ready");
        if (!row.cv_file || original) return;
        const cacheKey = "portfolio-public-v1:cv:" + url;
        try {
          let info;
          if (!bypass && row.cv_version) {
            try {
              const cached = JSON.parse(
                localStorage.getItem(cacheKey) || "null",
              );
              if (cached?.version === row.cv_version) info = cached;
            } catch {
              /* Storage is optional. */
            }
          }
          if (!info) {
            const response = await fetch(
              url +
                "/storage/v1/object/info/public/portfolio-cv/" +
                encodeURIComponent(row.cv_file) +
                "?v=" +
                encodeURIComponent(row.cv_version || ""),
              { signal: controller.signal },
            );
            if (!response.ok) return;
            const data = await response.json();
            info = {
              version: row.cv_version,
              name: data.metadata?.filename,
              size: data.size,
            };
            try {
              localStorage.setItem(cacheKey, JSON.stringify(info));
            } catch {
              /* Storage is optional. */
            }
          }
          const name =
            typeof info.name === "string" && info.name ? info.name : cvName;
          if (!controller.signal.aborted)
            setText((prev) => ({
              ...prev,
              cvName: name,
              cvSize: info.size,
              cv: cvUrl(row.cv_file, row.cv_version, name),
            }));
        } catch {
          /* The PDF remains downloadable when metadata is unavailable. */
        }
      } catch {
        if (!controller.signal.aborted) setState("error");
      }
    }
    void load();
    return () => controller.abort();
  }, [bypass]);
  return { text, state };
}
