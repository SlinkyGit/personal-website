"use client"

import { useState } from "react"
import { ArrowLeft, ArrowRight, RotateCcw } from "lucide-react"

const examples = [
  { label: "58 + 67", a: 58, b: 67 },
  { label: "Separate", a: 55555, b: 55555 },
  { label: "Chained", a: 55555, b: 44445 },
]
const places = ["Ones", "Tens", "Hundreds", "Thousands", "Ten thousands", "Hundred thousands"]

// Traverse the columns in calculation order, including a possible final carry.
function addColumns(a: number, b: number) {
  const columns = []
  let carry = 0
  while (a || b || carry) {
    const x = a % 10
    const y = b % 10
    const total = x + y + carry
    columns.push({
      left: a ? String(x) : "",
      right: b ? String(y) : "",
      incoming: carry,
      total,
      digit: total % 10,
    })
    carry = Math.floor(total / 10)
    a = Math.floor(a / 10)
    b = Math.floor(b / 10)
  }
  return columns
}

function explain({ left, right, incoming, total, digit }: ReturnType<typeof addColumns>[number]) {
  if (!left && !right) return "Write the final carry as the leading digit."
  if (incoming && total === 10) return "The digits sum to 9. The incoming 1 makes 10, so the carry continues."
  if (incoming && total > 10) return "These digits would produce a carry even without the incoming 1."
  return total >= 10 ? `Write ${digit} and carry 1 to the next column.` : `Write ${digit}. No carry is needed.`
}

export function CarryDemo() {
  const [example, setExample] = useState(examples[0])
  const [step, setStep] = useState(0)
  const columns = addColumns(example.a, example.b)
  const current = columns[step]
  const last = step === columns.length - 1
  const equation = [current.left, current.right, current.incoming || ""].filter(Boolean).join(" + ")
  const answer = columns.map(({ digit }) => digit)
  const orders = [
    { label: "Usual order", digits: [...answer].reverse(), active: answer.length - 1 - step },
    { label: "Ones first", digits: answer, active: step },
  ]
  const buttonClass = "inline-flex min-h-10 gap-2 items-center justify-center rounded-md px-3 text-sm font-medium transition-colors"

  return (
    <div className="rounded-xl border border-border/80 bg-card px-4 py-5 sm:px-6">
      <div role="group" aria-label="Choose a sum" className="grid grid-cols-3 gap-1 rounded-lg bg-background/80 p-1">
        {examples.map((item) => (
          <button
            type="button"
            key={item.label}
            aria-pressed={example === item}
            onClick={() => {
              setExample(item)
              setStep(0)
            }}
            className="min-h-10 rounded-md text-sm font-medium text-muted-foreground hover:text-foreground aria-pressed:bg-secondary aria-pressed:text-foreground transition-colors"
          >
            {item.label}
          </button>
        ))}
      </div>

      <div className="grid items-center gap-5 py-6 sm:grid-cols-2">
        <div aria-hidden="true" className="flex justify-center items-end text-center font-mono text-2xl tabular-nums">
          <div className="w-6 pb-11 text-muted-foreground">+</div>
          {columns.map(({ left, right, incoming, digit }, index) => (
            <div
              key={index}
              style={{ order: columns.length - index }}
              className={`grid w-8 rounded-md sm:w-9 ${index === step ? "bg-accent/15 text-accent" : ""}`}
            >
              <span className="h-6 text-sm leading-6 text-teal-300">
                {incoming && index <= step + 1 ? "1" : ""}
              </span>
              <span className="h-8">{left}</span>
              <span className="h-8">{right}</span>
              <span className="mt-1 h-10 border-t border-muted-foreground/70 pt-1">
                {index <= step ? digit : <span className="text-muted-foreground/50">·</span>}
              </span>
            </div>
          ))}
        </div>
        <div aria-live="polite" aria-atomic="true" className="min-h-28 text-center sm:text-left">
          <span className="sr-only">{example.a} plus {example.b}.</span>
          <p className="text-xs text-muted-foreground">
            Step {step + 1} of {columns.length} · {places[step]}
          </p>
          <p className="my-1.5 font-mono text-xl text-accent">
            {last ? `Sum = ${example.a + example.b}` : `${equation} = ${current.total}`}
          </p>
          <p className="text-sm leading-relaxed">{explain(current)}</p>
        </div>
      </div>

      <div className="flex justify-between gap-2">
        <button type="button" disabled={step === 0} onClick={() => setStep(step - 1)}
          className={`${buttonClass} bg-secondary hover:bg-secondary/70 disabled:opacity-40`}>
          <ArrowLeft size={15} aria-hidden="true" /> Back
        </button>
        <button type="button" onClick={() => setStep(last ? 0 : step + 1)}
          className={`${buttonClass} bg-accent text-accent-foreground hover:bg-accent/90`}>
          {last ? <>Start over <RotateCcw size={15} aria-hidden="true" /></> : <>Next column <ArrowRight size={15} aria-hidden="true" /></>}
        </button>
      </div>

      <dl className="mt-5 grid grid-cols-2 border-t border-border pt-4 text-center text-sm text-muted-foreground">
        {orders.map(({ label, digits, active }) => (
          <div key={label} className="first:border-r first:border-border">
            <dt>{label}</dt>
            <dd className="mt-1 font-mono text-lg tracking-widest text-foreground">
              {digits.map((digit, i) => (
                <span key={i} className={i === active ? "text-accent underline underline-offset-4" : ""}>
                  {digit}
                </span>
              ))}
            </dd>
          </div>
        ))}
      </dl>
    </div>
  )
}
