import { Road } from "./journey";
import { Component, useEffect, useRef, useState, type ReactNode } from "react";
import { createRoot } from "react-dom/client";
import {
  ArrowUpRight,
  ArrowUp,
  ArrowDown,
  Globe,
  MapPin,
  Menu,
  X,
  Copy,
  Check,
  ChevronDown,
  SquareTerminal,
  Search,
} from "lucide-react";
import { useMotion, drawNetwork } from "./motion";
import { Experiences, Terminal } from "./sections";
import { Projects } from "./projects";
import { github, email, bio } from "./content";
import "./style.css";
import "./scenes.css";
import "./responsive.css";
import "./studio.css";

function Git() {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M12 .7a11.6 11.6 0 0 0-3.67 22.6c.58.11.79-.25.79-.56v-2.18c-3.23.7-3.91-1.37-3.91-1.37-.53-1.34-1.3-1.7-1.3-1.7-1.05-.72.08-.71.08-.71 1.16.08 1.78 1.2 1.78 1.2 1.03 1.78 2.71 1.27 3.37.97.11-.75.41-1.27.74-1.56-2.58-.29-5.29-1.29-5.29-5.74 0-1.27.45-2.3 1.2-3.11-.12-.3-.52-1.48.11-3.08 0 0 .98-.31 3.2 1.19a11 11 0 0 1 5.82 0c2.22-1.5 3.19-1.19 3.19-1.19.64 1.6.24 2.78.12 3.08a4.5 4.5 0 0 1 1.19 3.11c0 4.46-2.72 5.44-5.31 5.73.42.36.79 1.07.79 2.16v3.2c0 .31.21.68.8.56A11.6 11.6 0 0 0 12 .7Z" />
    </svg>
  );
}
const ids = [
  "home",
  "about",
  "passion",
  "stack",
  "architecture",
  "security",
  "projects",
  "terminal",
  "road",
  "contact",
];
function Hero({ tr }: { tr: boolean }) {
  const canvas = useRef<HTMLCanvasElement>(null);
  useEffect(() => drawNetwork(canvas.current!), []);
  return (
    <section id="home">
      <div className="stage">
        <div className="rig">
          <img
            className="studio"
            src="/studio-2400.webp"
            srcSet="/studio-1200.webp 1200w, /studio-2400.webp 2400w"
            sizes="(max-width: 720px) 166vw, 112vw"
            fetchPriority="high"
            alt=""
            width="2400"
            height="1333"
          />
          <div className="glass">
            <img
              className="signature"
              src="/hy.svg"
              alt=""
              width="64"
              height="42"
            />
            <h1>
              {tr ? "Merhaba, ben Haktan" : "Hi, I'm Haktan"}
              <em>.</em>
            </h1>
            <h2>
              Backend {tr ? "Geliştirme" : "Development"} <em>&amp;</em>{" "}
              {tr ? "Siber Güvenlik" : "Cybersecurity"}
            </h2>
            <p>
              {tr
                ? "Güvenilir sistemler geliştiriyorum. Önceliğim güvenlik."
                : "Building reliable systems. Thinking security first."}
            </p>
          </div>
        </div>
        <div className="portal" aria-hidden="true">
          <canvas ref={canvas} />
          <span>{tr ? "Dünyama hoş geldin" : "Enter my world"}</span>
        </div>
        <div className="bottom container">
          <a href="#about">
            <span className="mouse" />
            {tr ? "Keşfetmek için kaydır" : "Scroll to explore"}
            <ArrowDown size={14} />
          </a>
          <hr />
          <span>
            <MapPin size={16} />
            İzmir, Türkiye
          </span>
        </div>
      </div>
    </section>
  );
}
function Contact({ tr }: { tr: boolean }) {
  const [status, set] = useState("");
  return (
    <section id="contact">
      <div className="container">
        <div className="mark">
          {[0, 1, 2].map((i) => (
            <img key={i} alt="" width="64" height="42" src="/hy.svg" />
          ))}
          <img
            className="seal"
            loading="lazy"
            width="400"
            height="500"
            src="/blade.svg"
            alt=""
          />
        </div>
        <div className="eyebrow">10 / {tr ? "İletişim" : "Contact"}</div>
        <h2>
          {tr ? "Üretmeye devam edeceğim" : "I will keep building"}
          <em>.</em>
        </h2>
        <p className="endline">
          {tr
            ? "Tutkuyla şekillendim. Dayanmak için inşa edildim."
            : "Forged by passion. Built to endure."}
        </p>
        <div className="mail">
          <a href={"mailto:" + email}>{email}</a>
          <button
            aria-label={tr ? "E-postayı kopyala" : "Copy email"}
            onClick={async () => {
              try {
                await navigator.clipboard.writeText(email);
                set("ok");
              } catch {
                set("error");
              }
              setTimeout(() => set(""), 2300);
            }}
          >
            {status === "ok" ? <Check /> : <Copy />}
          </button>
        </div>
        <small role="status">
          {status === "error"
            ? tr
              ? "Adresi seçerek kopyalayın"
              : "Select the address to copy manually"
            : status
              ? tr
                ? "Kopyalandı"
                : "Copied"
              : ""}
        </small>
        <footer>
          <a href={github}>
            <Git /> github.com/Xavnetex <ArrowUpRight size={16} />
          </a>
          <span>İzmir, Türkiye</span>
          <a href="#home">
            {tr ? "Başa dön" : "Back to top"}
            <ArrowUp size={18} />
          </a>
        </footer>
      </div>
    </section>
  );
}
function preference(key: "lang", value?: string) {
  try {
    const store = localStorage;
    if (value !== undefined) store.setItem("hy:" + key, value);
    return store.getItem("hy:" + key);
  } catch {
    return null;
  }
}
function App() {
  const [tr, language] = useState(() => preference("lang") === "tr");
  const [active, setActive] = useState("home"),
    [menu, toggle] = useState(false),
    [lang, choose] = useState(false),
    [query, search] = useState("");
  const palette = useRef<HTMLDialogElement>(null);

  const names = tr
    ? [
        "Ana Sayfa",
        "Hakkımda",
        "Hikâyem",
        "Teknolojiler",
        "Mimari",
        "Güvenlik",
        "Projeler",
        "Terminal",
        "Hedeflerim",
        "İletişim",
      ]
    : [
        "Home",
        "About",
        "My story",
        "Tech Stack",
        "Architecture",
        "Security",
        "Projects",
        "Terminal",
        "Goals",
        "Contact",
      ];
  useMotion(setActive, tr);
  useEffect(() => {
    document.documentElement.lang = tr ? "tr" : "en";
    preference("lang", document.documentElement.lang);
  }, [tr]);
  useEffect(() => {
    if (menu)
      document
        .querySelector<HTMLElement>("nav a")
        ?.focus({ preventScroll: true });
  }, [menu]);
  useEffect(() => {
    function keys(e: KeyboardEvent) {
      if (e.key === "Escape") {
        document
          .querySelector<HTMLElement>('header [aria-expanded="true"]')
          ?.focus({ preventScroll: true });
        toggle(false);
        choose(false);
      }
      if (
        palette.current?.open &&
        (e.key === "ArrowDown" || e.key === "ArrowUp")
      ) {
        const options = Array.from(
          palette.current.querySelectorAll<HTMLElement>("input,a"),
        );
        const index = options.indexOf(document.activeElement as HTMLElement);
        const next =
          (index + (e.key === "ArrowDown" ? 1 : -1) + options.length) %
          options.length;
        e.preventDefault();
        options[next]?.focus();
      }
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        search("");
        palette.current?.showModal();
        palette.current?.querySelector("input")?.focus();
      }
    }
    function close(e: Event) {
      if (!e.composedPath().includes(document.querySelector("header")!)) {
        choose(false);
        toggle(false);
      }
    }
    document.addEventListener("keydown", keys);
    document.addEventListener("click", close);
    if (location.hash)
      document
        .getElementById(location.hash.slice(1))
        ?.scrollIntoView({ behavior: "instant" });
    return () => {
      document.removeEventListener("keydown", keys);
      document.removeEventListener("click", close);
    };
  }, []);
  const links = ids.map((id, i) => (
    <a
      key={id}
      href={"#" + id}
      aria-current={id === active ? "location" : undefined}
      onClick={() => {
        toggle(false);
        choose(false);
        palette.current?.close();
      }}
    >
      {id === "terminal" && <SquareTerminal size={16} />}
      {names[i]}
    </a>
  ));
  return (
    <>
      <a className="skip" href="#about">
        {tr ? "İçeriğe geç" : "Skip intro"}
      </a>
      <header>
        <div className="bar">
          <a
            href="#home"
            aria-label="Haktan Yürür"
            onClick={() => toggle(false)}
          >
            <img src="/hy.svg" alt="" height="42" width="50" />
          </a>
          <nav className={menu ? "open" : ""}>
            {links.filter(
              (link) => !["passion", "road"].includes(String(link.key)),
            )}
          </nav>
          <div className="tools">
            <button
              aria-label={tr ? "TR — Dil" : "EN — Language"}
              aria-expanded={lang}
              onClick={() => {
                choose(!lang);
                toggle(false);
              }}
            >
              <Globe size={17} />
              {tr ? "TR" : "EN"}
              <ChevronDown size={13} />
            </button>
            {lang && (
              <div className="languages">
                {["English", "Türkçe"].map((l, i) => (
                  <button
                    key={l}
                    onClick={() => {
                      language(!!i);
                      choose(false);
                    }}
                  >
                    {l}
                    {tr === !!i && <Check size={15} />}
                  </button>
                ))}
              </div>
            )}
            <a
              className="btn"
              aria-current={active === "contact" ? "location" : undefined}
              href="#contact"
              onClick={() => {
                choose(false);
                toggle(false);
              }}
            >
              {names[names.length - 1]}
              <ArrowUpRight />
            </a>
            <button
              className="menu"
              aria-label={tr ? "Menü" : "Menu"}
              aria-expanded={menu}
              onClick={() => {
                toggle(!menu);
                choose(false);
              }}
            >
              {menu ? <X /> : <Menu />}
            </button>
          </div>
        </div>
        <div className="progress" />
      </header>
      <main>
        <Hero tr={tr} />
        <Experiences tr={tr} story={bio[+tr]} />
        <Projects tr={tr} />
        <Terminal
          tr={tr}
          open={() => {
            search("");
            palette.current?.showModal();
          }}
        />
        <Road tr={tr} />
        <Contact tr={tr} />
      </main>
      <dialog
        ref={palette}
        aria-label={tr ? "Gezinme" : "Navigation"}
        onClick={(e) => {
          if (e.target === palette.current) palette.current.close();
        }}
      >
        <div>
          <Search />
          <input
            placeholder={tr ? "Bölüm ara" : "Find a section"}
            aria-label={tr ? "Ara" : "Search"}
            value={query}
            onChange={(e) => search(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter")
                palette.current?.querySelector("a")?.click();
            }}
          />
          <button
            aria-label={tr ? "Kapat" : "Close"}
            onClick={() => palette.current?.close()}
          >
            <X />
          </button>
        </div>
        {links.filter((_, i) =>
          names[i]
            .toLocaleLowerCase(tr ? "tr" : "en")
            .includes(query.toLocaleLowerCase(tr ? "tr" : "en")),
        )}
      </dialog>
      <div id="cursor" />
    </>
  );
}
class Boundary extends Component<{ children: ReactNode }> {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  render() {
    return this.state.failed ? (
      <main className="container">
        <h1>Haktan Yürür</h1>
        <a href={github}>GitHub</a> · <a href={"mailto:" + email}>{email}</a>
      </main>
    ) : (
      this.props.children
    );
  }
}
createRoot(document.getElementById("root")!).render(
  <Boundary>
    <App />
  </Boundary>,
);
