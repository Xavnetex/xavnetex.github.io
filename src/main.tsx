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
  UserRound,
} from "lucide-react";
import { useMotion, drawNetwork } from "./motion";
import { Experiences, Terminal } from "./sections";
import { github, email, bio } from "./content";
import "./style.css";
import "./scenes.css";
import "./responsive.css";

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
  "stack",
  "architecture",
  "security",
  "terminal",
  "contact",
];
function Hero({ tr }: { tr: boolean }) {
  const canvas = useRef<HTMLCanvasElement>(null);
  useEffect(() => drawNetwork(canvas.current!), []);
  return (
    <section id="home">
      <div className="stage">
        <div className="art" aria-hidden="true">
          <img
            fetchPriority="high"
            srcSet="/core-800.webp 800w, /core.webp 1280w"
            sizes="(max-width: 820px) min(92vw, 50vh), min(57vw, 88vh, 1120px)"
            src="/core.webp"
            alt=""
            width="1280"
            height="1280"
          />
          <canvas ref={canvas} />
          <div className="glow" />
        </div>
        <div className="container hero">
          <div className="eyebrow">
            {tr ? "Yazılım Geliştirici" : "Software Developer"}
          </div>
          <h1 aria-label="Haktan Yürür">
            {["HAKTAN", "YÜRÜR"].map((word, i) => (
              <span key={word}>
                {[...word].map((c, j) => (
                  <i
                    key={j}
                    style={{ animationDelay: (j + i * 4) * 45 + "ms" }}
                  >
                    {c}
                  </i>
                ))}
                {i === 1 && <b>.</b>}
              </span>
            ))}
          </h1>
          <h2>
            Backend {tr ? "Geliştirme" : "Development"} <em>&</em>{" "}
            {tr ? "Siber Güvenlik" : "Cybersecurity"}
          </h2>
          <p>
            {tr
              ? "Güvenilir sistemler geliştiriyorum. Önceliğim güvenlik."
              : "Building reliable systems. Thinking security first."}
          </p>
          <div className="actions">
            <a
              className="btn primary"
              aria-label={
                tr ? "Projelerimi Keşfet — GitHub" : "Explore My Work — GitHub"
              }
              href={github}
              target="_blank"
              rel="noopener noreferrer"
            >
              <Git />
              {tr ? "Projelerimi Keşfet" : "Explore My Work"}
              <ArrowUpRight />
            </a>
            <a className="btn" href="#about">
              <UserRound />
              {tr ? "Hakkımda" : "About Me"}
            </a>
          </div>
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
        </div>
        <div className="eyebrow">{tr ? "İletişim" : "Contact"}</div>
        <h2>
          {tr
            ? "Birlikte güvenli sistemler geliştirelim"
            : "Let's Build Something Secure"}
          <em>.</em>
        </h2>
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
function preference(key: "lang" | "visited", value?: string) {
  try {
    const store = key === "lang" ? localStorage : sessionStorage;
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
  const [intro] = useState(() => !preference("visited") && !location.hash);
  const names = tr
    ? [
        "Ana Sayfa",
        "Hakkımda",
        "Teknolojiler",
        "Mimari",
        "Güvenlik",
        "Terminal",
        "İletişim",
      ]
    : [
        "Home",
        "About",
        "Tech Stack",
        "Architecture",
        "Security",
        "Terminal",
        "Contact",
      ];
  useMotion(setActive, tr);
  useEffect(() => {
    document.documentElement.lang = tr ? "tr" : "en";
    preference("lang", document.documentElement.lang);
    preference("visited", "1");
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
      {intro && (
        <div className="intro" aria-hidden="true">
          <img src="/hy.svg" alt="" height="42" width="64" />
        </div>
      )}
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
          <nav className={menu ? "open" : ""}>{links}</nav>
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
              {names[6]}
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
        <Terminal
          tr={tr}
          open={() => {
            search("");
            palette.current?.showModal();
          }}
        />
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
