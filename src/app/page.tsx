"use client";
import {
  useMemo,
  useState,
  useRef,
  useEffect,
  type CSSProperties,
} from "react";
import type { PatientInputs } from "@/data/modelData";
import { cohortExamples, labels, scoreInputs } from "@/data/inference";

import {
  ArrowUpRight,
  ArrowRight,
  RotateCcw,
  ChevronDown,
  Info,
  ArrowUp,
} from "lucide-react";
import { Brand, Dial, Evidence } from "@/components/Instrument";
type Field = keyof PatientInputs;
const numericFields: {
  key: keyof PatientInputs;
  min: number;
  max: number;
  step: number;
  unit: string;
}[] = [
  { key: "age", min: 18, max: 100, step: 1, unit: "years" },
  { key: "trestbps", min: 80, max: 220, step: 1, unit: "mm Hg" },
  { key: "chol", min: 80, max: 650, step: 1, unit: "mg/dL" },
  { key: "thalch", min: 60, max: 220, step: 1, unit: "bpm" },
  { key: "oldpeak", min: 0, max: 6.2, step: 0.1, unit: "mm" },
];
const categories: { key: keyof PatientInputs; options: [string, string][] }[] =
  [
    {
      key: "sex",
      options: [
        ["Male", "Male"],
        ["Female", "Female"],
      ],
    },
    {
      key: "cp",
      options: [
        ["typical angina", "Typical angina"],
        ["atypical angina", "Atypical angina"],
        ["non-anginal", "Non-anginal"],
        ["asymptomatic", "Asymptomatic"],
      ],
    },
    {
      key: "fbs",
      options: [
        ["False", "No"],
        ["True", "Yes"],
      ],
    },
    {
      key: "restecg",
      options: [
        ["normal", "Normal"],
        ["st-t abnormality", "ST-T abnormality"],
        ["lv hypertrophy", "LV hypertrophy"],
      ],
    },
    {
      key: "exang",
      options: [
        ["False", "No"],
        ["True", "Yes"],
      ],
    },
    {
      key: "slope",
      options: [
        ["upsloping", "Upsloping"],
        ["flat", "Flat"],
        ["downsloping", "Downsloping"],
      ],
    },
    {
      key: "ca",
      options: [
        ["0.0", "0"],
        ["1.0", "1"],
        ["2.0", "2"],
        ["3.0", "3"],
      ],
    },
    {
      key: "thal",
      options: [
        ["normal", "Normal"],
        ["fixed defect", "Fixed defect"],
        ["reversable defect", "Reversible defect"],
      ],
    },
  ];

const short: Partial<Record<Field, string>> = {
  fbs: "Fasting glucose",
  thalch: "Max. heart rate",
  trestbps: "Resting BP",
  chol: "Cholesterol",
  exang: "Exercise angina",
  thal: "Thallium test",
  ca: "Vessel count",
};
const showValue = (k: Field, x: PatientInputs[Field]) =>
  categories.find((c) => c.key === k)?.options.find((o) => o[0] === x)?.[1] ??
  String(x);
const signed = (n: number, places = 3) =>
  Math.abs(n) < 0.5 * Math.pow(0.1, places)
    ? (0).toFixed(places)
    : (n > 0 ? "+" : "−") + Math.abs(n).toFixed(places);

function NumberBox({
  value,
  onUpdate,
  field,
}: {
  value: number;
  onUpdate: (v: number) => void;
  field: (typeof numericFields)[number];
}) {
  const [draft, setDraft] = useState<string | null>(null);
  const { min, max, key, step } = field;
  function commit() {
    if (
      draft !== null &&
      draft.trim() !== "" &&
      Number.isFinite(Number(draft))
    ) {
      onUpdate(
        Number(
          (
            Math.round(Math.min(max, Math.max(min, Number(draft))) / step) *
            step
          ).toFixed(1),
        ),
      );
    }
    setDraft(null);
  }
  return (
    <input
      id={"in-" + key}
      aria-label={labels[key]}
      type="number"
      value={draft ?? value}
      min={min}
      max={max}
      step={step}
      inputMode={step < 1 ? "decimal" : "numeric"}
      onFocus={(e) => e.target.select()}
      onChange={(e) => {
        setDraft(e.target.value);
        const n = e.target.valueAsNumber;
        if (n >= min && n <= max && !e.target.validity.stepMismatch)
          onUpdate(n);
      }}
      onBlur={commit}
      onKeyDown={(e) => {
        if (e.key === "Enter") e.currentTarget.blur();
        if (e.key === "Escape") setDraft(null);
      }}
    />
  );
}

export default function CardioSense() {
  const [example, setExample] = useState(0);
  const [inputs, setInputs] = useState<PatientInputs>({
    ...cohortExamples[0].inputs,
  });
  const [detail, setDetail] = useState(false);
  const [focus, highlight] = useState<Field | null>(null);
  const [last, setLast] = useState<Field | null>(null);
  const [compare, choose] = useState(0);
  const [stuck, stick] = useState(false);
  const [tab, selectTab] = useState("lab");
  const controls = useRef<HTMLDetailsElement>(null);
  const station = useRef<HTMLDivElement>(null);
  const plate = useRef<HTMLElement>(null);
  const original = cohortExamples[example];
  const result = useMemo(() => scoreInputs(inputs), [inputs]);
  const base = useMemo(() => scoreInputs(original.inputs), [original]);
  const changed = result.terms.filter(
    (t) => inputs[t.key] !== original.inputs[t.key],
  );
  const delta = (result.probability - base.probability) * 100;
  const sorted = [...result.terms].sort(
    (a, b) => Math.abs(b.impact) - Math.abs(a.impact),
  );
  const max = Math.max(1, ...sorted.map((t) => Math.abs(t.impact)));
  const pc = (result.probability * 100).toFixed(1);
  const selected = focus ?? last;
  const info = selected ? result.terms.find((t) => t.key === selected) : null;
  const change = info
    ? info.impact - (base.terms.find((t) => t.key === selected)?.impact ?? 0)
    : 0;
  useEffect(() => {
    const sync = () => {
      const y = plate.current?.getBoundingClientRect().bottom;
      stick(
        y !== undefined &&
          y < 48 &&
          (station.current?.getBoundingClientRect().bottom ?? 0) > 130,
      );
      selectTab(
        (document.getElementById("method")?.getBoundingClientRect().top ??
          Infinity) <
          innerHeight * 0.5
          ? "method"
          : (document.getElementById("compare")?.getBoundingClientRect().top ??
                Infinity) <
              innerHeight * 0.5
            ? "compare"
            : "lab",
      );
    };
    sync();
    window.addEventListener("scroll", sync, { passive: true });
    window.addEventListener("resize", sync);
    return () => {
      window.removeEventListener("scroll", sync);
      window.removeEventListener("resize", sync);
    };
  }, []);
  function load(index: number) {
    setExample(index);
    setInputs({ ...cohortExamples[index].inputs });
    setLast(null);
    highlight(null);
  }
  function update(key: Field, value: string | number) {
    setInputs((p) => ({ ...p, [key]: value }));
    setLast(key);
  }
  function edit(key: Field) {
    setDetail(false);
    setLast(key);
    if (controls.current && categories.some((c) => c.key === key))
      controls.current.open = true;
    requestAnimationFrame(() => {
      const target = document.getElementById("in-" + key);
      target?.focus({ preventScroll: true });
      const rect = target?.getBoundingClientRect();
      if (rect && (rect.top < 90 || rect.bottom > innerHeight - 80))
        target?.scrollIntoView({ block: "center" });
    });
  }
  return (
    <>
      <header>
        <div className="shell">
          <Brand />
          <nav aria-label="Sections">
            {[
              ["lab", "Simulator"],
              ["compare", "Model comparison"],
              ["method", "Method"],
            ].map(([id, name]) => (
              <a
                key={id}
                href={"#" + id}
                aria-current={tab === id ? "location" : undefined}
              >
                {name}
              </a>
            ))}
          </nav>
          <a href="https://matthewlabrador.vercel.app/work/heart-disease-prediction">
            View project <ArrowUpRight size={16} />
          </a>
        </div>
      </header>
      <main className="shell" id="lab">
        <div className="sample">
          <div className="picker" role="group" aria-label="UCI records">
            {cohortExamples.map((ex, i) => (
              <button
                key={i}
                aria-pressed={example === i}
                onClick={() => load(i)}
              >
                Record {i ? "05" : "01"}
              </button>
            ))}
          </div>
          <span>
            {changed.length
              ? "Hypothetical · " +
                changed.length +
                (changed.length === 1 ? " edit" : " edits")
              : "Cleveland · UCI Heart Disease"}
          </span>
          <button id="reset" onClick={() => load(example)}>
            <RotateCcw size={16} />
            Reset
          </button>
        </div>
        <div ref={station} className={"workspace" + (detail ? " showwhy" : "")}>
          <div className="mobnav" role="group" aria-label="Inspect the record">
            <button aria-pressed={!detail} onClick={() => setDetail(false)}>
              Measurements
            </button>
            <button aria-pressed={detail} onClick={() => setDetail(true)}>
              Score breakdown
            </button>
          </div>
          <section className="measure" aria-label="Measurements">
            <h2>Measurements</h2>
            <p className="hint">Change a value to test the model.</p>
            <div className="fields">
              {numericFields.map((f) => {
                const { key, min, max, step, unit } = f;
                const v = Number(inputs[key]);
                return (
                  <div
                    key={key}
                    data-i={key}
                    onMouseEnter={() => highlight(key)}
                    onMouseLeave={() => highlight(null)}
                    className={
                      "row" +
                      (inputs[key] !== original.inputs[key] ? " chg" : "")
                    }
                  >
                    <label htmlFor={"in-" + key}>
                      {key === "thalch"
                        ? "Max. heart rate"
                        : key === "chol"
                          ? "Cholesterol"
                          : labels[key]}
                    </label>
                    <div className="val">
                      <NumberBox
                        value={v}
                        field={f}
                        onUpdate={(n) => update(key, n)}
                      />
                      <small>{unit}</small>
                    </div>
                    <input
                      type="range"
                      aria-label={labels[key] + " slider"}
                      aria-valuetext={v + " " + unit}
                      min={min}
                      max={max}
                      step={step}
                      value={v}
                      style={
                        {
                          "--pos": ((v - min) / (max - min)) * 100 + "%",
                        } as CSSProperties
                      }
                      onChange={(e) => update(key, e.target.valueAsNumber)}
                    />
                  </div>
                );
              })}
            </div>
            <details className="marks" ref={controls}>
              <summary>
                Additional inputs <small>8</small>
                <ChevronDown size={15} />
              </summary>
              {categories.map((f) => (
                <label
                  key={f.key}
                  onMouseEnter={() => highlight(f.key)}
                  onMouseLeave={() => highlight(null)}
                >
                  {labels[f.key]}
                  <select
                    id={"in-" + f.key}
                    value={inputs[f.key]}
                    onChange={(e) => update(f.key, e.target.value)}
                  >
                    {f.options.map(([v, n]) => (
                      <option key={v} value={v}>
                        {n}
                      </option>
                    ))}
                  </select>
                </label>
              ))}
            </details>
          </section>
          <section
            className="center"
            ref={plate}
            aria-label="Logistic regression output"
          >
            <div className="core">
              <Dial prob={result.probability} baseline={base.probability} />
              <div className="metric">
                <h1 aria-live="polite" aria-atomic="true">
                  <span className="eyebrow">Model probability</span>
                  <span id="prob">
                    {pc}
                    <small>%</small>
                  </span>
                </h1>
                <div className="delta">
                  {changed.length ? (
                    <>
                      <b>
                        {signed(delta, 1)}{" "}
                        <abbr title="percentage points">pp</abbr>
                      </b>{" "}
                      vs. {(base.probability * 100).toFixed(1)}% original
                    </>
                  ) : (
                    "Original UCI record " + (example ? "05" : "01")
                  )}
                </div>
                <div className="target">
                  {info ? (
                    <>
                      <b>{info.label}</b>
                      <br />
                      {showValue(info.key, original.inputs[info.key])}
                      {change !== 0
                        ? " → " +
                          showValue(info.key, info.value) +
                          " · " +
                          signed(change) +
                          " change in log-odds"
                        : " · " + signed(info.impact) + " log-odds"}
                    </>
                  ) : (
                    <>
                      UCI heart disease classification
                      <br />
                      Logistic regression
                    </>
                  )}
                </div>
              </div>
              <p className="mobilechange">
                {changed.length ? "Hypothetical inputs" : "UCI Heart Disease"} ·
                Research demo only
              </p>
            </div>
          </section>
          <section className="explain">
            <h2>Score breakdown</h2>
            <p className="hint">
              Select a term to edit its input. Bars show each contribution to
              the model’s log-odds.
            </p>
            <div className="key">
              <span>Lowers score</span>
              <span>Raises score</span>
            </div>
            <div className="terms">
              {sorted.map((t) => (
                <button
                  key={t.key}
                  type="button"
                  title={t.label + " · " + showValue(t.key, t.value)}
                  aria-label={
                    "Edit " +
                    t.label +
                    ", contribution " +
                    t.impact.toFixed(3) +
                    " log-odds"
                  }
                  className={
                    "term" +
                    (t.impact >= 0 ? " pos" : "") +
                    (selected === t.key ? " edited" : "")
                  }
                  onClick={() => edit(t.key)}
                  onMouseEnter={() => highlight(t.key)}
                  onMouseLeave={() => highlight(null)}
                >
                  <span className="keyname">{short[t.key] || t.label}</span>
                  <span className="bar">
                    <i
                      style={{ width: (Math.abs(t.impact) / max) * 49 + "%" }}
                    />
                  </span>
                  <b>{signed(t.impact)}</b>
                </button>
              ))}
            </div>
            <div className="math">
              <span>
                Intercept <b>{result.intercept.toFixed(3)}</b>
              </span>
              <span>
                Total log-odds <b>{result.logit.toFixed(3)}</b>
              </span>
            </div>
          </section>
        </div>
        <div className="bottom">
          <p>
            <Info size={16} />
            For research only. A model score cannot diagnose heart disease.
          </p>
          <a href="#compare">
            Compare the models <ArrowRight size={17} />
          </a>
        </div>
        <Evidence active={compare} select={choose} />
        <footer>
          <a href="https://matthewlabrador.vercel.app/">
            Matthew Labrador <ArrowUpRight size={15} />
          </a>
          <a href="#lab">
            Simulator <ArrowUp size={16} />
          </a>
        </footer>
      </main>
      <div className={"sticky" + (stuck ? " on" : "")}>
        <span>
          {changed.length
            ? "Hypothetical · " + signed(delta, 1) + " pp"
            : "Model probability"}
        </span>
        <strong>{pc}%</strong>
      </div>
    </>
  );
}
