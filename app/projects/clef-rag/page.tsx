import type { Metadata } from "next"
import Link from "next/link"

export const metadata: Metadata = {
  title: "Retrieval Optimization in Scientific RAG Systems | Nikhil Solanki",
  description: "How a change to passage selection affected the range of sources retrieved from 508 scientific papers at CLEF 2026.",
}

const experiments = [
  { strategy: "Baseline", candidates: 20, sources: "3.00" },
  { strategy: "Deeper search", candidates: 40, sources: "3.33" },
  { strategy: "Soft limit per paper", candidates: 20, sources: "4.33" },
]

export default function ClefRagPage() {
  return (
    <main className="mx-auto max-w-2xl px-6 py-12 md:py-16">
      <Link href="/#projects" className="text-sm text-muted-foreground hover:text-accent">
        ← Back to projects
      </Link>
      <article className="mt-9 space-y-9 leading-relaxed">
        <header className="space-y-3">
          <h1 className="text-3xl font-medium tracking-tight text-balance md:text-4xl">
            Retrieval Optimization in Scientific RAG Systems
          </h1>
          <p className="text-sm text-muted-foreground">CLEF-RAG · Data Science at Georgia Tech · December 2026</p>
        </header>
        <p>
          A search system has room for six passages. If four come from the same paper,
          what evidence might it miss? I tested two ways to give a language model a
          broader set of sources without increasing its context window.
        </p>

        <section className="space-y-3">
          <h2 className="text-xl font-medium">How I selected the evidence</h2>
          <p>
            I worked with a retrieval-augmented generation (RAG) system built on
            21,046 passages from 508 CLEF 2026 papers and a preface. It combined
            keyword search (BM25) with embedding search, then passed six passages to Gemma 3.
          </p>
          <p>
            First, I doubled the number of candidates from each search method.
            Then I restored the original search depth and changed the selection rule.
            Once a paper provided two passages, I set its remaining passages aside
            unless I needed them to fill the six slots. Questions that named a specific
            paper were exempt.
          </p>
        </section>

        <section className="space-y-4">
          <h2 className="text-xl font-medium">How many sources did the model see?</h2>
          <table className="w-full text-left text-sm tabular-nums">
            <caption className="caption-top pb-3 text-left leading-relaxed text-muted-foreground">
              Mean number of distinct papers in the six passages retrieved for each of six custom questions.
            </caption>
            <thead className="border-b border-border text-muted-foreground">
              <tr>
                <th scope="col" className="py-2 font-medium">Strategy</th>
                <th scope="col" className="py-2 px-2 text-right font-medium">Candidates<br />per method</th>
                <th scope="col" className="py-2 text-right font-medium">Distinct<br />papers</th>
              </tr>
            </thead>
            <tbody>
              {experiments.map(({ strategy, candidates, sources }) => (
                <tr key={strategy} className="border-b border-border/50 last:text-accent">
                  <th scope="row" className="py-3 font-normal">{strategy}</th>
                  <td className="px-2 text-right">{candidates}</td>
                  <td className="text-right font-medium">{sources}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <p>
            The soft limit increased average source coverage by <strong className="font-medium text-accent">44.4%</strong>.
            Four questions drew on more papers and two stayed the same. On a separate
            benchmark of 12 annotated questions, all three strategies retrieved every
            labeled relevant page within the top three results.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-xl font-medium">Where a wider search fell short</h2>
          <p>
            I asked how researchers evaluate generated medical images. The new rule
            brought in four papers instead of three, yet the model still described how
            to evaluate image captions. A more detailed answer to the wrong question
            can look convincing.
          </p>
          <p>
            My next test would score each passage for relevance and check whether
            the cited text actually supports the answer.
          </p>
        </section>
      </article>
    </main>
  )
}
