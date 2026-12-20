import Link from "next/link"
import { ArrowUpRight } from "lucide-react"
import { AnimatedSection } from "./animated-section"

const projects = [
  {
    title: "Carry the One",
    description:
      "Anthony Chen and I tested whether neural networks learn addition more easily when they write the ones digit first. In my 24-run LSTM study, that change raised held-out exact-match accuracy from 72.2% to 85.6% with 25,000 training examples.",
    link: "/projects/carry-the-one",
    tags: ["PyTorch", "LSTMs", "Transformers"],
  },
  {
    title: "Retrieval Optimization in Scientific RAG Systems",
    description:
      "I tested three retrieval strategies across 508 scientific papers from CLEF 2026. Limiting repeated passages from the same paper increased the average number of distinct sources per question by 44.4% across six custom questions. Scores on a separate 12-question retrieval benchmark held steady.",
    link: "/projects/clef-rag",
    tags: ["Python", "LangChain", "ChromaDB", "Ollama", "Information Retrieval"],
  },
  {
    title: "MCC Predict / MIQA",
    description:
      "MCC Predict suggests Merchant Category Codes for businesses. I built pipelines that combine noisy transaction descriptions with merchant metadata and LLM-assisted research to turn inconsistent records into structured inputs for classification.",
    link: "https://lakelandscientific.com/",
    tags: ["Machine Learning", "LLMs", "Data Pipelines", "APIs"],
  },
  {
    title: "Q-Learning Trading Agent",
    description:
      "Tabular reinforcement learning trading agent that learns long, short, and neutral policies from discretized technical indicators and position state. Includes transaction costs, market impact modeling, reward shaping, backtesting, and comparisons against rule-based and buy-and-hold benchmarks.",
    link: "https://github.com/SlinkyGit/Q-Learning-Trading-Agent",
    tags: ["Reinforcement Learning", "Q-Learning", "Python", "Trading"],
  },
  {
    title: "TCN Time-Series Classifier",
    description:
      "PyTorch-based Temporal Convolutional Network for short-horizon market direction prediction using rolling financial time-series windows. Explores technical indicators, binary directional labels, class imbalance, model collapse, normalization effects, and out-of-sample signal quality.",
    link: "https://github.com/SlinkyGit/TCN-Time-Series-Classifier",
    tags: ["PyTorch", "Time Series", "Deep Learning", "Finance"],
  },
  {
  title: "Personalized Medication Risk Analyzer",
  description:
    "Healthcare data pipeline and ML-driven drug risk modeling system built on large drug/adverse-event datasets. Integrated LLM-powered modules to generate clinical summaries and OTC recommendations from patient profiles, while resolving schema mismatches, joins, and data quality issues across large-scale healthcare records.",
  link: "#",
  tags: ["Healthcare ML", "LLMs", "Data Engineering", "Python"],
  }
]

export function ProjectsSection() {
  return (
    <section className="py-12">
      <AnimatedSection>
        <h2 className="text-sm font-medium text-muted-foreground uppercase tracking-wider mb-8">
          Projects
        </h2>
      </AnimatedSection>
      
      <div className="space-y-8">
        {projects.map((project, index) => (
          <AnimatedSection key={project.title} delay={index * 100}>
            <Link
              href={project.link}
              target={project.link.startsWith("/") ? undefined : "_blank"}
              className="group block"
            >
              <div className="flex items-start justify-between gap-4">
                <div className="space-y-2">
                  <h3 className="text-lg font-medium group-hover:text-accent transition-colors flex items-center gap-1">
                    {project.title}
                    <ArrowUpRight className="h-4 w-4 opacity-0 -translate-y-0.5 translate-x-0.5 group-hover:opacity-100 transition-all" />
                  </h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    {project.description}
                  </p>
                  <div className="flex flex-wrap gap-2 pt-1">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="text-xs text-muted-foreground bg-secondary px-2 py-1 rounded"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </Link>
          </AnimatedSection>
        ))}
      </div>
    </section>
  )
}
