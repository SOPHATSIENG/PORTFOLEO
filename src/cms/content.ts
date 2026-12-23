import { readPublic } from "./cache";
import { useState, useEffect } from "react";
import { projects } from "../data/projects";
import { photos } from "../data/photos";

export const labels = {
  project: "Projects",
  certificate: "Certificates",
  award: "Awards",
  photo: "Photos",
};
export type Kind = keyof typeof labels;
export type Item = (typeof projects)[number] & {
  kind: Kind;
  published: boolean;
  position: number;
};
export const blank = {
  id: 0,
  title: "",
  image: "",
  category: "",
  tags: [] as string[],
  description: "",
  link: "",
  demoLink: "",
  published: false,
};
export const local: Item[] = [
  ...projects.map((p) => ({
    ...p,
    image: p.image.replace(/^\./, ""),
    kind: "project" as const,
    published: true,
    position: p.id,
  })),
  ...photos.map((p, i) => ({
    ...blank,
    id: i + 8,
    title: "Landscape " + (i + 1),
    image: p.src,
    kind: "photo" as const,
    position: i + 1,
    published: true,
  })),
];
export const url = import.meta.env.VITE_SUPABASE_URL?.trim().replace(/\/$/, "");
export const key = import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY?.trim();
export const configured = !!(url || key);
export const valid =
  /^https:\/\/[\w.-]+$/.test(url) && key?.startsWith("sb_publishable_");
export function useContent() {
  const [rows, setRows] = useState<Item[]>(configured ? [] : local);
  const [status, setStatus] = useState(configured ? "Loading portfolio…" : "");
  useEffect(() => {
    if (!configured) return;
    const controller = new AbortController();
    async function read() {
      try {
        if (!valid) throw Error();
        const data = await readPublic(
          url + "/rest/v1/portfolio_items?published=eq.true&order=position,id",
          key,
          controller.signal,
        );
        setRows(data);
        setStatus("");
      } catch (error) {
        if (
          import.meta.env.DEV &&
          error instanceof Error &&
          error.message === "404"
        ) {
          setRows(local);
          setStatus("");
          return;
        }
        if (!controller.signal.aborted)
          setStatus("Portfolio unavailable. Please refresh to try again.");
      }
    }
    void read();
    return () => controller.abort();
  }, []);
  function achievements(kind: Kind) {
    return rows
      .filter((r) => r.kind === kind)
      .map(({ id, title, image, link }) => ({
        id,
        title,
        image,
        url: link || image,
      }));
  }
  const gallery = rows
    .filter((r) => r.kind === "photo")
    .map((r) => ({ ...photos[r.position - 1], src: r.image }));
  return {
    status,
    projects: rows.filter((r) => r.kind === "project"),
    certificates: achievements("certificate"),
    awards: achievements("award"),
    gallery,
  };
}
