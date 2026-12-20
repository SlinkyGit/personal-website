import Link from "next/link"

const updates = [
  {
    month: "2026-12",
    date: "Dec 2026",
    entries: [
      <>Completed <Link href="/projects/carry-the-one">Carry the One</Link> with Anthony Chen. We tested whether writing the ones digit first helps neural networks learn addition.</>,
      "Attended NeurIPS 2026 in Atlanta, my first machine learning research conference.",
      <>Explored source diversity in <Link className="whitespace-nowrap" href="/projects/clef-rag">CLEF-RAG</Link>, a scientific search project with Data Science at Georgia Tech.</>,
    ],
  },
  {
    month: "2026-08",
    date: "Aug 2026",
    entries: ["Joined the ARC interest group at Data Science at Georgia Tech."],
  },
]

export function RecentUpdates() {
  return (
    <section id="updates" aria-labelledby="updates-title" className="pb-12 scroll-mt-20">
      <h2 id="updates-title" className="mb-6 text-sm font-medium text-muted-foreground uppercase tracking-wider">
        Recent updates
      </h2>
      <ol className="text-sm leading-relaxed [&_a]:text-accent [&_a]:underline-offset-4 [&_a:hover]:underline">
        {updates.map(({ month, date, entries }) => (
          <li key={month} className="group grid grid-cols-[auto_1fr] gap-4 sm:gap-6">
            <time dateTime={month} className="w-10 sm:w-18 text-muted-foreground tabular-nums">{date}</time>
            <div className="relative space-y-3 pl-5 pb-5 group-last:pb-0">
              <span aria-hidden="true" className="absolute top-3 -bottom-3 left-0 w-px bg-border group-last:hidden" />
              <span aria-hidden="true" className="absolute top-2 -left-[3px] size-[7px] rounded-full bg-accent ring-4 ring-background" />
              {entries.map((entry, index) => <p key={index} className="text-foreground/85">{entry}</p>)}
            </div>
          </li>
        ))}
      </ol>
    </section>
  )
}
