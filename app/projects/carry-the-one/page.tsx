import type { Metadata } from "next"
import Link from "next/link"

export const metadata: Metadata = {
  title: "Carry the One | Nikhil Solanki",
  description: "A Georgia Tech deep learning project on how the order of answer digits affects learning addition in LSTMs and Transformers.",
}

export default function CarryTheOnePage() {
  return (
    <main className="mx-auto max-w-2xl px-6 py-12 md:py-16">
      <Link href="/#projects" className="text-sm text-muted-foreground hover:text-accent">
        ← Back to projects
      </Link>

      <article className="mt-9 space-y-8">
        <header className="space-y-2">
          <h1 className="text-3xl font-medium tracking-tight md:text-4xl">Carry the One</h1>
          <p className="text-lg">How Answer Order Shapes Addition in Small Neural Networks</p>
          <p className="text-sm text-muted-foreground">
            Nikhil Solanki and Anthony Chen · Georgia Tech CS 7643 · Fall 2026
          </p>
        </header>

        <p className="leading-relaxed">
          When you add 58 and 67 by hand, the first digit you calculate is the 5 in 125.
          A model writing 125 from left to right has to produce the 1 first. We trained a
          Transformer and an LSTM to write the answer both ways, as <code>125</code> or{" "}
          <code>521</code>, while keeping the input and the training budget fixed.
        </p>

        <section className="space-y-2">
          <h2 className="text-xl font-medium">My contribution</h2>
          <p className="leading-relaxed">
            I built a two-layer, 10.7-million-parameter LSTM in PyTorch and ran 24 experiments
            on an Apple M4 Max. I wrote the answer tokenizer, kept each operand pair and its
            swapped form in the same data split, and built a diagnostic set of 2,763 problems
            to track how far a carry travels before a model makes a mistake.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-xl font-medium">What changed when the ones digit came first?</h2>
          <table className="w-full text-left text-sm tabular-nums">
            <caption className="caption-top pb-3 text-left leading-relaxed text-muted-foreground">
              Held-out sums answered exactly right by my LSTM, averaged across three paired
              seeds. Each run used 5,000 training updates.
            </caption>
            <thead className="border-b border-border">
              <tr>
                <th scope="col" className="py-2 pr-2 font-medium">Training examples</th>
                <th scope="col" className="px-2 py-2 text-right font-medium">Usual order</th>
                <th scope="col" className="py-2 pl-2 text-right font-medium">Ones digit first</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-border/50">
                <th scope="row" className="py-2 pr-2 font-normal">10,000</th>
                <td className="px-2 py-2 text-right">0.74%</td>
                <td className="py-2 pl-2 text-right">30.01%</td>
              </tr>
              <tr className="border-b border-border/50">
                <th scope="row" className="py-2 pr-2 font-normal">25,000</th>
                <td className="px-2 py-2 text-right">72.16%</td>
                <td className="py-2 pl-2 text-right">85.64%</td>
              </tr>
            </tbody>
          </table>
          <p className="leading-relaxed">
            Carry chains exposed a difference that overall accuracy hides. On pairs of
            five-digit numbers with exactly five carries, digit error in the usual order
            rose from 1.21% with no propagation to 33.33% when a carry traveled through
            four columns. With the ones digit first, digit error stayed below 0.5% at every
            observed chain length.
          </p>
        </section>
      </article>
    </main>
  )
}
