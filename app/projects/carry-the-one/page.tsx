import type { Metadata } from "next"
import Link from "next/link"
import { Download } from "lucide-react"
import { CarryDemo } from "./carry-demo"
import { ResultsChart } from "./results-chart"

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

      <article className="mt-9 space-y-10">
        <header className="space-y-2">
          <h1 className="text-3xl font-medium tracking-tight md:text-4xl">Carry the One</h1>
          <p className="text-lg">How Answer Order Shapes Addition in Small Neural Networks</p>
          <p className="text-sm text-muted-foreground">
            Nikhil Solanki and Anthony Chen · Georgia Tech CS 7643 · Fall 2026
          </p>
          <a href="/reports/carry-the-one.pdf" download
            className="mt-2 inline-flex items-center gap-2 text-sm font-medium text-accent underline-offset-4 hover:underline">
            <Download aria-hidden="true" size={16} /> Download the final report
            <span className="text-muted-foreground font-normal">PDF · 8 pages</span>
          </a>
        </header>

        <section className="space-y-4">
          <h2 className="text-xl font-medium">Which digit should come first?</h2>
          <p className="leading-relaxed">
            When you add 58 and 67 by hand, you find the 5 in 125 first. A model
            writing the answer left to right has to predict the 1 first. We trained a
            Transformer and an LSTM to write the answer both ways, as <code>125</code> or{" "}
            <code>521</code>, keeping the input and training budget fixed.
          </p>
          <p className="leading-relaxed">
            Step through the sum below. Then compare <strong className="font-medium">Separate</strong> and{" "}
            <strong className="font-medium">Chained</strong>. Both examples have five carries.
            In one, every column generates its own carry. In the other, the first carry
            travels through four more columns.
          </p>
          <CarryDemo />
        </section>

        <section className="space-y-2">
          <h2 className="text-xl font-medium">My contribution</h2>
          <p className="leading-relaxed">
            I built a two-layer, 10.7-million-parameter LSTM in PyTorch and ran 24 experiments
            on an Apple M4 Max. I wrote the answer tokenizer, kept each operand pair and its
            swapped form in the same data split, and built a diagnostic set of 2,763 problems
            to track how far a carry travels before a model makes a mistake.
          </p>
        </section>

        <section className="space-y-4">
          <h2 className="text-xl font-medium">How often did the LSTM get the entire sum right?</h2>
          <p className="leading-relaxed">
            With 10,000 training examples, writing the ones digit first raised exact-match
            accuracy from 0.74% to 30.01%. With 25,000 examples, it rose from 72.16% to
            85.64%. I averaged held-out results over three paired seeds, using 5,000
            training updates per run.
          </p>
          <ResultsChart metric="accuracy" />
        </section>

        <section className="space-y-4">
          <h2 className="text-xl font-medium">What happens as the carry travels farther?</h2>
          <p className="leading-relaxed">
            I held the number of carries fixed at five and compared pairs of five-digit
            numbers using the models trained on 25,000 examples. Here I counted individual
            digits the models got wrong. Zero means every carry arose independently.
            Four means a single carry propagated through four more columns.
          </p>
          <ResultsChart metric="error" />
          <p className="leading-relaxed">
            In the usual order, digit error climbed from 1.21% to 33.33%. With the ones
            digit first, it stayed below 0.5% at every observed chain length. The order
            that follows the arithmetic made the biggest difference on the longest chains.
          </p>
        </section>
      </article>
    </main>
  )
}
