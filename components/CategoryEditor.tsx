"use client";
import { useState } from "react";
import {
  categoryGroups,
  categories,
  groups,
  slugify,
  type Data,
} from "../lib/model";
import { change } from "../lib/store";
import { Notice } from "./ui";

export function CategoryEditor({ data }: { data: Data }) {
  const first = data.categories[0];
  const groupFor = (name: string) =>
    data.categoryAssignments?.[name] ||
    groups[categoryGroups[categories.indexOf(name)]] ||
    groups[0];
  const [source, setSource] = useState(first),
    [name, setName] = useState(first),
    [group, setGroup] = useState(groupFor(first)),
    [msg, setMsg] = useState("");
  return (
    <details className="category-editor">
      <summary>Categorieën beheren</summary>
      <form
        onSubmit={async (e) => {
          e.preventDefault();
          const next = name.trim();
          try {
            await change((d) => {
              if (
                !d.categories.includes(source) ||
                !slugify(next) ||
                d.categories.some(
                  (c) => c !== source && slugify(c) === slugify(next),
                )
              )
                throw Error(
                  "Kies een bestaande categorie en een unieke, herkenbare naam.",
                );
              d.categories = d.categories.map((c) => (c === source ? next : c));
              for (const p of d.products)
                if (p.category === source) {
                  p.category = next;
                  p.updated = new Date().toISOString();
                }
              const assignments = { ...d.categoryAssignments };
              delete assignments[source];
              d.categoryAssignments = { ...assignments, [next]: group };
            });
            setSource(next);
            setName(next);
            setMsg("Categorie bijgewerkt.");
          } catch (e) {
            setMsg((e as Error).message);
          }
        }}
      >
        <label>
          Categorie bewerken
          <select
            aria-label="Categorie bewerken"
            value={source}
            onChange={(e) => {
              const c = e.target.value;
              setSource(c);
              setName(c);
              setGroup(groupFor(c));
              setMsg("");
            }}
          >
            {data.categories.map((c) => (
              <option key={c}>{c}</option>
            ))}
          </select>
        </label>
        <div className="formpair">
          <label>
            Categorienaam
            <input
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          </label>
          <label>
            Hoofdcategorie
            <select value={group} onChange={(e) => setGroup(e.target.value)}>
              {groups.map((g) => (
                <option key={g}>{g}</option>
              ))}
            </select>
          </label>
        </div>
        <button className="btn secondary">Categorie opslaan</button>
        {msg && <Notice>{msg}</Notice>}
      </form>
    </details>
  );
}
