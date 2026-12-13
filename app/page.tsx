"use client";
import ar from "../lib/ar.json";
import english from "../lib/en.json";
import { useState, useEffect, useRef } from "react";
import {
  House,
  Video,
  Layers,
  ChartNoAxesCombined,
  BookOpen,
  Settings,
  MessageSquareCheck,
  Moon,
  Sun,
  Globe,
  Play,
  Star,
  Printer,
  Trash2,
  Clock3,
  Pause,
  ShieldCheck,
  CalendarDays,
  Target,
  ArrowUpLeft,
  ChevronDown,
  Search,
  Check,
  Menu,
  X,
  History,
  GraduationCap,
} from "lucide-react";
import {
  tracks,
  categories,
  levels,
  bank,
  select,
  type Pair,
  type Question,
} from "../lib/questions";
import {
  translate,
  pages,
  privacy,
  rubric,
  advice,
  star,
  learn,
  checklist,
} from "../lib/i18n";
import { initial, parse, key, type Data, type Summary } from "../lib/storage";
import { remaining, total, answered, score, type Answer } from "../lib/core";
import { Recorder, type RecordingControl } from "../components/audio";
const icons = [House, Video, Layers, ChartNoAxesCombined, BookOpen, Settings];
const all: Pair = ["الكل", "All"];
function Picker({
  label,
  options,
  value,
  set,
}: {
  label: string;
  options: [number, string][];
  value: number;
  set: (v: number) => void;
}) {
  return (
    <label>
      {label}
      <select value={value} onChange={(e) => set(+e.target.value)}>
        {options.map(([id, name]) => (
          <option key={id} value={id}>
            {name}
          </option>
        ))}
      </select>
    </label>
  );
}
export default function App() {
  const [d, update] = useState(initial),
    [issue, warn] = useState(""),
    [page, go] = useState(0),
    [menu, open] = useState(false);
  const [track, setTrack] = useState(0),
    [level, setLevel] = useState(-1),
    [count, setCount] = useState(5),
    [timer, setTimer] = useState(120);
  const [term, search] = useState(""),
    [cat, category] = useState(-1),
    [bt, filter] = useState(-1),
    [bl, difficulty] = useState(-1),
    [fav, only] = useState(false);
  const [qs, questions] = useState<Question[]>([]),
    [answers, change] = useState<Answer[]>([]),
    [i, index] = useState(0),
    [paused, pause] = useState(false);
  const urls = useRef(new Set<string>()),
    saved = useRef(false),
    title = useRef<HTMLHeadingElement>(null);
  const { en, dark, history: h } = d,
    t = translate(en),
    p = (v: Pair) => v[+en];
  const opts = (items: Pair[]): [number, string][] =>
    items.map((v, i): [number, string] => [i, p(v)]);
  const filters = (items: Pair[]): [number, string][] => [
    [-1, p(all)],
    ...opts(items),
  ];
  const active = page === 6 || page === 7;
  useEffect(() => {
    const wide = matchMedia("(min-width:901px)");
    const close = () => open(false);
    wide.addEventListener("change", close);
    return () => wide.removeEventListener("change", close);
  }, []);
  useEffect(() => {
    const pool = urls.current;
    queueMicrotask(() => {
      try {
        const raw = localStorage.getItem(key),
          data = parse(raw);
        if (raw && data === initial) warn("bad");
        update(data);
        setTimer(data.timer);
      } catch {
        warn("storage");
      }
    });
    return () => pool.forEach((u) => URL.revokeObjectURL(u));
  }, []);
  useEffect(() => {
    document.documentElement.dir = en ? "ltr" : "rtl";
    document.documentElement.lang = en ? "en" : "ar";
  }, [en]);
  useEffect(() => {
    window.scrollTo(0, 0);
    title.current?.focus({ preventScroll: true });
  }, [page, i]);
  useEffect(() => {
    if (!active) return;
    function leave(e: BeforeUnloadEvent) {
      e.preventDefault();
      e.returnValue = true;
    }
    window.addEventListener("beforeunload", leave);
    return () => window.removeEventListener("beforeunload", leave);
  }, [active]);
  function store(part: Partial<Data>) {
    const next = { ...d, ...part };
    update(next);
    try {
      localStorage.setItem(key, JSON.stringify(next));
      warn("");
    } catch {
      warn("storage");
    }
  }
  function clear() {
    urls.current.forEach((u) => URL.revokeObjectURL(u));
    urls.current.clear();
    change([]);
    questions([]);
    index(0);
  }
  const recorder = useRef<RecordingControl>(null),
    moving = useRef(false),
    trigger = useRef<HTMLButtonElement>(null),
    panel = useRef<HTMLElement>(null);
  async function move(action: () => void) {
    if (moving.current) return;
    moving.current = true;
    try {
      if (recorder.current?.active() && !(await recorder.current.finish()))
        return;
      action();
    } finally {
      moving.current = false;
    }
  }
  function dismiss() {
    open(false);
    requestAnimationFrame(() => trigger.current?.focus());
  }
  useEffect(() => {
    if (!menu) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    panel.current
      ?.querySelector<HTMLButtonElement>(
        "nav button[aria-current],nav button:first-child",
      )
      ?.focus();
    return () => {
      document.body.style.overflow = previous;
    };
  }, [menu]);
  function nav(n: number) {
    if (moving.current) return;
    if (menu && n === page) {
      dismiss();
      return;
    }
    open(false);
    if (
      active &&
      !confirm(
        t(
          ar.cancel_this_session_and_discard_answers,
          english.cancel_this_session_and_discard_answers,
        ),
      )
    ) {
      if (menu) dismiss();
      return;
    }
    clear();
    go(n);
    if (n === 1) setTimer(d.timer);
  }
  function start(list: Question[], duration = timer) {
    if (!list.length) return;
    clear();
    setTimer(duration);
    saved.current = false;
    questions(list);
    change(
      list.map(() => ({
        text: "",
        audio: "",
        ratings: [-1, -1, -1, -1],
        left: duration * 1000,
      })),
    );
    pause(false);
    go(6);
  }
  const a = answers[i],
    q = qs[i],
    running = page === 6 && !paused && !!a?.left;
  useEffect(() => {
    if (!running) return;
    let then = Date.now();
    const id = setInterval(() => {
      const now = Date.now(),
        prev = then;
      then = now;
      change((old) =>
        old.map((v, j) =>
          i === j ? { ...v, left: remaining(v.left, prev, now) } : v,
        ),
      );
    }, 100);
    return () => clearInterval(id);
  }, [i, running]);
  function edit(j: number, part: Partial<Answer>) {
    change((old) => old.map((v, k) => (k === j ? { ...v, ...part } : v)));
  }
  function audio(j: number, u: string) {
    if (answers[j].audio) {
      URL.revokeObjectURL(answers[j].audio);
      urls.current.delete(answers[j].audio);
    }
    if (u) urls.current.add(u);
    edit(j, { audio: u, ratings: [-1, -1, -1, -1] });
  }
  const totals = answers.map(total),
    rated = answers.filter((v) => total(v) !== null),
    skipped = answers.filter((v) => !answered(v)).length;
  function finish() {
    if (saved.current) return;
    if (
      rated.length + skipped < answers.length &&
      !confirm(
        t(
          ar.unrated_answers_will_be_excluded_continue,
          english.unrated_answers_will_be_excluded_continue,
        ),
      )
    )
      return;
    saved.current = true;
    store({
      history: [
        {
          date: new Date().getTime(),
          ids: qs.map((v) => v.id),
          totals,
          skipped,
        },
        ...h,
      ],
    });
    go(8);
  }
  const pct = (n: number | null) =>
    n === null ? t(ar.not_assessed, english.not_assessed) : n + "%";
  const scores = h.map((s) => score(s.totals)).filter((n) => n !== null);
  const avg = scores.length
    ? Math.round(scores.reduce((a, b) => a + b) / scores.length)
    : null;
  const stats = [
    {
      Icon: CalendarDays,
      name: t(ar.practice_sessions, english.practice_sessions),
      value: h.length,
    },
    {
      Icon: ChartNoAxesCombined,
      name: t(ar.average_self_rating, english.average_self_rating),
      value: pct(avg),
    },
    {
      Icon: Target,
      name: t(ar.rated_answers, english.rated_answers),
      value: h.flatMap((s) => s.totals).filter((n) => n !== null).length,
    },
    {
      Icon: Star,
      name: t(ar.saved_questions, english.saved_questions),
      value: d.favorites.length,
    },
  ];
  const metrics = (
    <div className="stats grid grid-cols-2 lg:grid-cols-4 gap-3">
      {stats.map(({ Icon, name, value }) => (
        <div className="card flex items-center gap-3" key={name}>
          <Icon />
          <div>
            <strong>{value}</strong>
            <small>{name}</small>
          </div>
        </div>
      ))}
    </div>
  );
  function coverage(s: Summary) {
    return (
      <small>
        {t(ar.coverage, english.coverage)}{" "}
        <bdi>
          {s.totals.filter((v) => v !== null).length}/{s.ids.length}
        </bdi>{" "}
        · {t(ar.skipped, english.skipped)} {s.skipped}
      </small>
    );
  }
  const sessions = (
    <section className="card">
      <div className="row">
        <h2>
          <History />
          {page
            ? t(ar.all_sessions, english.all_sessions)
            : t(ar.recent_sessions, english.recent_sessions)}
        </h2>
        {!page && (
          <button onClick={() => nav(3)}>
            {t(ar.view_all, english.view_all)}
          </button>
        )}
      </div>
      {!h.length ? (
        <div className="empty">
          <CalendarDays />
          <h3>{t(ar.no_sessions_yet, english.no_sessions_yet)}</h3>
          <p>
            {t(
              ar.complete_a_practice_interview_to_see_your_res,
              english.complete_a_practice_interview_to_see_your_res,
            )}
          </p>
        </div>
      ) : (
        h.slice(0, page ? h.length : 3).map((s, j) => (
          <div key={j} className="row entry">
            <div>
              <b>{p(tracks[bank.find((v) => v.id === s.ids[0])!.track])}</b>
              <small>
                {new Date(s.date).toLocaleString(en ? "en-US" : "ar-EG")}
              </small>
            </div>
            {coverage(s)}
            <b>{pct(score(s.totals))}</b>
            {page === 3 && (
              <button
                aria-label={t(ar.delete_session, english.delete_session)}
                onClick={() =>
                  confirm(
                    t(ar.delete_this_session, english.delete_this_session),
                  ) && store({ history: h.filter((v) => v !== s) })
                }
              >
                <Trash2 />
              </button>
            )}
          </div>
        ))
      )}
    </section>
  );
  const timerOptions: [number, string][] = [0, 60, 120, 180].map((n) => [
    n,
    n ? n + t(ar.seconds, english.seconds) : t(ar.off, english.off),
  ]);
  const available = bank.filter(
    (v) => v.track === track && (level === -1 || level === v.level),
  ).length;
  const found = bank.filter(
    (v) =>
      (cat < 0 || cat === v.category) &&
      (bt < 0 || bt === v.track) &&
      (bl < 0 || bl === v.level) &&
      (!fav || d.favorites.includes(v.id)) &&
      v.q.join(" ").toLowerCase().includes(term.trim().toLowerCase()),
  );
  const criteria = rubric.map((_, k) =>
    rated.length
      ? Math.round(
          (25 * rated.reduce((n, v) => n + v.ratings[k], 0)) / rated.length,
        )
      : 0,
  );
  const seconds = Math.ceil((a?.left || 0) / 1000);
  const logo = (
    <button className="logo" onClick={() => nav(0)}>
      <MessageSquareCheck />
      <span dir="ltr">
        Interview <em>Coach</em>
        <small>مدرب المقابلات الوظيفية</small>
      </span>
    </button>
  );
  const links = pages.slice(0, 6).map((v, k) => {
    const Icon = icons[k];
    return (
      <button
        key={k}
        aria-current={(page >= 6 ? 1 : page) === k ? "page" : undefined}
        onClick={() => nav(k)}
      >
        <Icon />
        {p(v)}
      </button>
    );
  });
  const lang = (
    <button className="pill" onClick={() => store({ en: !en })}>
      <Globe />
      {en ? "العربية" : "English"}
    </button>
  );
  const theme = (
    <button
      className="pill"
      aria-label={t(ar.toggle_theme, english.toggle_theme)}
      onClick={() => store({ dark: !dark })}
    >
      {dark ? <Sun /> : <Moon />}
    </button>
  );
  return (
    <div
      onKeyDown={(e) => {
        if (!menu) return;
        if (e.key === "Escape") {
          e.preventDefault();
          dismiss();
        }
        if (e.key === "Tab") {
          const buttons =
            panel.current?.querySelectorAll<HTMLButtonElement>("button");
          if (!buttons?.length) return;
          const first = buttons[0],
            last = buttons[buttons.length - 1];
          if (e.shiftKey && document.activeElement === first) {
            e.preventDefault();
            last.focus();
          } else if (!e.shiftKey && document.activeElement === last) {
            e.preventDefault();
            first.focus();
          }
        }
      }}
      className={"shell " + (dark ? "dark" : "")}
      dir={en ? "ltr" : "rtl"}
    >
      <aside
        id="navigation"
        ref={panel}
        role={menu ? "dialog" : undefined}
        aria-modal={menu || undefined}
        aria-label={t(ar.menu, english.menu)}
        className={menu ? "show" : ""}
      >
        {menu && (
          <button
            className="closeMenu"
            aria-label={t(ar.close, english.close)}
            onClick={dismiss}
          >
            <X />
          </button>
        )}
        {logo}
        <nav>{links}</nav>
        <div className="privacy">
          <ShieldCheck />
          {t(ar.private_practice, english.private_practice)}
          <small>
            {t(
              ar.your_data_stays_on_this_device,
              english.your_data_stays_on_this_device,
            )}
          </small>
        </div>
      </aside>
      <header inert={menu}>
        <button
          className="mobile"
          ref={trigger}
          aria-controls="navigation"
          aria-haspopup="dialog"
          aria-expanded={menu}
          aria-label={t(ar.menu, english.menu)}
          onClick={() => open(true)}
        >
          {menu ? <X /> : <Menu />}
        </button>
        <h1 ref={title} tabIndex={-1}>
          {p(pages[page])}
        </h1>
        <div className="flex gap-2">
          {lang}
          {theme}
        </div>
      </header>
      {menu && (
        <button
          className="shade"
          aria-label={t(ar.close, english.close)}
          tabIndex={-1}
          aria-hidden="true"
          onClick={dismiss}
        />
      )}
      <main inert={menu}>
        {issue && (
          <p role="alert">
            {issue === "bad"
              ? t(
                  ar.invalid_data_defaults_restored,
                  english.invalid_data_defaults_restored,
                )
              : t(
                  ar.storage_unavailable_changes_are_temporary,
                  english.storage_unavailable_changes_are_temporary,
                )}
          </p>
        )}
        {page === 0 && (
          <>
            <section
              className="hero"
              style={
                {
                  "--photo":
                    "url(" +
                    (process.env.NEXT_PUBLIC_BASE_PATH || "") +
                    "/office.jpg)",
                } as React.CSSProperties
              }
            >
              <div>
                <span>{t(ar.welcome_to, english.welcome_to)}</span>
                <h2>{t(ar.interview_coach, english.interview_coach)}</h2>
                <p>
                  {t(
                    ar.practice_realistic_interviews_review_your_ans,
                    english.practice_realistic_interviews_review_your_ans,
                  )}
                </p>
                <button className="accent" onClick={() => nav(1)}>
                  <Play fill="currentColor" />
                  {t(ar.start_practicing, english.start_practicing)}
                </button>
              </div>
            </section>
            {metrics}
            <h2>{t(ar.quick_access, english.quick_access)}</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
              {[1, 2, 3, 4].map((k, j) => {
                const Icon = icons[k];
                return (
                  <button key={k} className="card quick" onClick={() => nav(k)}>
                    <Icon />
                    <div>
                      {
                        [
                          t(ar.mock_interview, english.mock_interview),
                          p(pages[2]),
                          t(ar.my_progress, english.my_progress),
                          p(pages[4]),
                        ][j]
                      }
                      <small>
                        {
                          [
                            t(ar.custom_practice, english.custom_practice),
                            t(ar.question_count, english.question_count),
                            t(ar.session_reports, english.session_reports),
                            t(ar.tips_examples, english.tips_examples),
                          ][j]
                        }
                      </small>
                    </div>
                    <ArrowUpLeft />
                  </button>
                );
              })}
            </div>
            {sessions}
          </>
        )}
        {page === 1 && (
          <section className="card stack narrow">
            <h2>
              <Video />
              {t(ar.set_up_an_interview, english.set_up_an_interview)}
            </h2>
            <Picker
              label={t(ar.track, english.track)}
              value={track}
              set={setTrack}
              options={opts(tracks)}
            />
            <Picker
              label={t(ar.difficulty, english.difficulty)}
              value={level}
              set={setLevel}
              options={filters(levels)}
            />
            <Picker
              label={t(ar.questions, english.questions)}
              value={count}
              set={setCount}
              options={[
                [5, "5"],
                [10, "10"],
              ]}
            />
            <Picker
              label={t(ar.time_per_question, english.time_per_question)}
              value={timer}
              set={setTimer}
              options={timerOptions}
            />
            <p role="status">
              {t(ar.questions_in_session, english.questions_in_session)} ·{" "}
              {Math.min(count, available)}{" "}
              {available < count &&
                t(
                  ar.available_for_these_filters,
                  english.available_for_these_filters,
                )}
            </p>
            <button
              className="accent"
              disabled={!available}
              onClick={() => start(select(track, level, count))}
            >
              <Play />
              {t(ar.begin_interview, english.begin_interview)}
            </button>
            <small>{p(privacy)}</small>
          </section>
        )}
        {page === 2 && (
          <>
            <section className="card stack">
              <label>
                <Search />
                {t(ar.search_questions, english.search_questions)}
                <input
                  type="search"
                  value={term}
                  onChange={(e) => search(e.target.value)}
                />
              </label>
              <div className="grid md:grid-cols-3 gap-3">
                <Picker
                  label={t(ar.category, english.category)}
                  value={cat}
                  set={category}
                  options={filters(categories)}
                />
                <Picker
                  label={t(ar.track_alt, english.track_alt)}
                  value={bt}
                  set={filter}
                  options={filters(tracks)}
                />
                <Picker
                  label={t(ar.difficulty, english.difficulty)}
                  value={bl}
                  set={difficulty}
                  options={filters(levels)}
                />
              </div>
              <div className="row">
                <button
                  className={fav ? "accent" : "soft"}
                  aria-pressed={fav}
                  onClick={() => only(!fav)}
                >
                  <Star />
                  {t(ar.favorites, english.favorites)}
                </button>
                <span role="status">
                  {found.length || t(ar.no_matches, english.no_matches)}
                </span>
                <button
                  onClick={() => {
                    search("");
                    category(-1);
                    filter(-1);
                    difficulty(-1);
                    only(false);
                  }}
                >
                  {t(ar.clear_filters, english.clear_filters)}
                </button>
              </div>
            </section>
            <div className="card">
              {found.map((v) => {
                const marked = d.favorites.includes(v.id);
                return (
                  <div className="entry flex items-start" key={v.id}>
                    <details className="grow">
                      <summary>
                        <small>
                          {p(tracks[v.track])} · {p(levels[v.level])}
                        </small>
                        {p(v.q)} <ChevronDown />
                      </summary>
                      <p>
                        {t(ar.sample_outline, english.sample_outline)} ·{" "}
                        {p(v.hint)}
                      </p>
                      {v.track === 1 && <p>STAR · {p(star)}</p>}
                      <button
                        className="soft"
                        onClick={() => {
                          start([v], d.timer);
                        }}
                      >
                        {t(ar.practice_question, english.practice_question)}
                      </button>
                    </details>
                    <button
                      aria-label={t(ar.favorite, english.favorite) + " " + v.id}
                      aria-pressed={marked}
                      onClick={() =>
                        store({
                          favorites: marked
                            ? d.favorites.filter((id) => id !== v.id)
                            : [...d.favorites, v.id],
                        })
                      }
                    >
                      <Star fill={marked ? "#fbbf24" : "none"} />
                    </button>
                  </div>
                );
              })}
            </div>
          </>
        )}
        {page === 3 && (
          <>
            {metrics}
            {scores.length > 1 && (
              <section className="card">
                <h2>
                  {t(
                    ar.recent_ratings_oldest_first,
                    english.recent_ratings_oldest_first,
                  )}
                </h2>
                <div className="trend">
                  {scores
                    .slice(0, 7)
                    .reverse()
                    .map((s, k) => (
                      <div key={k}>
                        {s}%<div style={{ height: 2 + s }} />
                      </div>
                    ))}
                </div>
              </section>
            )}
            {sessions}
          </>
        )}
        {page === 4 && (
          <div className="grid md:grid-cols-2 gap-4">
            {learn.map(([title, ...copy], j) => (
              <section key={j} className="card stack">
                <h2>
                  <GraduationCap />
                  {p(title)}
                </h2>
                {copy.map((v, k) => (
                  <p key={k}>{p(v)}</p>
                ))}
              </section>
            ))}
            <section className="card stack">
              <h2>
                <Check />
                {t(ar.preparation_checklist, english.preparation_checklist)}
              </h2>
              {checklist.map((v, k) => (
                <label key={k}>
                  <input type="checkbox" /> {p(v)}
                </label>
              ))}
            </section>
          </div>
        )}
        {page === 5 && (
          <div className="card stack narrow">
            <div className="row">
              {t(ar.language, english.language)}
              {lang}
            </div>
            <div className="row">
              {t(ar.theme, english.theme)}
              {theme}
            </div>
            <Picker
              label={t(ar.default_timer, english.default_timer)}
              value={d.timer}
              options={timerOptions}
              set={(n) => {
                setTimer(n);
                store({ timer: n });
              }}
            />
            <h2>
              <ShieldCheck />
              {t(ar.privacy, english.privacy)}
            </h2>
            <p>{p(privacy)}</p>
            <button
              className="danger"
              onClick={() => {
                if (
                  confirm(
                    t(
                      ar.erase_history_favorites_and_settings,
                      english.erase_history_favorites_and_settings,
                    ),
                  )
                ) {
                  store(initial);
                  setTimer(initial.timer);
                  try {
                    localStorage.removeItem(key);
                    warn("");
                  } catch {
                    warn("storage");
                  }
                }
              }}
            >
              <Trash2 />
              {t(ar.reset_local_data, english.reset_local_data)}
            </button>
          </div>
        )}
        {page === 6 && (
          <section className="card stack practice">
            <div className="row">
              <b>
                {p(tracks[q.track])} ·{" "}
                <bdi>
                  {i + 1} / {qs.length}
                </bdi>
              </b>
              <button
                className="soft"
                onClick={() => move(() => pause(!paused))}
              >
                {paused ? <Play /> : <Pause />}
                {paused
                  ? t(ar.resume, english.resume)
                  : t(ar.pause, english.pause)}
              </button>
              {timer > 0 && (
                <b dir="ltr">
                  <Clock3 /> {String(Math.floor(seconds / 60)).padStart(2, "0")}
                  :{String(seconds % 60).padStart(2, "0")}
                </b>
              )}
            </div>
            <progress
              value={i + 1}
              max={qs.length}
              aria-label={t(ar.progress, english.progress)}
            />
            {paused ? (
              <h2>{t(ar.session_paused, english.session_paused)}</h2>
            ) : (
              <>
                <div className="prompt">
                  <span>
                    {p(categories[q.category])} · {p(levels[q.level])}
                  </span>
                  <h2 aria-live="polite">{p(q.q)}</h2>
                </div>
                <div role="status">
                  {timer > 0 &&
                    !seconds &&
                    t(
                      ar.time_is_up_you_can_keep_writing,
                      english.time_is_up_you_can_keep_writing,
                    )}
                </div>
                <label>
                  {t(ar.your_answer, english.your_answer)}
                  <textarea
                    dir="auto"
                    rows={5}
                    value={a.text}
                    placeholder={t(
                      ar.type_your_answer_here,
                      english.type_your_answer_here,
                    )}
                    onChange={(e) =>
                      edit(i, {
                        text: e.target.value,
                        ratings: [-1, -1, -1, -1],
                      })
                    }
                  />
                </label>
                <Recorder
                  ref={recorder}
                  hasClip={!!a.audio}
                  key={q.id}
                  en={en}
                  save={(u) => audio(i, u)}
                />
                {a.audio && (
                  <div className="center">
                    <audio controls src={a.audio} />
                    <button
                      aria-label={t(ar.delete_audio, english.delete_audio)}
                      onClick={() => audio(i, "")}
                    >
                      <Trash2 />
                    </button>
                  </div>
                )}
                <div className="row">
                  <button
                    disabled={!i}
                    className="soft"
                    onClick={() => move(() => index(i - 1))}
                  >
                    {t(ar.previous, english.previous)}
                  </button>
                  <button
                    onClick={() => {
                      if (moving.current) return;
                      if (recorder.current?.active()) {
                        if (!confirm(t(ar.discard_clip, english.discard_clip)))
                          return;
                      } else if (
                        answered(a) &&
                        !confirm(
                          t(
                            ar.discard_answer_and_skip,
                            english.discard_answer_and_skip,
                          ),
                        )
                      )
                        return;
                      audio(i, "");
                      edit(i, { text: "" });
                      if (i + 1 === qs.length) go(7);
                      else index(i + 1);
                    }}
                  >
                    {t(ar.skip, english.skip)}
                  </button>
                  <button
                    className="accent"
                    onClick={() =>
                      move(() => (i + 1 === qs.length ? go(7) : index(i + 1)))
                    }
                  >
                    {i + 1 === qs.length
                      ? t(ar.review, english.review)
                      : t(ar.next, english.next)}
                  </button>
                </div>
              </>
            )}
            <div className="row">
              <button onClick={() => nav(0)} className="danger">
                {t(ar.cancel_session, english.cancel_session)}
              </button>
              <button onClick={() => move(() => go(7))}>
                {t(ar.end_review, english.end_review)}
              </button>
            </div>
          </section>
        )}
        {page >= 7 && (
          <>
            <section className="card stack">
              <h2>
                <Target />
                {t(
                  ar.practice_self_assessment,
                  english.practice_self_assessment,
                )}
              </h2>
              <p>
                {t(
                  ar.for_learning_only_no_ai_or_hiring_prediction_,
                  english.for_learning_only_no_ai_or_hiring_prediction_,
                )}
              </p>
              {coverage({ totals, ids: qs.map((v) => v.id), skipped, date: 0 })}
              {page === 7 ? (
                <p>
                  {t(
                    ar.rate_each_criterion_from_0_absent_to_4_comple,
                    english.rate_each_criterion_from_0_absent_to_4_comple,
                  )}
                </p>
              ) : (
                <>
                  <div className="result">
                    <strong
                      style={{
                        background:
                          "conic-gradient(#14b8a6 " +
                          (score(totals) || 0) +
                          "%,#dce6ed 0)",
                      }}
                    >
                      <span>{pct(score(totals))}</span>
                    </strong>
                    <div>
                      {rubric.map((v, k) => (
                        <div key={k}>
                          {p(v)} · {rated.length ? criteria[k] + "%" : "—"}
                          <progress value={criteria[k]} max={100} />
                        </div>
                      ))}
                    </div>
                  </div>
                  <h3>{t(ar.next_steps, english.next_steps)}</h3>
                  {rated.length ? (
                    advice.map(
                      (v, k) =>
                        criteria[k] === Math.min(...criteria) && (
                          <p key={k}>{p(v)}</p>
                        ),
                    )
                  ) : (
                    <p>
                      {t(
                        ar.rate_an_answer_next_session_to_receive_sugges,
                        english.rate_an_answer_next_session_to_receive_sugges,
                      )}
                    </p>
                  )}
                </>
              )}
            </section>
            {answers.map((v, j) => (
              <section key={j} className="card stack">
                <h3>
                  {j + 1}. {p(qs[j].q)}
                </h3>
                {answered(v) ? (
                  <>
                    {v.text && <blockquote dir="auto">{v.text}</blockquote>}
                    {v.audio && <audio controls src={v.audio} />}
                    <p>
                      {t(
                        ar.compare_with_this_outline,
                        english.compare_with_this_outline,
                      )}{" "}
                      · {p(qs[j].hint)}
                    </p>
                    {qs[j].track === 1 && <p>STAR · {p(star)}</p>}
                    {rubric.map((name, k) => (
                      <div key={k} className="row">
                        <div className="flex-1 min-w-44">
                          <b>{p(name)}</b>
                          {page === 7 && <small>{p(advice[k])}</small>}
                        </div>
                        {page === 7 ? (
                          <div
                            className="flex gap-1"
                            role="group"
                            aria-label={p(name)}
                          >
                            {[0, 1, 2, 3, 4].map((n) => (
                              <button
                                key={n}
                                className={
                                  v.ratings[k] === n ? "accent" : "soft"
                                }
                                aria-pressed={v.ratings[k] === n}
                                onClick={() =>
                                  edit(j, {
                                    ratings: v.ratings.map((x, l) =>
                                      l === k ? n : x,
                                    ),
                                  })
                                }
                              >
                                {n}
                              </button>
                            ))}
                          </div>
                        ) : (
                          <bdi>
                            {v.ratings[k] < 0 ? "—" : v.ratings[k] + "/4"}
                          </bdi>
                        )}
                      </div>
                    ))}
                    <b>{pct(score([total(v)]))}</b>
                  </>
                ) : (
                  <p>{t(ar.skipped, english.skipped)}</p>
                )}
                {page === 7 && (
                  <button
                    className="soft"
                    onClick={() => {
                      index(j);
                      pause(false);
                      go(6);
                    }}
                  >
                    {t(ar.return_to_question, english.return_to_question)}
                  </button>
                )}
              </section>
            ))}
            <div className="row actions">
              {page === 7 && (
                <button className="danger" onClick={() => nav(0)}>
                  {t(ar.cancel_session, english.cancel_session)}
                </button>
              )}
              {page === 7 ? (
                <button className="accent" onClick={() => finish()}>
                  {t(ar.save_see_results, english.save_see_results)}
                </button>
              ) : (
                <>
                  <button className="accent" onClick={() => window.print()}>
                    <Printer />
                    {t(ar.print_or_save_pdf, english.print_or_save_pdf)}
                  </button>
                  <button onClick={() => nav(1)}>
                    {t(ar.new_practice, english.new_practice)}
                  </button>
                </>
              )}
            </div>
          </>
        )}
      </main>
      <nav inert={menu} className="bottom">
        {[0, 1, 2, 3].map((k) => {
          const Icon = icons[k];
          return (
            <button
              key={k}
              aria-current={(page >= 6 ? 1 : page) === k ? "page" : undefined}
              onClick={() => nav(k)}
            >
              <Icon />{" "}
              {
                [
                  t(ar.home, english.home),
                  t(ar.practice, english.practice),
                  t(ar.bank, english.bank),
                  t(ar.history, english.history),
                ][k]
              }
            </button>
          );
        })}
      </nav>
    </div>
  );
}
