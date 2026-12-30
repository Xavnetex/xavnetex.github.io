import { Passion } from "./journey";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import {
  ArrowRight,
  Box,
  Braces,
  Database,
  Fingerprint,
  Globe,
  LockKeyhole,
  Network,
  Reply,
  ShieldCheck,
} from "lucide-react";
import {
  bio,
  categories,
  email,
  github,
  principles,
  steps,
  tech,
  timeline,
} from "./content";
import { reduced } from "./motion";
type Props = { tr: boolean };
function About({ tr, story }: Props & { story: string }) {
  const [index, set] = useState(0);
  return (
    <section id="about">
      <div className="container">
        <div className="eyebrow">
          03 / {tr ? "Ben kimim?" : "Who I am"} · İzmir, Türkiye
        </div>
        <h2 className="story">
          {story.split(" ").map((w, i) => (
            <span key={i}>{w} </span>
          ))}
        </h2>
        <p className="purpose">
          {tr
            ? "Backend geliştirme, siber güvenlik ve yazılım mimarisiyle ilgileniyorum. Amacım yalnızca çalışan kod yazmak değil, güvenli, sürdürülebilir, anlaşılabilir ve geliştirilebilir sistemler oluşturmak. Öğrenmeyi, üretmeyi ve kendimi geliştirmeyi hayatımın bir parçası olarak görüyorum."
            : "My interests are backend development, cybersecurity and software architecture. I want to build secure systems that people can understand, maintain and extend. Learning, creating and improving are part of my everyday life."}
        </p>
        <div className="timeline">
          {timeline.map((item, i) => (
            <button key={i} aria-pressed={i === index} onClick={() => set(i)}>
              {item[+tr]}
            </button>
          ))}
          <p aria-live="polite">{timeline[index][2 + +tr]}</p>
        </div>
      </div>
    </section>
  );
}
// Displacements from each node's final position, expressed as a percentage of the orbit.
const offsets = [
  [12, -4],
  [-5, -2],
  [1, 12],
  [9, 4],
  [0, -11],
  [-12, -5],
  [10, 4],
  [0, 11],
  [-10, -3],
  [6, -4],
  [4, 9],
  [-8, 5],
];
function Stack({ tr }: Props) {
  const [index, set] = useState(1);
  const entry = tech[index];
  return (
    <section id="stack" className="scene">
      <div className="pin container split">
        <div className="copy">
          <div className="eyebrow">
            05 / {tr ? "Teknolojiler" : "Tech stack"}
          </div>
          <h2>
            {tr ? "Araçlarım" : "My arsenal"}
            <em>.</em>
          </h2>
          <p>
            {tr
              ? "Eğitimim boyunca tanıştığım diller ve geliştirme araçları."
              : "Languages and tools I’ve explored through my studies."}
          </p>
          <a className="concepts" href="#security">
            {tr ? "Güvenlik kavramları" : "Security concepts"}{" "}
            <ArrowRight size={16} />
          </a>
        </div>
        <div className="universe">
          <div className="orbits" aria-hidden="true">
            <i />
            <i />
            <i />
            <Network />
          </div>
          {tech.map(([title], i) => (
            <button
              key={title}
              aria-pressed={index === i}
              onClick={() => set(i)}
              onPointerEnter={(e) => {
                if (e.pointerType === "mouse") set(i);
              }}
              onFocus={() => set(i)}
              style={
                {
                  "--col": Math.floor(i / 4),
                  "--row": i % 4,
                  "--dx": offsets[i][0],
                  "--dy": offsets[i][1],
                } as CSSProperties
              }
            >
              {title}
            </button>
          ))}
        </div>
        <div className="detail" aria-live="polite">
          <div className="meta">{categories[entry[1]][+tr]}</div>
          <h3>{index === 11 ? "Microsoft SQL Server" : entry[0]}</h3>
          <p>{entry[2 + +tr]}</p>
        </div>
      </div>
    </section>
  );
}
const symbols = [Globe, Braces, Fingerprint, Box, Database, Reply];
function Architecture({ tr }: Props) {
  const [index, set] = useState(0);
  const [expired, toggle] = useState(false);
  const denied = expired && index >= 2;
  const current = denied && index > 2 ? 5 : index;
  const sample = [
    "GET /me",
    "GET /me → profile",
    expired ? "session → expired" : "session → user_id = 42",
    "profile.read → allowed",
    "SELECT name FROM users WHERE id = :id",
    expired ? '401 · {"error":"unauthorized"}' : '200 · {"name":"Haktan"}',
  ];
  const section = useRef<HTMLElement>(null);
  useEffect(() => {
    const el = section.current!;
    function handle(e: Event) {
      set((e as CustomEvent<number>).detail);
    }
    el.addEventListener("step", handle);
    return () => el.removeEventListener("step", handle);
  }, []);
  function move(i: number) {
    const el = section.current!;
    if (
      reduced() ||
      getComputedStyle(el.firstElementChild!).position !== "sticky"
    ) {
      set(i);
      return;
    }
    window.scrollTo({
      top:
        el.offsetTop +
        ((el.offsetHeight - el.firstElementChild!.clientHeight) * i) / 6,
      behavior: "smooth",
    });
  }
  return (
    <section id="architecture" ref={section} className="scene">
      <div className="pin container">
        <div className="eyebrow">
          06 / {tr ? "Backend mimarisi" : "Backend architecture"}
        </div>
        <h2>
          {tr ? "Sistemin içinde" : "Inside the system"}
          <em>.</em>
        </h2>
        <ol className="flow" data-expired={expired}>
          {steps.map((item, i) => {
            const Icon = symbols[i];
            return (
              <li
                key={i}
                className={
                  i <= current && (!expired || i < 3 || i === 5) ? "lit" : ""
                }
              >
                <button
                  aria-pressed={current === i}
                  disabled={expired && (i === 3 || i === 4)}
                  onClick={() => move(i)}
                >
                  <Icon />
                  <span>{item[+tr]}</span>
                </button>
                <i
                  aria-hidden="true"
                  style={{ "--step": i } as CSSProperties}
                />
              </li>
            );
          })}
        </ol>
        <div className="readout">
          <div className="meta">
            0{current + 1} / 06 <ArrowRight size={16} /> {steps[current][+tr]}
          </div>
          <div aria-live="polite">
            <p>
              {denied
                ? tr
                  ? "Oturum süresi doldu. İstek veritabanına ulaşmadan reddedilir."
                  : "The session expired. The request is rejected before reaching the database."
                : steps[current][2 + +tr]}
            </p>
            <code>{sample[current]}</code>
          </div>
          <button
            className="session"
            aria-pressed={expired}
            onClick={() => toggle(!expired)}
          >
            {tr ? "Süresi dolmuş oturum" : "Expired session"}
          </button>
        </div>
      </div>
    </section>
  );
}
function Security({ tr }: Props) {
  const [index, set] = useState(0);
  return (
    <section id="security" className="scene">
      <div className="container pin">
        <div className="eyebrow">
          07 / {tr ? "Güvenlik yaklaşımım" : "Security mindset"}
        </div>
        <h2>
          {tr
            ? "Güvenlik sonradan eklenmez."
            : "Security is not an afterthought."}{" "}
          <em>
            {tr ? "Mimarinin parçasıdır." : "It's part of the architecture."}
          </em>
        </h2>
        <div className="defense">
          <div className="shield" aria-hidden="true">
            {principles.map((_, i) => (
              <i
                key={i}
                style={{ "--layer": i } as CSSProperties}
                className={i === index ? "chosen" : ""}
              />
            ))}
            <LockKeyhole />
            <b className="layer-id">
              0{index + 1} / 0{principles.length}
            </b>
            <span className="encrypted">GET /me</span>
            <span className="encrypted cipher">•••••••</span>
            <span className="integrity">
              <ShieldCheck size={16} />
              {tr ? "Bütünlük" : "Integrity"}
            </span>
          </div>
          <div className="principles">
            {principles.map((item, i) => (
              <button key={i} aria-pressed={i === index} onClick={() => set(i)}>
                <span>0{i + 1}</span>
                {item[+tr]}
                <ArrowRight size={17} />
              </button>
            ))}
            <p aria-live="polite">{principles[index][2 + +tr]}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
export function Experiences({ tr, story }: Props & { story: string }) {
  return (
    <>
      <About tr={tr} story={story} />
      <Passion tr={tr} />
      <Stack tr={tr} />
      <Architecture tr={tr} />
      <Security tr={tr} />
    </>
  );
}
const commands = [
  "help",
  "about",
  "skills",
  "projects",
  "education",
  "github",
  "contact",
  "clear",
  "whoami",
];
function output(cmd: string, tr: boolean) {
  switch (cmd) {
    case "help":
      return commands.join("  ·  ");
    case "about":
      return bio[+tr];
    case "skills":
      return tech.map(([n]) => n).join(" · ");
    case "projects":
      return <a href="#projects">{tr ? "Projelerim" : "Selected projects"}</a>;
    case "github":
      return <a href={github}>{github}</a>;
    case "education":
      return timeline[0][2 + +tr];
    case "contact":
      return <a href={"mailto:" + email}>{email}</a>;
    case "whoami":
      return "Haktan Yürür / İzmir, Türkiye";
    default:
      return tr
        ? "Bilinmeyen komut. Liste için help yazın."
        : "Unknown command. Type help for a list.";
  }
}
export function Terminal({ tr, open }: Props & { open: () => void }) {
  const [value, change] = useState(""),
    [lines, set] = useState<string[]>([]);
  const history = useRef<string[]>([]),
    cursor = useRef(0),
    log = useRef<HTMLDivElement>(null),
    input = useRef<HTMLInputElement>(null);
  useEffect(() => {
    const node = log.current!;
    node.scrollTop = node.scrollHeight;
  }, [lines]);
  function run(command: string) {
    const cmd = command.trim().toLowerCase();
    if (!cmd) return;
    history.current = [...history.current.slice(-49), cmd];
    cursor.current = history.current.length;
    set(cmd === "clear" ? [] : [...lines.slice(-29), cmd]);
    change("");
    input.current?.focus({ preventScroll: true });
  }
  return (
    <section id="terminal">
      <div className="container">
        <div className="eyebrow">
          {tr ? "Etkileşimli terminal" : "Interactive terminal"}
        </div>
        <h2>
          {tr ? "Komut satırı" : "Command line"}
          <em>.</em>
        </h2>
        <div className="shell">
          <div className="titlebar">
            <span>haktan@portfolio ~</span>
            <button onClick={open}>
              {tr ? "Gezinme" : "Navigate"} <kbd>Ctrl / ⌘ K</kbd>
            </button>
          </div>
          <div
            ref={log}
            className="log"
            role="log"
            tabIndex={0}
            aria-label={tr ? "Komut çıktıları" : "Command output"}
          >
            <p>
              {tr
                ? "Komutlar için help yazın. Tamamlamak için Tab, geçmiş için ↑ ↓."
                : "Type help for commands. Tab to complete, ↑ ↓ for history."}
            </p>
            {lines.map((cmd, i) => (
              <div key={i}>
                <em>❯ </em>
                {cmd}
                <p>{output(cmd, tr)}</p>
              </div>
            ))}
          </div>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              run(value);
            }}
          >
            <em>❯</em>
            <input
              aria-label={tr ? "Komut" : "Command"}
              autoCapitalize="off"
              spellCheck="false"
              ref={input}
              maxLength={80}
              autoComplete="off"
              value={value}
              onChange={(e) => change(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "ArrowUp" || e.key === "ArrowDown") {
                  e.preventDefault();
                  cursor.current = Math.max(
                    0,
                    Math.min(
                      history.current.length,
                      cursor.current + (e.key === "ArrowUp" ? -1 : 1),
                    ),
                  );
                  change(history.current[cursor.current] ?? "");
                }
                if (e.key === "Tab" && !e.shiftKey && value) {
                  const matches = commands.filter((cmd) =>
                    cmd.startsWith(value.toLowerCase()),
                  );
                  if (matches.length === 1 && matches[0] !== value) {
                    e.preventDefault();
                    change(matches[0]);
                  }
                }
              }}
            />
            <button aria-label={tr ? "Çalıştır" : "Run"}>
              <ArrowRight />
            </button>
          </form>
        </div>
        <div className="shortcuts">
          {commands.map((c) => (
            <button key={c} onClick={() => run(c)}>
              {c}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
