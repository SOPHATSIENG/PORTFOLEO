import { clearPublicCache } from "./cache";
import { useState, type FormEvent } from "react";
import type { SupabaseClient } from "@supabase/supabase-js";
import { cvUrl, useHeroText, type HeroText } from "./hero";

const fields = [
  ["badge", "Availability badge", 60],
  ["name", "Name", 32],
  ["highlight", "Highlighted name", 32],
  ["role", "Role", 80],
  ["location", "Location phrase", 60],
] as const;

export default function HeroEditor({
  db,
  busy,
  setBusy,
}: {
  db: SupabaseClient | null;
  busy: boolean;
  setBusy: (value: boolean) => void;
}) {
  const { text, state } = useHeroText(true);
  const [notice, setNotice] = useState("");
  const [publishedCv, setPublishedCv] = useState("");
  const [details, setDetails] = useState<{ name: string; size?: number }>();
  const [selected, setSelected] = useState("");
  const size = details?.size ?? text.cvSize;
  async function publish(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!db || state !== "ready") return;
    const form = event.currentTarget;
    const data = new FormData(form);
    const values = {} as HeroText;
    for (const [field] of fields)
      values[field] = String(data.get(field) ?? "").trim();
    if (!values.name || !values.badge || !values.role) {
      setNotice("Enter a badge, name and role.");
      return;
    }
    setBusy(true);
    let uploaded = false;
    try {
      const pdf = data.get("cv");
      let file: string | undefined;
      if (pdf instanceof File && pdf.name) {
        if (
          pdf.size > 2097152 ||
          !/\.pdf$/i.test(pdf.name) ||
          (await pdf.slice(0, 5).text()) !== "%PDF-"
        ) {
          throw new Error("Choose a PDF up to 2 MiB.");
        }
        const { data: current } = await db
          .from("portfolio_hero")
          .select("cv_file,cv_version")
          .eq("id", 1)
          .single()
          .throwOnError();
        file = current.cv_file ?? "00000000-0000-4000-8000-000000000001.pdf";
        const { error } = await db.storage
          .from("portfolio-cv")
          .upload(file!, pdf, {
            upsert: true,
            contentType: "application/pdf",
            cacheControl: "0",
            metadata: { filename: pdf.name },
          });
        if (error) throw error;
        uploaded = true;
      }
      const version = file ? crypto.randomUUID() : undefined;
      await db
        .from("portfolio_hero")
        .update(
          file ? { ...values, cv_file: file, cv_version: version } : values,
        )
        .eq("id", 1)
        .select("id")
        .single()
        .throwOnError();
      clearPublicCache();
      if (file && pdf instanceof File) {
        setPublishedCv(cvUrl(file, version, pdf.name));
        setDetails({ name: pdf.name, size: pdf.size });
        setSelected("");
        (form.elements.namedItem("cv") as HTMLInputElement).value = "";
        const bucket = db.storage.from("portfolio-cv");
        const result = await bucket.list("", { limit: 1000 });
        if (result.error) throw result.error;
        const old = result.data
          .map((entry) => entry.name)
          .filter((name) => name !== file && /^[0-9a-f-]{36}\.pdf$/.test(name));
        if (old.length) {
          const removed = await bucket.remove(old);
          if (removed.error || removed.data.length !== old.length) {
            setNotice("CV published. Some older files could not be removed.");
            return;
          }
        }
      }
      setNotice("Published. Refresh the portfolio to see your changes.");
    } catch (e) {
      setNotice(
        (uploaded ? "PDF uploaded. " : "") +
          ((e as Error).message || "Could not publish changes."),
      );
    } finally {
      setBusy(false);
    }
  }
  return (
    <form className="panel" onSubmit={publish} onChange={() => setNotice("")}>
      <div className="bar">
        <h2>Homepage hero &amp; CV</h2>
      </div>
      {state === "loading" ? (
        <p>Loading hero…</p>
      ) : state === "error" ? (
        <p role="alert">
          Unable to load hero text. Check your connection and the CMS migration.
        </p>
      ) : (
        <fieldset disabled={busy || state !== "ready"}>
          {fields.map(([field, label, max]) => (
            <label key={field} className={field === "badge" ? "wide" : ""}>
              {label}
              <input
                name={field}
                defaultValue={text[field]}
                required={field !== "highlight" && field !== "location"}
                maxLength={max}
              />
            </label>
          ))}
          <div className="bar wide cv-current">
            <div aria-live="polite">
              <small>
                Current CV
                {size ? " · " + Math.ceil(size / 1024) + " KiB" : ""}
              </small>
              <strong>{details?.name || text.cvName}</strong>
            </div>
            <a href={publishedCv || text.cv} download>
              Download current CV
            </a>
          </div>
          <label className="wide cv-picker">
            <input
              type="file"
              name="cv"
              accept=".pdf,application/pdf"
              onChange={(e) =>
                setSelected(e.currentTarget.files?.[0]?.name || "")
              }
            />
            <span>Choose replacement</span>
            {selected || "PDF up to 2 MiB"}
          </label>
          <p className="wide">
            Uploading replaces your current CV and removes older versions. Leave
            this empty to keep the current PDF.
          </p>
          <div className="bar wide">
            <button className="primary">
              {busy ? "Publishing…" : "Publish changes"}
            </button>
            <p role="status">{notice}</p>
          </div>
        </fieldset>
      )}
    </form>
  );
}
