import { AnimatedSection } from "./animated-section"
import { ResearchCard } from "./research-card"

const interests = [
  ["Algorithmic reasoning and generalization", "When do neural networks learn a rule they can apply to unfamiliar inputs?"],
  ["Language model reliability", "Can a model’s uncertainty help us detect sycophancy when a question contains a misleading premise?"],
  ["Retrieval-augmented generation", "When does drawing on more sources help a model give a better answer?"],
  ["Generative modeling", "How do diffusion models recover structure from noise as they generate images?"],
]

const research = [
  {
    title: "Supervised Learning Model Comparison",
    year: " ",
    description:
    "Compared Decision Trees, K-Nearest Neighbors, Support Vector Machines, and Neural Networks across binary and multiclass classification tasks, analyzing model complexity, learning behavior, timing, and class-level performance.",
  link: "/reports/supervised-learning-model-comparison.pdf",

},
{
  title: "Neural Network Optimization and Regularization",
  year: " ",
    description:
      "Studied how optimization and regularization choices affect neural network training by comparing randomized optimization algorithms, Adam optimizer ablations, convergence behavior, and generalization under controlled experimental budgets.",
    link: "/reports/neural-network-optimization-regularization.pdf",
  },
  {
    title: "Unsupervised Learning and Dimensionality Reduction",
    year: " ",
    description:
      "Applied clustering and dimensionality reduction techniques to uncover dataset structure, evaluate representation quality, and measure how unsupervised transformations affect downstream neural network performance.",
    link: "/reports/unsupervised-learning-clustering-dimensionality-reduction.pdf",
  },
  {
    title: "Reinforcement Learning with Dynamic Programming and Model-Free Control",
    year: " ",
    description:
      "Implemented Value Iteration, Policy Iteration, Q-Learning, and SARSA across stochastic and control-based environments, comparing convergence, policy quality, discretization effects, and learning stability.",
    link: "/reports/reinforcement-learning-dynamic-programming-model-free-control.pdf",
  },
]
export function ResearchSection() {
  return (
    <section className="py-12">
      <AnimatedSection>
        <div className="mb-6">
          <h2 className="text-sm font-medium text-muted-foreground uppercase tracking-wider mb-8">
            Research
          </h2>
          <h3 className="text-lg font-medium mb-4">Research interests</h3>
          <dl className="grid gap-x-8 gap-y-5 sm:grid-cols-2 mb-9">
            {interests.map(([topic, question]) => (
              <div key={topic}>
                <dt className="font-medium text-sm text-accent">{topic}</dt>
                <dd className="text-sm leading-relaxed text-muted-foreground mt-1">{question}</dd>
              </div>
            ))}
          </dl>
          <h3 className="text-lg font-medium">Technical reports</h3>
        </div>
      </AnimatedSection>

      <div className="space-y-6">
        {research.map((item, index) => (
          <AnimatedSection key={item.title} delay={index * 100}>
            <ResearchCard
              title={item.title}
              description={item.description}
              date={item.year}
              link={item.link}
            />
          </AnimatedSection>
        ))}
      </div>
    </section>
  )
}
