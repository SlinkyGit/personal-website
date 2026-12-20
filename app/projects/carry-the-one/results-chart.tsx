type Measurement = { label: string; usual: number; reversed: number }

// Complementary LSTM experiments. Values are percentages, rounded to two decimals.
const accuracy = [
  { label: "1,000", usual: 0, reversed: 0 },
  { label: "3,000", usual: 0.01, reversed: 0.03 },
  { label: "10,000", usual: 0.74, reversed: 30.01 },
  { label: "25,000", usual: 72.16, reversed: 85.64 },
]

const digitError = [
  { label: "0", usual: 1.21, reversed: 0.06 },
  { label: "1", usual: 9.29, reversed: 0 },
  { label: "2", usual: 14.41, reversed: 0.45 },
  { label: "3", usual: 20.41, reversed: 0 },
  { label: "4", usual: 33.33, reversed: 0 },
]

const series = [
  { key: "usual", label: "Usual order", color: "text-accent" },
  { key: "reversed", label: "Ones first", color: "text-teal-300" },
] as const

function ErrorLines({ rows, max }: { rows: Measurement[]; max: number }) {
  // Center each point on the corresponding column label, independent of viewport width.
  const x = (index: number) => (index + 0.5) * 100 / rows.length
  return series.map(({ key, color }) => (
    <div key={key} className={`absolute inset-0 ${color}`}>
      <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="size-full overflow-visible">
        <polyline
          points={rows.map((row, i) => `${x(i)},${100 - row[key] * 100 / max}`).join(" ")}
          fill="none" stroke="currentColor" strokeWidth="2" vectorEffect="non-scaling-stroke"
        />
      </svg>
      {rows.map((row, index) => (
        <span key={row.label}
          style={{ left: `${x(index)}%`, bottom: `${row[key] * 100 / max}%` }}
          className={`absolute -translate-x-1/2 translate-y-1/2 size-2 bg-current ${key === "usual" ? "rounded-full" : "rotate-45"}`}
        />
      ))}
    </div>
  ))
}

export function ResultsChart({ metric }: { metric: "accuracy" | "error" }) {
  const isAccuracy = metric === "accuracy"
  const rows = isAccuracy ? accuracy : digitError
  const max = isAccuracy ? 100 : 40
  const title = isAccuracy ? "Exact-match accuracy" : "Digit error rate"
  const axis = isAccuracy ? "Training examples" : "Carry propagation length in columns"

  return (
    <figure className="rounded-xl border border-border/80 bg-card p-4 sm:p-6">
      <figcaption className="flex flex-wrap items-center justify-between gap-3">
        <span className="font-medium">{title}</span>
        <span className="flex gap-4 text-xs text-muted-foreground">
          {series.map(({ key, label, color }) => (
            <span key={key} className="inline-flex items-center gap-2">
              <span className={`size-2 bg-current ${color} ${isAccuracy ? "rounded-xs" : key === "usual" ? "rounded-full" : "rotate-45"}`} />
              {label}
            </span>
          ))}
        </span>
      </figcaption>

      <div aria-hidden="true" className="ml-10 mt-7 text-xs text-muted-foreground tabular-nums">
        <div className="relative h-40 sm:h-48">
          {[0, 25, 50, 75, 100].map((percent) => (
            <div key={percent} className="absolute w-full border-t border-border/80" style={{ bottom: `${percent}%` }}>
              <span className="absolute right-full mr-2 -translate-y-1/2">{percent * max / 100}%</span>
            </div>
          ))}
          {isAccuracy ? (
            <div className="relative flex h-full">
              {rows.map((row) => (
                <div key={row.label} className="relative flex flex-1 justify-center items-end gap-1">
                  {Math.max(row.usual, row.reversed) < 0.1 && (
                    <span className="absolute bottom-1">{row.usual || row.reversed ? "<0.1%" : "0%"}</span>
                  )}
                  {series.map(({ key, color }) => (
                    <span key={key} style={{ height: `${row[key]}%` }}
                      className={`w-1/4 max-w-7 rounded-t-sm bg-current ${color}`} />
                  ))}
                </div>
              ))}
            </div>
          ) : <ErrorLines rows={rows} max={max} />}
        </div>
        <div className="mt-3 flex text-center">
          {rows.map(({ label }) => <span key={label} className="flex-1">{label}</span>)}
        </div>
        <p className="mt-2 text-center">{axis}</p>
      </div>

      <details className="mt-4 border-t border-border/70 pt-3 text-sm">
        <summary className="cursor-pointer text-muted-foreground hover:text-foreground">View exact values</summary>
        <table className="mt-3 w-full table-fixed text-right tabular-nums">
          <caption className="sr-only">{title} by {axis.toLowerCase()}</caption>
          <thead>
            <tr className="border-b border-border text-xs text-muted-foreground">
              <th scope="col" className="pb-2 text-left font-medium">{isAccuracy ? "Examples" : "Columns"}</th>
              {series.map(({ key, label }) => <th key={key} scope="col" className="pb-2 font-medium">{label}</th>)}
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => (
              <tr key={row.label}>
                <th scope="row" className="pt-2 text-left font-normal">{row.label}</th>
                {series.map(({ key, color }) => <td key={key} className={`pt-2 ${color}`}>{row[key].toFixed(2)}%</td>)}
              </tr>
            ))}
          </tbody>
        </table>
      </details>
    </figure>
  )
}
