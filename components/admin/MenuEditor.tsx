"use client";

import { useEffect, useMemo, useState } from "react";
import type { ServicesMenu } from "@/types/services";
import { collectMenuErrors } from "@/lib/services";
import { Services } from "@/components/site/Services";
import { CheckIcon, CopyIcon, DownloadIcon, PlusIcon, TrashIcon, ChevronDownIcon } from "@/components/site/Icons";

// Password comes from an env var (set NEXT_PUBLIC_ADMIN_PASSWORD — see .env.example).
// NOTE: NEXT_PUBLIC_ vars are inlined into the client bundle, so this is a *deterrent only*,
// not a secret (CLAUDE.md: export-mode has no server, no secrets). The real secret
// ADMIN_PASSWORD (non-public, server-side) is part of the FUTURE commit-mode.
// Falls back to a default only if the env var is unset, so the gate never breaks the build.
const ADMIN_PASSWORD = process.env.NEXT_PUBLIC_ADMIN_PASSWORD || "fusion2026";

function slugify(label: string, taken: Set<string>): string {
  const base =
    label
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "") || "item";
  let id = base;
  let n = 2;
  while (taken.has(id)) id = `${base}-${n++}`;
  return id;
}

/** Move item at `from` by `dir` (-1 up / +1 down) within an array, in place. */
function move<T>(arr: T[], from: number, dir: number) {
  const to = from + dir;
  if (to < 0 || to >= arr.length) return;
  [arr[from], arr[to]] = [arr[to], arr[from]];
}

const clone = <T,>(v: T): T =>
  typeof structuredClone === "function" ? structuredClone(v) : JSON.parse(JSON.stringify(v));

export function MenuEditor({ initial }: { initial: ServicesMenu }) {
  const [unlocked, setUnlocked] = useState(false);
  const [pw, setPw] = useState("");
  const [pwError, setPwError] = useState(false);

  const [menu, setMenu] = useState<ServicesMenu>(() => clone(initial));
  const [activeCatId, setActiveCatId] = useState(initial.categories[0]?.id ?? "");
  const [copied, setCopied] = useState(false);

  // Restore unlock within the same tab session (client-only; safe after mount).
  useEffect(() => {
    if (sessionStorage.getItem("fusion-admin") === "1") setUnlocked(true);
  }, []);

  const errors = useMemo(() => collectMenuErrors(menu), [menu]);
  const json = useMemo(() => JSON.stringify(menu, null, 2), [menu]);

  // Single serializable edit helper — future "Save & Publish" just POSTs `menu`.
  function edit(mutate: (draft: ServicesMenu) => void) {
    setMenu((prev) => {
      const draft = clone(prev);
      mutate(draft);
      return draft;
    });
  }

  const activeCat = menu.categories.find((c) => c.id === activeCatId) ?? menu.categories[0];

  // ---- Gate ----
  if (!unlocked) {
    return (
      <div className="flex min-h-screen items-center justify-center p-6">
        <form
          onSubmit={(e) => {
            e.preventDefault();
            if (pw === ADMIN_PASSWORD) {
              sessionStorage.setItem("fusion-admin", "1");
              setUnlocked(true);
            } else {
              setPwError(true);
            }
          }}
          className="w-full max-w-sm rounded-lg border border-border bg-surface p-6 shadow-md"
        >
          <h1 className="font-serif text-2xl font-semibold text-ink">Menu Editor</h1>
          <p className="mt-1 text-sm text-ink-soft">Enter the password to edit the services menu.</p>
          <input
            type="password"
            value={pw}
            onChange={(e) => {
              setPw(e.target.value);
              setPwError(false);
            }}
            placeholder="Password"
            autoFocus
            className="mt-4 w-full rounded-sm border border-border px-3 py-2.5 text-base outline-none focus:border-gold"
          />
          {pwError && <p className="mt-2 text-sm text-destructive">Incorrect password.</p>}
          <button type="submit" className="btn btn-espresso mt-4 w-full">
            Unlock
          </button>
        </form>
      </div>
    );
  }

  const inputCls =
    "w-full rounded-sm border border-border bg-white px-2.5 py-2 text-sm outline-none focus:border-gold";
  const iconBtn =
    "inline-flex h-8 w-8 items-center justify-center rounded-sm border border-border bg-white text-ink-soft hover:bg-muted disabled:opacity-30 disabled:cursor-not-allowed";

  return (
    <div className="mx-auto max-w-[1400px] p-4 sm:p-6">
      {/* Top bar */}
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3 rounded-lg border border-border bg-surface p-4 shadow-sm">
        <div>
          <h1 className="font-serif text-xl font-semibold text-ink">Fusion Salon — Menu Editor</h1>
          <p className="text-sm text-ink-soft">
            Edit below, then export. Commit <code className="text-ink">data/services.json</code> to publish.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            disabled={errors.length > 0}
            onClick={async () => {
              try {
                await navigator.clipboard.writeText(json);
                setCopied(true);
                setTimeout(() => setCopied(false), 1500);
              } catch {
                /* clipboard blocked — user can still Download */
              }
            }}
            className="btn btn-outline !min-h-[42px] !py-2 text-sm"
          >
            {copied ? <CheckIcon width={16} height={16} /> : <CopyIcon width={16} height={16} />}
            {copied ? "Copied" : "Copy JSON"}
          </button>
          <button
            type="button"
            disabled={errors.length > 0}
            onClick={() => {
              const blob = new Blob([json], { type: "application/json" });
              const url = URL.createObjectURL(blob);
              const a = document.createElement("a");
              a.href = url;
              a.download = "services.json";
              a.click();
              URL.revokeObjectURL(url);
            }}
            className="btn btn-espresso !min-h-[42px] !py-2 text-sm"
          >
            <DownloadIcon width={16} height={16} />
            Download services.json
          </button>
        </div>
      </div>

      {/* Validation banner */}
      {errors.length > 0 ? (
        <div className="mb-5 rounded-lg border border-destructive/30 bg-destructive/5 p-4">
          <p className="text-sm font-semibold text-destructive">
            {errors.length} issue{errors.length > 1 ? "s" : ""} — fix before exporting:
          </p>
          <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-ink-soft">
            {errors.slice(0, 12).map((e, i) => (
              <li key={i}>{e}</li>
            ))}
          </ul>
        </div>
      ) : (
        <div className="mb-5 flex items-center gap-2 rounded-lg border border-border bg-surface p-3 text-sm text-ink-soft">
          <CheckIcon width={16} height={16} className="text-whatsapp" />
          Valid — ready to export.
        </div>
      )}

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-[1.05fr_0.95fr]">
        {/* ---- EDITOR ---- */}
        <div className="space-y-5">
          {/* Menu-level fields */}
          <section className="rounded-lg border border-border bg-surface p-4 shadow-sm">
            <h2 className="mb-3 text-sm font-semibold uppercase tracking-wide text-ink-mute">Menu settings</h2>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-[100px_1fr]">
              <label className="text-sm">
                <span className="mb-1 block text-ink-soft">Currency</span>
                <input
                  className={inputCls}
                  value={menu.currency}
                  onChange={(e) => edit((d) => (d.currency = e.target.value))}
                />
              </label>
              <label className="text-sm">
                <span className="mb-1 block text-ink-soft">Price note</span>
                <input
                  className={inputCls}
                  value={menu.priceNote}
                  onChange={(e) => edit((d) => (d.priceNote = e.target.value))}
                />
              </label>
            </div>
          </section>

          {/* Category tabs + management */}
          <section className="rounded-lg border border-border bg-surface p-4 shadow-sm">
            <div className="mb-3 flex flex-wrap items-center gap-2">
              {menu.categories.map((cat, ci) => (
                <div
                  key={cat.id}
                  className={`flex items-center gap-1 rounded-full border px-1 ${
                    cat.id === activeCat?.id ? "border-ink bg-ink text-cream" : "border-border bg-white"
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => setActiveCatId(cat.id)}
                    className="px-3 py-1.5 text-sm font-semibold"
                  >
                    {cat.label || "Untitled"}
                  </button>
                  <button
                    type="button"
                    title="Move left"
                    onClick={() => edit((d) => move(d.categories, ci, -1))}
                    className="px-1 text-xs opacity-70 hover:opacity-100"
                    disabled={ci === 0}
                  >
                    ‹
                  </button>
                  <button
                    type="button"
                    title="Move right"
                    onClick={() => edit((d) => move(d.categories, ci, 1))}
                    className="px-1 pr-2 text-xs opacity-70 hover:opacity-100"
                    disabled={ci === menu.categories.length - 1}
                  >
                    ›
                  </button>
                </div>
              ))}
              <button
                type="button"
                onClick={() =>
                  edit((d) => {
                    const taken = new Set(d.categories.map((c) => c.id));
                    const id = slugify(`category-${d.categories.length + 1}`, taken);
                    d.categories.push({ id, label: "New Category", subcategories: [] });
                    setActiveCatId(id);
                  })
                }
                className="inline-flex items-center gap-1 rounded-full border border-dashed border-border px-3 py-1.5 text-sm text-ink-soft hover:border-ink hover:text-ink"
              >
                <PlusIcon width={14} height={14} /> Category
              </button>
            </div>

            {activeCat && (
              <div className="flex flex-wrap items-center gap-2 border-t border-border pt-3">
                <input
                  className={`${inputCls} max-w-xs`}
                  value={activeCat.label}
                  aria-label="Category name"
                  onChange={(e) =>
                    edit((d) => {
                      const c = d.categories.find((x) => x.id === activeCat.id);
                      if (c) c.label = e.target.value;
                    })
                  }
                />
                <button
                  type="button"
                  onClick={() => {
                    if (menu.categories.length <= 1) return;
                    const nextId = menu.categories.find((c) => c.id !== activeCat.id)?.id ?? "";
                    edit((d) => {
                      d.categories = d.categories.filter((c) => c.id !== activeCat.id);
                    });
                    setActiveCatId(nextId);
                  }}
                  disabled={menu.categories.length <= 1}
                  className="inline-flex items-center gap-1 rounded-sm border border-border px-2.5 py-2 text-sm text-destructive hover:bg-destructive/5 disabled:opacity-30"
                >
                  <TrashIcon width={15} height={15} /> Delete category
                </button>
              </div>
            )}
          </section>

          {/* Subcategories of active category */}
          {activeCat?.subcategories.map((sub, si) => {
            const takenSub = new Set(activeCat.subcategories.map((s) => s.id));
            return (
              <section key={sub.id} className="rounded-lg border border-border bg-surface p-4 shadow-sm">
                <div className="mb-3 flex flex-wrap items-center gap-2">
                  <input
                    className={`${inputCls} max-w-xs font-semibold`}
                    value={sub.label}
                    aria-label="Subcategory name"
                    onChange={(e) =>
                      edit((d) => {
                        const c = d.categories.find((x) => x.id === activeCat.id);
                        const s = c?.subcategories.find((x) => x.id === sub.id);
                        if (s) s.label = e.target.value;
                      })
                    }
                  />
                  <div className="ml-auto flex items-center gap-1">
                    <button
                      type="button"
                      title="Move up"
                      className={iconBtn}
                      disabled={si === 0}
                      onClick={() =>
                        edit((d) => move(d.categories.find((x) => x.id === activeCat.id)!.subcategories, si, -1))
                      }
                    >
                      <ChevronDownIcon width={15} height={15} className="rotate-180" />
                    </button>
                    <button
                      type="button"
                      title="Move down"
                      className={iconBtn}
                      disabled={si === activeCat.subcategories.length - 1}
                      onClick={() =>
                        edit((d) => move(d.categories.find((x) => x.id === activeCat.id)!.subcategories, si, 1))
                      }
                    >
                      <ChevronDownIcon width={15} height={15} />
                    </button>
                    <button
                      type="button"
                      title="Delete subcategory"
                      className={`${iconBtn} text-destructive`}
                      onClick={() =>
                        edit((d) => {
                          const c = d.categories.find((x) => x.id === activeCat.id);
                          if (c) c.subcategories = c.subcategories.filter((x) => x.id !== sub.id);
                        })
                      }
                    >
                      <TrashIcon width={15} height={15} />
                    </button>
                  </div>
                </div>

                {/* Items */}
                <div className="space-y-2">
                  <div className="hidden grid-cols-[1fr_110px_1fr_auto] gap-2 px-1 text-xs font-semibold uppercase tracking-wide text-ink-mute sm:grid">
                    <span>Name</span>
                    <span>Price</span>
                    <span>Note</span>
                    <span />
                  </div>
                  {sub.items.map((item, ii) => (
                    <div
                      key={ii}
                      className="grid grid-cols-1 gap-2 rounded-sm border border-border/70 p-2 sm:grid-cols-[1fr_110px_1fr_auto] sm:border-0 sm:p-0"
                    >
                      <input
                        className={inputCls}
                        placeholder="Service name"
                        value={item.name}
                        onChange={(e) =>
                          edit((d) => {
                            const it = d.categories
                              .find((x) => x.id === activeCat.id)!
                              .subcategories.find((x) => x.id === sub.id)!.items[ii];
                            it.name = e.target.value;
                          })
                        }
                      />
                      <input
                        className={inputCls}
                        placeholder="150"
                        value={item.price}
                        onChange={(e) =>
                          edit((d) => {
                            const it = d.categories
                              .find((x) => x.id === activeCat.id)!
                              .subcategories.find((x) => x.id === sub.id)!.items[ii];
                            it.price = e.target.value;
                          })
                        }
                      />
                      <input
                        className={inputCls}
                        placeholder="note (optional)"
                        value={item.note ?? ""}
                        onChange={(e) =>
                          edit((d) => {
                            const it = d.categories
                              .find((x) => x.id === activeCat.id)!
                              .subcategories.find((x) => x.id === sub.id)!.items[ii];
                            it.note = e.target.value;
                          })
                        }
                      />
                      <div className="flex items-center gap-1">
                        <button
                          type="button"
                          title="Move up"
                          className={iconBtn}
                          disabled={ii === 0}
                          onClick={() =>
                            edit((d) =>
                              move(
                                d.categories.find((x) => x.id === activeCat.id)!.subcategories.find(
                                  (x) => x.id === sub.id
                                )!.items,
                                ii,
                                -1
                              )
                            )
                          }
                        >
                          <ChevronDownIcon width={14} height={14} className="rotate-180" />
                        </button>
                        <button
                          type="button"
                          title="Move down"
                          className={iconBtn}
                          disabled={ii === sub.items.length - 1}
                          onClick={() =>
                            edit((d) =>
                              move(
                                d.categories.find((x) => x.id === activeCat.id)!.subcategories.find(
                                  (x) => x.id === sub.id
                                )!.items,
                                ii,
                                1
                              )
                            )
                          }
                        >
                          <ChevronDownIcon width={14} height={14} />
                        </button>
                        <button
                          type="button"
                          title="Delete item"
                          className={`${iconBtn} text-destructive`}
                          onClick={() =>
                            edit((d) => {
                              const s = d.categories
                                .find((x) => x.id === activeCat.id)!
                                .subcategories.find((x) => x.id === sub.id)!;
                              s.items.splice(ii, 1);
                            })
                          }
                        >
                          <TrashIcon width={14} height={14} />
                        </button>
                      </div>
                    </div>
                  ))}
                  <button
                    type="button"
                    onClick={() =>
                      edit((d) => {
                        const s = d.categories
                          .find((x) => x.id === activeCat.id)!
                          .subcategories.find((x) => x.id === sub.id)!;
                        s.items.push({ name: "", price: "", note: "" });
                      })
                    }
                    className="inline-flex items-center gap-1 text-sm font-medium text-gold hover:underline"
                  >
                    <PlusIcon width={14} height={14} /> Add item
                  </button>
                </div>
              </section>
            );
          })}

          {/* Add subcategory */}
          {activeCat && (
            <button
              type="button"
              onClick={() =>
                edit((d) => {
                  const c = d.categories.find((x) => x.id === activeCat.id)!;
                  const taken = new Set(c.subcategories.map((s) => s.id));
                  c.subcategories.push({
                    id: slugify(`${c.id}-sub-${c.subcategories.length + 1}`, taken),
                    label: "New Subcategory",
                    items: [],
                  });
                })
              }
              className="inline-flex w-full items-center justify-center gap-1 rounded-lg border border-dashed border-border py-3 text-sm text-ink-soft hover:border-ink hover:text-ink"
            >
              <PlusIcon width={16} height={16} /> Add subcategory to “{activeCat.label}”
            </button>
          )}
        </div>

        {/* ---- LIVE PREVIEW (same component as the public site) ---- */}
        <div className="lg:sticky lg:top-4 lg:h-fit">
          <div className="mb-2 text-sm font-semibold uppercase tracking-wide text-ink-mute">Live preview</div>
          <div className="overflow-hidden rounded-lg border border-border bg-cream shadow-sm">
            <div className="max-h-[80vh] overflow-y-auto">
              <Services menu={menu} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
