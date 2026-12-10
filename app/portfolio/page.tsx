
"use client";

import { useState } from "react";

const projects = [
  {
    id: 1,
    title: "Housing vs Income",
    category: "Data Analysis",
    image: "/project1.jpg",
  },
  {
    id: 2,
    title: "Ethical Visualization Checklist",
    category: "Data Visualization",
    image: "/project2.jpg",
  },
  {
    id: 3,
    title: "Portfolio Website",
    category: "Web Development",
    image: "/project3.jpg",
  },
  {
    id: 4,
    title: "Regression Case Study",
    category: "Machine Learning",
    image: "/project4.jpg",
  },
  {
    id: 5,
    title: "Reproducible Workflow",
    category: "Data Engineering",
    image: "/project5.jpg",
  },
];

export default function PortfolioPage() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <main className="min-h-screen bg-[#e3d2ad] text-[#292823]">
      <header className="relative mx-auto flex max-w-7xl items-center justify-between px-8 py-10">
        <a href="/" className="text-sm font-semibold tracking-widest">
          BRYAN JOHNSON
        </a>

        <button
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation"
          aria-expanded={menuOpen}
          className="flex flex-col gap-[6px]"
        >
          <span className="h-[2px] w-7 bg-current" />
          <span className="h-[2px] w-7 bg-current" />
          <span className="h-[2px] w-7 bg-current" />
        </button>

        {menuOpen && (
          <nav className="absolute right-8 top-24 z-10 flex w-48 flex-col gap-5 border border-black/10 bg-[#e3d2ad] p-6">
            <a href="/">Home</a>
            <a href="#work">Selected Work</a>
            <a href="#about">About</a>
          </nav>
        )}
      </header>

      <section id="work" className="mx-auto max-w-7xl px-8 pb-24">
        <div className="py-16 text-center">
          <h1 className="text-4xl font-light tracking-tight md:text-6xl">
            Selected Work
          </h1>

          <p className="mt-5 text-sm tracking-wide opacity-70">
            Software Engineering · Data Science · Analytics
          </p>
        </div>

        <div className="grid grid-cols-1 gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
          {projects.map((project) => (
            <article key={project.id} className="group">
              <div className="mb-4 flex items-center justify-between gap-3">
                <h2 className="text-base font-medium">
                  {project.title}
                </h2>

                <span className="text-xs opacity-50">
                  0{project.id}
                </span>
              </div>

              <div className="aspect-[4/3] overflow-hidden bg-black/5">
                <img
                  src={project.image}
                  alt={project.title}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>

              <p className="mt-3 text-xs uppercase tracking-widest opacity-60">
                {project.category}
              </p>
            </article>
          ))}
        </div>
      </section>

      <section
        id="about"
        className="mx-auto max-w-7xl border-t border-black/15 px-8 py-20"
      >
        <h2 className="mb-6 text-3xl font-light">
          About Me
        </h2>

        <p className="max-w-2xl leading-relaxed opacity-80">
          I am a software developer with a background in data
          science, analytics, and information technology.
          My interests lie in building practical applications,
          solving complex problems, and transforming data
          into meaningful insights.
        </p>
      </section>

      <footer className="mx-auto flex max-w-7xl justify-between border-t border-black/15 px-8 py-8 text-xs opacity-60">
        <span>© {new Date().getFullYear()} Bryan Johnson</span>
        <span>Personal Portfolio</span>
      </footer>
    </main>
  );
}
