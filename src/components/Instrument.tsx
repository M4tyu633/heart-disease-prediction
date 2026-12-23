import { memo } from "react";
import Heart from "./Heart";
import { benchmarks } from "@/data/inference";
import { ArrowUpRight } from "lucide-react";

export function Brand() {
  return (
    <div className="logo">
      <svg
        width="40"
        height="40"
        viewBox="0 0 40 40"
        fill="none"
        stroke="currentColor"
        strokeLinejoin="round"
        strokeWidth="2.8"
        aria-hidden
      >
        {[0, 1, 2].map((n) => (
          <path
            key={n}
            transform={
              "translate(" +
              n * 4 +
              " " +
              n * 4 +
              ") scale(" +
              (1 - n * 0.2) +
              ")"
            }
            d="M20 36C14 32 3 25 3 13C3 4 15 1 20 10C25 1 37 4 37 13C37 25 26 32 20 36Z"
          />
        ))}
      </svg>
      Cardio<span>Sense</span>
      <i>Research demo</i>
    </div>
  );
}

const HeartPlate = memo(Heart);
const Scale = memo(function Scale() {
  return (
    <>
      {Array.from({ length: 101 }, (_, i) => (
        <path
          key={i}
          d={"M210 26v" + (i % 10 === 0 ? 13 : i % 5 === 0 ? 9 : 5)}
          transform={"rotate(" + (-130 + i * 2.6) + " 210 210)"}
          stroke={i % 10 === 0 ? "#eee3ed" : "#afa7af"}
          strokeWidth={i % 10 === 0 ? 1.65 : 1.1}
          opacity={i % 5 === 0 ? 0.95 : 0.68}
        />
      ))}
    </>
  );
});
export function Dial({ prob, baseline }: { prob: number; baseline: number }) {
  return (
    <div className="dial" aria-hidden="true">
      <svg className="ticks" viewBox="0 0 420 366">
        <defs>
          <linearGradient id="gauge" x1="0" x2="1">
            <stop stopColor="#ffc4a9" />
            <stop offset=".52" stopColor="#ff707c" />
            <stop offset="1" stopColor="#e93a68" />
          </linearGradient>
          <filter id="blur">
            <feGaussianBlur stdDeviation="3" />
          </filter>
        </defs>
        <g fill="none">
          <circle cx="210" cy="210" r="148" stroke="#f4a4ae1f" />
          <circle
            cx="210"
            cy="210"
            r="136"
            stroke="#e7acbf27"
            strokeDasharray="1 4"
          />
          <circle cx="210" cy="210" r="103" stroke="#e7acbf20" />
          <path stroke="#e4a0a021" d="M62 210h296M210 62v296" />
          <g transform="rotate(140 210 210)">
            <circle
              r="163"
              cx="210"
              cy="210"
              pathLength="360"
              stroke="#44323e"
              strokeWidth="6"
              strokeLinecap="round"
              strokeDasharray="260 360"
            />
            <circle
              className="value"
              r="163"
              cx="210"
              cy="210"
              pathLength="360"
              stroke="url(#gauge)"
              strokeWidth="6"
              strokeDasharray="260 360"
              strokeDashoffset={260 * (1 - prob)}
              strokeLinecap="round"
            />
          </g>
          <Scale />
          {prob !== baseline && (
            <path
              transform={"rotate(" + (-130 + 260 * baseline) + " 210 210)"}
              d="M210 37v20"
              stroke="#fff"
              strokeWidth="2.5"
            />
          )}
          <g
            id="dotg"
            style={{ transform: "rotate(" + (-130 + 260 * prob) + "deg)" }}
          >
            <circle
              cx="210"
              cy="47"
              r="12"
              fill="#ff6966aa"
              filter="url(#blur)"
            />
            <circle
              cx="210"
              cy="47"
              r="6.5"
              fill="#fff8ee"
              stroke="#ff7f87"
              strokeWidth="3"
            />
          </g>
        </g>
        <g fill="#c2b5c0" fontSize="14" textAnchor="middle">
          <text x="210" y="15">
            50
          </text>
          <text x="72" y="350">
            0
          </text>
          <text x="344" y="350">
            100
          </text>
        </g>
      </svg>
      <HeartPlate />
    </div>
  );
}

const models = Object.entries(benchmarks);
export function Evidence({
  active,
  select,
}: {
  active: number;
  select: (n: number) => void;
}) {
  const [name, m] = models[active];
  return (
    <>
      <section id="compare" className="mechanics">
        <div className="comparison">
          <h2>Model comparison</h2>
          <p>
            I tested three classifiers on 920 records from four hospitals.
            Choose a row to see the model’s ROC curve on the held-out test set.
          </p>
          <div
            className="scores"
            role="group"
            aria-label="Select a model to inspect"
          >
            <div className="col">
              <span>Model</span>
              <span>Test AUC</span>
              <span>Recall</span>
              <span>5-fold AUC</span>
            </div>
            {models.map(([model, b], i) => (
              <button
                key={model}
                aria-pressed={i === active}
                onClick={() => select(i)}
              >
                <span>{model}</span>
                <span>{b.roc_auc.toFixed(3)}</span>
                <span>{(b.recall * 100).toFixed(1)}%</span>
                <span>
                  {b.cv_auc_mean.toFixed(3)}{" "}
                  <small>± {b.cv_auc_std.toFixed(3)}</small>
                </span>
              </button>
            ))}
          </div>
          <p className="small">
            The simulator above always uses logistic regression. The results
            here compare the original fitted models.
          </p>
        </div>
        <figure className="roc">
          <figcaption>
            <b>{name}</b>
            <span>AUC {m.roc_auc.toFixed(3)}</span>
          </figcaption>
          <svg
            viewBox="0 0 398 252"
            role="img"
            aria-label={name + " ROC curve. Test AUC " + m.roc_auc.toFixed(3)}
          >
            <defs>
              <linearGradient id="wash" x1="0" y1="0" x2="0" y2="1">
                <stop stopColor="#ff9293" stopOpacity=".18" />
                <stop offset="1" stopColor="#ff9293" stopOpacity=".02" />
              </linearGradient>
            </defs>
            {[0, 0.25, 0.5, 0.75, 1].map((t) => (
              <g key={t}>
                <path
                  d={
                    "M50 " +
                    (210 - t * 188) +
                    "H380M" +
                    (50 + t * 330) +
                    " 210V22"
                  }
                  stroke="#ffffff1f"
                />
                <text x="41" y={214 - t * 188} textAnchor="end">
                  {t * 100}%
                </text>
                <text x={50 + t * 330} y="231" textAnchor="middle">
                  {t * 100}%
                </text>
              </g>
            ))}
            <path d="M50 210L380 22" stroke="#ac99a2" strokeDasharray="3 5" />
            <text x="50" y="12">
              True positive rate
            </text>
            <text x="215" y="251" textAnchor="middle">
              False positive rate
            </text>
            <path
              key={name}
              className="curve"
              fill="url(#wash)"
              stroke="var(--rose)"
              strokeWidth="2.3"
              d={m.roc_curve.fpr
                .map(
                  (f, i) =>
                    (i ? "L" : "M") +
                    (50 + f * 330).toFixed(2) +
                    " " +
                    (210 - 188 * m.roc_curve.tpr[i]).toFixed(2),
                )
                .join(" ")}
            />
          </svg>
        </figure>
      </section>
      <section id="method" className="mechanics method">
        <h2>Inside the calculation</h2>
        <div>
          <details open>
            <summary>What does the percentage mean?</summary>
            <p>
              It’s the model’s estimated probability that a record belongs to
              the positive class in the UCI dataset. The target is more than 50%
              narrowing on angiography. This is a research example, not a
              diagnosis or a forecast of a future event.
            </p>
          </details>
          <details>
            <summary>Why can a measurement move the score?</summary>
            <p>
              Each input contributes a signed number to the log-odds. The model
              adds those terms to a fixed intercept, then converts the total to
              a probability. A coefficient describes a pattern in the data. It
              cannot establish cause and effect.
            </p>
          </details>
          <details>
            <summary>How do the examples work?</summary>
            <p>
              Records 1 and 5 are complete examples from Cleveland. An edit
              creates a hypothetical variation in your browser. The white tick
              marks the original score. Choose Reset to restore the selected
              record.
            </p>
            <p>
              The browser uses the saved means and scales for numeric fields,
              one-hot encoding for categories and coefficients rounded to four
              decimals. The bars show additive terms in this calculation.
            </p>
          </details>
          <a href="https://matthewlabrador.vercel.app/work/heart-disease-prediction">
            Read the case study <ArrowUpRight size={16} />
          </a>
        </div>
      </section>
    </>
  );
}
