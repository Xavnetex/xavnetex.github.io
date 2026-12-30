import { ArrowUpRight } from "lucide-react";
import "./projects.css";

const projects = [
  {
    name: "PassHolder",
    repo: "PassHolder",
    tags: ["PHP", "MariaDB", "Web Crypto API"],
    en: "Password management and file integrity tools with two-factor authentication, password generation and a personal vault.",
    tr: "İki faktörlü doğrulama, parola üretimi ve kişisel kasa içeren parola yönetimi ve dosya bütünlüğü araçları.",
  },
  {
    name: "MatchDebrief",
    repo: "matchdebrief",
    tags: ["OOP"],
    en: "An academic project for Object-Oriented Programming II.",
    tr: "Nesne Tabanlı Programlama II dersi için geliştirilen akademik proje.",
  },
  {
    name: "Veri-Bilimi",
    repo: "Veri-Bilimi",
    tags: [],
    en: "A repository dedicated to data science.",
    tr: "Veri bilimi çalışmalarına ayrılmış bir kod deposu.",
  },
];

export function Projects({ tr }: { tr: boolean }) {
  return (
    <section id="projects" aria-labelledby="projects-heading">
      <div className="container">
        <div className="eyebrow">{tr ? "Seçili çalışmalar" : "Selected work"}</div>
        <h2 id="projects-heading">
          {tr ? "Geliştirdiğim projeler" : "Projects I've built"}
          <em>.</em>
        </h2>
        <div className="project-grid">
          {projects.map((project, index) => (
            <article className="project-card" key={project.repo}>
              <span className="project-index">0{index + 1} / GITHUB</span>
              <h3>{project.name}</h3>
              <p>{tr ? project.tr : project.en}</p>
              {project.tags.length > 0 && (
                <ul className="project-tags">
                  {project.tags.map((tag) => (
                    <li key={tag}>{tag}</li>
                  ))}
                </ul>
              )}
              <a
                href={"https://github.com/Xavnetex/" + project.repo}
                aria-label={project.name + (tr ? " kaynak kodu" : " source code")}
              >
                {tr ? "Kaynak kodu" : "Source code"} <ArrowUpRight size={16} />
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
