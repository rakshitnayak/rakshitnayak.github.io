"use client";

import { useState } from "react";
import { LuArrowLeft, LuArrowRight, LuNotebookPen, LuPlus } from "react-icons/lu";
import type { CareerData } from "@/lib/career";
import "./CareerTimeline.css";

export default function CareerTimeline({ career }: { career: CareerData }) {
  const { roles, source, learning = [] } = career;
  const [page, setPage] = useState(0);
  const [skill, setSkill] = useState("");
  const [open, setOpen] = useState<string[]>([]);
  const skills = Array.from(new Set(roles.flatMap(role => role.technologies))).sort();
  const visible = roles.filter(role => !skill || role.technologies.includes(skill));
  const allOpen = visible.every(role => open.includes(role.id));
  const index = page % (learning.length || 1);
  const entry = learning[index];

  return (
    <main className="career-page px-4 pb-16 pt-8 md:px-8 md:pt-12">
      <div className="flex flex-wrap items-baseline justify-between gap-4">
        <h1 className="text-4xl font-bold tracking-tight md:text-5xl">
          Career<span className="text-[#6e57e0]">.</span>
        </h1>
        <div className="career-controls flex gap-5 text-sm text-[#555]">
          <a href={source} target="_blank" rel="noopener noreferrer">LinkedIn ↗</a>
          <button onClick={() => window.print()}>Print / PDF</button>
        </div>
      </div>

      {entry && (
        <section aria-label="Learning notes" className="learning-note my-9 rounded-xl p-5 sm:px-7">
          <div className="flex items-center justify-between gap-2 text-[#5742b7]">
            <h2 className="flex items-center gap-2 text-sm font-semibold">
              <LuNotebookPen aria-hidden /> Currently learning
            </h2>
            {learning.length > 1 && (
              <div className="flex items-center">
                <button aria-label="Previous note" onClick={() => setPage(index + learning.length - 1)}>
                  <LuArrowLeft />
                </button>
                <span className="text-xs tabular-nums">{index + 1} / {learning.length}</span>
                <button aria-label="Next note" onClick={() => setPage(index + 1)}>
                  <LuArrowRight />
                </button>
              </div>
            )}
          </div>
          <div aria-live="polite" aria-atomic="true">
            <h3 className="mb-1 mt-2 text-xl font-bold">{entry.title}</h3>
            <p className="max-w-xl text-[15px] leading-6 text-[#484555]">{entry.note}</p>
          </div>
        </section>
      )}

      <section aria-label="Experience" className="mt-9">
        <div className="mb-2 flex flex-wrap items-center justify-between gap-3">
          <h2 className="text-xl font-bold">Experience</h2>
          <div className="career-controls flex items-center gap-4 text-sm text-[#555]">
            <select aria-label="Filter roles by skill" value={skill}
              onChange={event => setSkill(event.target.value)}
              className="max-w-40 cursor-pointer appearance-auto bg-transparent py-2">
              <option value="">All skills</option>
              {skills.map(value => <option key={value}>{value}</option>)}
            </select>
            <button onClick={() => setOpen(allOpen ? [] : visible.map(role => role.id))}>
              {allOpen ? "Collapse all" : "Expand all"}
            </button>
          </div>
        </div>
        {roles.map(role => {
          const expanded = open.includes(role.id);
          return (
            <article key={role.id} className="career-role border-t border-[#e8e8e8]" hidden={!visible.includes(role)}>
              <h3>
                <button className="flex w-full items-center gap-4 py-5 text-left"
                  aria-expanded={expanded} aria-controls={role.id}
                  onClick={() => setOpen(ids => ids.includes(role.id)
                    ? ids.filter(id => id !== role.id) : [...ids, role.id])}>
                  <span className="flex flex-1 flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
                    <span>
                      <span className="block text-lg font-bold">{role.title}</span>
                      <span className="text-sm text-[#555]">{role.company}</span>
                    </span>
                    <span className="text-sm text-[#666]">{role.period}</span>
                  </span>
                  <LuPlus aria-hidden className="career-controls shrink-0" />
                </button>
              </h3>
              <div id={role.id} hidden={!expanded} className="career-details pb-6 text-sm leading-6 text-[#4a4a4a]">
                <p>{role.location}</p>
                <p className="mt-3 font-bold text-[#5843bd]">{role.impact}</p>
                <p>{role.summary}</p>
                <ul className="my-3 list-disc space-y-1 pl-5">
                  {role.highlights.map(item => <li key={item}>{item}</li>)}
                </ul>
                <p className="font-semibold">{role.technologies.join(" · ")}</p>
              </div>
            </article>
          );
        })}
      </section>
      <footer className="border-t pt-6 text-sm">
        <a className="career-controls text-[#5843bd]" href="mailto:rakshitnayak13@gmail.com">Get in touch ↗</a>
        <span className="hidden print:block">{source}</span>
      </footer>
    </main>
  );
}
