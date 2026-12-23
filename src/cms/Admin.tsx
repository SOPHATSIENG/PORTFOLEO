import { useState, useEffect, type FormEvent } from "react";
import { createClient } from "@supabase/supabase-js";
import {
  FiArrowUpRight,
  FiPlus,
  FiEdit2,
  FiImage,
  FiAward,
  FiCode,
  FiX,
} from "react-icons/fi";
import { FaTrophy } from "react-icons/fa";
import {
  blank,
  configured,
  valid,
  url,
  key,
  labels,
  local,
  type Kind,
  type Item,
} from "./content";
import "./admin.css";
import { optimizeImage } from "./media";
import { clearPublicCache } from "./cache";
import HeroEditor from "./HeroEditor";

const db = valid ? createClient(url, key) : null;
const icons = {
  project: FiCode,
  certificate: FiAward,
  award: FaTrophy,
  photo: FiImage,
};
function message(e: unknown) {
  return (e as Error)?.message || "Request failed. Please try again.";
}

export default function Admin() {
  const [hero, showHero] = useState(false);
  const [rows, setRows] = useState<Item[]>(configured ? [] : local);
  const [kind, choose] = useState<Kind>("project");
  const [item, edit] = useState<Item | null>(null);
  const [state, setState] = useState(configured ? "Checking access…" : "ready");
  const [busy, setBusy] = useState(false);
  const [error, warn] = useState("");
  const [pending, setPending] = useState<{ id: string; email?: string } | null>(
    null,
  );
  const [attempt, retry] = useState(0);
  const grant =
    pending && /^[0-9a-f]{8}(-[0-9a-f]{4}){3}-[0-9a-f]{12}$/i.test(pending.id)
      ? `insert into private.portfolio_admins (user_id)
values ('${pending.id}')
on conflict (user_id) do nothing;

select user_id from private.portfolio_admins
where user_id = '${pending.id}';`
      : "";
  useEffect(() => {
    document.title = "Portfolio studio · Sieng Sophat";
    if (!db) return;
    const client = db;
    let version = 0;
    let userId: string | undefined;
    const { data } = client.auth.onAuthStateChange((event, session) => {
      if (
        event === "TOKEN_REFRESHED" ||
        (session && userId === session.user.id)
      )
        return;
      userId = session?.user.id;
      const current = ++version;
      setPending(null);
      edit(null);
      setRows([]);
      warn("");
      if (!session) {
        setState("login");
        return;
      }
      setState("Checking access…");
      setTimeout(async () => {
        try {
          const check = await client.rpc("is_portfolio_admin").throwOnError();
          if (current !== version) return;
          if (check.data !== true) {
            setPending({ id: session.user.id, email: session.user.email });
            setState("denied");
            return;
          }
          const result = await client
            .from("portfolio_items")
            .select()
            .order("position")
            .order("id")
            .throwOnError();
          if (current === version) {
            setRows(result.data as Item[]);
            setState("ready");
          }
        } catch (e) {
          if (current === version) {
            setState("failed");
            warn(message(e));
          }
        }
      }, 0);
    });
    return () => {
      version++;
      data.subscription.unsubscribe();
    };
  }, [attempt]);
  const list = rows.filter((r) => r.kind === kind);
  const slot = Array.from({ length: 9 }, (_, i) => i + 1).find(
    (n) => !list.some((r) => r.position === n),
  );
  const photo = kind === "photo";
  async function run(action: () => Promise<void>) {
    setBusy(true);
    warn("");
    try {
      await action();
    } catch (e) {
      warn(message(e));
    } finally {
      setBusy(false);
    }
  }
  function save(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!item || !db) return;
    const client = db;
    const { id, ...values } = item;
    const form = new FormData(e.currentTarget);
    const field = (name: string) => String(form.get(name) ?? "").trim();
    void run(async () => {
      values.title = field("title");
      values.position = Number(field("position"));
      values.published = form.has("published");
      values.category = field("category");
      values.tags = field("tags")
        .split(",")
        .map((s) => s.trim())
        .filter(Boolean);
      values.description = field("description");
      values.link = field("link");
      values.demoLink = field("demoLink");
      values.image = field("image");
      const file = form.get("file") as File;
      if (!values.title) throw Error("Enter a title.");
      if (file.size) {
        const optimized = await optimizeImage(file, photo);
        const bucket = client.storage.from("portfolio-media");
        const path = crypto.randomUUID() + "." + optimized.type.split("/")[1];
        const upload = await bucket.upload(path, optimized, {
          cacheControl: "31536000",
          contentType: optimized.type,
        });
        if (upload.error) throw upload.error;
        values.image = bucket.getPublicUrl(path).data.publicUrl;
      }
      if (kind !== "project" && !values.image)
        throw Error("Choose an image or paste an image URL.");
      const table = client.from("portfolio_items");
      const query = id
        ? table.update(values).eq("id", id)
        : table.insert(values);
      const saved = await query.select().single().throwOnError();
      clearPublicCache();
      setRows((old) =>
        [...old.filter((r) => r.id !== id), saved.data as Item].sort(
          (a, b) => a.position - b.position || a.id - b.id,
        ),
      );
      edit(null);
    });
  }
  const alert = error && <p role="alert">{error}</p>;
  return (
    <main className="cms">
      <div className="studio">
        <div className="bar">
          <strong>Sieng Sophat / Studio</strong>
          <a href="/">
            View portfolio <FiArrowUpRight />
          </a>
          {db && state !== "login" && (
            <button
              onClick={() =>
                void run(async () => {
                  const { error } = await db.auth.signOut({ scope: "local" });
                  if (error) throw error;
                })
              }
            >
              Sign out
            </button>
          )}
        </div>
        {configured && !db ? (
          <p>Check the Supabase URL and publishable key in .env.local.</p>
        ) : state === "login" ? (
          <form
            className="panel login"
            onSubmit={(e) => {
              e.preventDefault();
              const data = new FormData(e.currentTarget);
              void run(async () => {
                const { error } = await db!.auth.signInWithPassword({
                  email: String(data.get("email")),
                  password: String(data.get("password")),
                });
                if (error) throw error;
              });
            }}
          >
            <h1>Studio sign in</h1>
            <label>
              Email
              <input
                type="email"
                name="email"
                autoComplete="username"
                required
              />
            </label>
            <label>
              Password
              <input
                name="password"
                type="password"
                autoComplete="current-password"
                required
              />
            </label>
            {alert}
            <button className="primary" disabled={busy}>
              Sign in
            </button>
          </form>
        ) : state === "denied" && pending ? (
          <div className="panel access">
            <h2>Admin access required</h2>
            <p>
              Signed in as {pending.email || pending.id}. This account is
              missing from the portfolio admin list.
            </p>
            {grant && (
              <>
                <p>
                  Project owner only — verify the account above, then run this
                  SQL once to give it full editing access.
                </p>
                <pre>{grant}</pre>
                <div className="bar">
                  <button
                    onClick={async (e) => {
                      const button = e.currentTarget;
                      try {
                        await navigator.clipboard.writeText(grant);
                        button.textContent = "Copied";
                      } catch {
                        warn("Select and copy the SQL above manually.");
                      }
                    }}
                  >
                    Copy SQL
                  </button>
                  <a
                    target="_blank"
                    rel="noopener noreferrer"
                    href={`https://supabase.com/dashboard/project/${new URL(url).hostname.split(".")[0]}/sql/new`}
                  >
                    Open SQL Editor <FiArrowUpRight />
                  </a>
                </div>
              </>
            )}
            {alert}
            <button className="primary" onClick={() => retry((n) => n + 1)}>
              Check access again
            </button>
          </div>
        ) : state === "failed" ? (
          <div className="panel access">
            <h2>Could not load admin dashboard</h2>
            {alert}
            <button onClick={() => retry((n) => n + 1)}>Try again</button>
          </div>
        ) : state !== "ready" ? (
          <div>
            {state}
            {alert}
          </div>
        ) : (
          <>
            <h1>
              Portfolio content<span>.</span>
            </h1>
            {!db && (
              <p className="notice">
                Read-only preview · Connect Supabase using SUPABASE_SETUP.md to
                enable editing.
              </p>
            )}
            <div className="groups">
              <button
                className="wide"
                disabled={busy}
                aria-pressed={hero}
                onClick={() => {
                  showHero(true);
                  edit(null);
                  warn("");
                }}
              >
                <FiEdit2 /> Hero &amp; CV
              </button>
              {(Object.keys(labels) as Kind[]).map((k) => {
                const Icon = icons[k];
                return (
                  <button
                    key={k}
                    disabled={busy}
                    aria-pressed={!hero && k === kind}
                    onClick={() => {
                      showHero(false);
                      choose(k);
                      edit(null);
                      warn("");
                    }}
                  >
                    <Icon />
                    {labels[k]} <b>{rows.filter((r) => r.kind === k).length}</b>
                  </button>
                );
              })}
            </div>
            {hero ? (
              <HeroEditor db={db} busy={busy} setBusy={setBusy} />
            ) : item ? (
              <form className="panel" onSubmit={save}>
                <div className="bar">
                  <h2>
                    {item.id ? "Edit" : "New"} {kind}
                  </h2>
                  <button
                    disabled={busy}
                    type="button"
                    aria-label="Close"
                    onClick={() => {
                      edit(null);
                      warn("");
                    }}
                  >
                    <FiX />
                  </button>
                </div>
                <fieldset disabled={busy || !db}>
                  <label>
                    Title
                    <input
                      name="title"
                      required
                      maxLength={150}
                      defaultValue={item.title}
                    />
                  </label>
                  <label>
                    {photo ? "Collage slot" : "Display order"}
                    <input
                      type="number"
                      min="1"
                      max={photo ? 9 : 2147483647}
                      name="position"
                      required
                      readOnly={photo}
                      defaultValue={item.position}
                    />
                  </label>
                  {kind === "project" && (
                    <>
                      <label className="wide">
                        Description
                        <textarea
                          name="description"
                          defaultValue={item.description}
                        />
                      </label>
                      <label>
                        Category
                        <select
                          name="category"
                          defaultValue={item.category || "fullstack"}
                        >
                          {["fullstack", "frontend", "backend", "design"].map(
                            (c) => (
                              <option key={c}>{c}</option>
                            ),
                          )}
                        </select>
                      </label>
                      <label>
                        Tags, comma separated
                        <input
                          name="tags"
                          defaultValue={item.tags.join(", ")}
                        />
                      </label>
                      <label>
                        Demo or prototype URL
                        <input
                          type="url"
                          pattern="https://.+"
                          name="demoLink"
                          defaultValue={item.demoLink}
                        />
                      </label>
                    </>
                  )}
                  {!photo && (
                    <label>
                      {kind === "project"
                        ? "Code URL"
                        : "Credential URL (optional)"}
                      <input
                        type="url"
                        pattern="https://.+"
                        name="link"
                        defaultValue={item.link}
                      />
                    </label>
                  )}
                  <label className="wide">
                    Image URL or local path
                    <input
                      name="image"
                      placeholder="https://… or /example.webp"
                      defaultValue={item.image}
                    />
                  </label>
                  <label className="wide">
                    JPEG, PNG or WebP up to 30 MiB · Compressed to 512 KiB or
                    less before upload
                    <input
                      name="file"
                      type="file"
                      accept="image/jpeg,image/png,image/webp"
                    />
                    Uploaded images are public, including drafts.
                  </label>
                  <label className="wide check">
                    <input
                      type="checkbox"
                      name="published"
                      defaultChecked={item.published}
                    />
                    Published
                  </label>
                  <div className="wide bar">
                    <button className="primary">
                      {busy ? "Working…" : "Save changes"}
                    </button>
                    {!!item.id && (
                      <button
                        type="button"
                        className="danger"
                        onClick={() => {
                          if (
                            confirm(
                              "Delete " +
                                item.title +
                                "? The image file will remain in storage.",
                            )
                          )
                            void run(async () => {
                              await db!
                                .from("portfolio_items")
                                .delete()
                                .eq("id", item.id)
                                .select()
                                .single()
                                .throwOnError();
                              clearPublicCache();
                              setRows((old) =>
                                old.filter((r) => r.id !== item.id),
                              );
                              edit(null);
                            });
                        }}
                      >
                        Delete
                      </button>
                    )}
                  </div>
                </fieldset>
                {alert}
              </form>
            ) : (
              <div className="panel">
                <div className="bar">
                  <h2>{labels[kind]}</h2>
                  {photo && !slot ? (
                    <small>9/9 slots · Edit to replace</small>
                  ) : (
                    <button
                      className="primary"
                      disabled={!db}
                      onClick={() =>
                        edit({
                          ...blank,
                          kind,
                          position: photo
                            ? slot!
                            : (list.at(-1)?.position ?? 0) + 1,
                        })
                      }
                    >
                      <FiPlus />
                      Add {kind}
                    </button>
                  )}
                </div>
                {alert}
                {!list.length && <p>No {labels[kind].toLowerCase()} yet.</p>}
                {list.map((r) => (
                  <button key={r.id} className="entry" onClick={() => edit(r)}>
                    {r.image ? <img alt="" src={r.image} /> : <FiCode />}
                    <span>
                      {r.title}
                      <small>
                        {photo ? "Slot " : "#"}
                        {r.position} · {r.category || kind}
                      </small>
                    </span>
                    <small className={r.published ? "live" : ""}>
                      {r.published ? "Published" : "Draft"}
                    </small>
                    <FiEdit2 />
                  </button>
                ))}
              </div>
            )}
          </>
        )}
      </div>
    </main>
  );
}
