import { ArrowUpRight } from "lucide-react";
import "./projects.css";

const tags = ["PHP 8.2+", "MariaDB", "PDO", "Web Crypto API", "TOTP"];

const features = [
  {
    title: ["Identity & access", "Kimlik ve erişim"],
    description: [
      "Two-factor authentication, recovery codes, session controls and role checks.",
      "İki faktörlü doğrulama, kurtarma kodları, oturum ve rol kontrolleri.",
    ],
  },
  {
    title: ["Password vault", "Parola kasası"],
    description: [
      "Password generation, encrypted storage, folders and favorites.",
      "Parola üretimi, şifrelenmiş depolama, klasörler ve favoriler.",
    ],
  },
  {
    title: ["File integrity", "Dosya bütünlüğü"],
    description: [
      "Browser-side SHA-256, SHA-384 and SHA-512 hashing and comparison.",
      "Tarayıcıda SHA-256, SHA-384 ve SHA-512 özetleme ve karşılaştırma.",
    ],
  },
];

const layers = [
  ["Browser", "Tarayıcı", "Web Crypto API"],
  ["Application", "Uygulama", "PHP / PDO"],
  ["Database", "Veritabanı", "MariaDB"],
];

const projects = [
  {
    name: "PassHolder",
    href: "https://github.com/Xavnetex/PassHolder",
    tags,
    layers,
    features,
    summary: [
      "A security-focused web application I built for password management and file integrity.",
      "Parola yönetimi ve dosya bütünlüğü için geliştirdiğim güvenlik odaklı web uygulaması.",
    ],
    note: [
      "Local academic project. Vault encryption runs on the server. Production use requires an independent security review.",
      "Yerel ders projesi. Kasa sunucu tarafında şifrelenir. Üretim ortamı için bağımsız güvenlik değerlendirmesi gerekir.",
    ],
  },
];
export function Projects({ tr }: { tr: boolean }) {
  const lang = +tr;
  return (
    <section id="projects" aria-labelledby="projects-heading">
      <div className="container">
        <div className="eyebrow">
          08 / {tr ? "Seçili çalışma" : "Selected work"}
        </div>
        <h2 id="projects-heading">
          {tr ? "Neler geliştiriyorum" : "What I build"}
          <em>.</em>
        </h2>
        {projects.map(
          ({ name, href, summary, tags, layers, features, note }, i) => (
            <article key={name} className="project-card">
              <div className="project-overview">
                <div className="project-summary">
                  <span className="project-index">
                    {String(i + 1).padStart(2, "0")} /{" "}
                    {tr ? "ÖNE ÇIKAN PROJE" : "FEATURED PROJECT"}
                  </span>
                  <h3>{name}</h3>
                  <p>{summary[lang]}</p>
                  <ul className="project-tags">
                    {tags.map((tag) => (
                      <li key={tag}>{tag}</li>
                    ))}
                  </ul>
                  <a className="project-link" href={href}>
                    {tr
                      ? "Kaynak kodu ve belgeler"
                      : "Source code & documentation"}
                    <ArrowUpRight size={16} />
                  </a>
                </div>
                <div className="project-diagram">
                  <span className="project-index">
                    {tr ? "SİSTEM MİMARİSİ" : "SYSTEM ARCHITECTURE"}
                  </span>
                  <ol aria-label={tr ? "Sistem katmanları" : "System layers"}>
                    {layers.map(([en, turkish, technology]) => (
                      <li key={en}>
                        <strong>{tr ? turkish : en}</strong>
                        <span>{technology}</span>
                      </li>
                    ))}
                  </ol>
                </div>
              </div>
              <div className="project-features">
                {features.map((feature) => (
                  <div key={feature.title[0]}>
                    <h4>{feature.title[lang]}</h4>
                    <p>{feature.description[lang]}</p>
                  </div>
                ))}
              </div>
              <p className="project-note">{note[lang]}</p>
            </article>
          ),
        )}
      </div>
    </section>
  );
}
