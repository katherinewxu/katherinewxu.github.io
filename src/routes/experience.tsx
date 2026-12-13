import type { ReactNode } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { SiteNav } from "@/components/SiteNav";

export const Route = createFileRoute("/experience")({
  component: Experience,
  head: () => ({
    meta: [
      { title: "Experience | Katherine Xu" },
      {
        name: "description",
        content:
          "Research, internships, and academic experience of Katherine Xu, Stanford Symbolic Systems and CS student.",
      },
      { property: "og:title", content: "Experience | Katherine Xu" },
      {
        property: "og:description",
        content: "Research, internships, and academic experience of Katherine Xu.",
      },
    ],
  }),
});

type LinkRef = { label: string; url: string };

type Item = {
  role: string;
  team: string;
  org: string;
  orgUrl?: string;
  logoDomain?: string;
  period: string;
  description: ReactNode;
};

const ExtLink = ({ href, children }: { href: string; children: ReactNode }) => (
  <a
    href={href}
    target="_blank"
    rel="noopener noreferrer"
    className="underline underline-offset-2 hover:text-foreground"
  >
    {children}
  </a>
);

const items: Item[] = [
  {
    role: "Student Researcher",
    team: "AI Scientist Agents",
    org: "Stanford AI for Science Lab",
    orgUrl: "https://www.james-zou.com/",
    logoDomain: "stanford.edu",
    period: "June 2026 – Present",
    description:
      "Research interests include evaluation and verification for AI-scientist agents, memory, and reproducible scientific workflows.",
  },
  {
    role: "ML Scientist for Biology Co-op",
    team: "Scientific Agent Memory",
    org: "Lila Sciences",
    orgUrl: "https://www.lila.ai/",
    logoDomain: "lila.ai",
    period: "September - December 2026",
    description:
      "Co-developed Rehearsal, a procedural-memory system that helps scientific coding agents turn verified failures into reusable diagnostic checks. Built and evaluated isolated agent workflows across 5,727 runs, including executable probes, deterministic routing, drift-aware lifecycle controls, and safeguards for lab-specific scientific workflows.",
  },
  {
    role: "Member of Technical Staff Intern",
    team: "Applied AI Research",
    org: "Inflection AI",
    orgUrl: "https://inflection.ai/",
    logoDomain: "inflection.ai",
    period: "June – September 2026",
    description:
      "Worked on post-training and safety evaluation for small language models. Developed reinforcement-learning pipelines and evaluations to study model behavior, robustness, and failure modes.",
  },
  {
    role: "Software Engineer Intern",
    team: "Health Sensing",
    org: "Apple",
    orgUrl: "https://www.apple.com/",
    logoDomain: "apple.com",
    period: "Summer 2025",
    description:
      "Automated a multi-stage 3D scanning pipeline in Python, covering alignment, contact extraction, and visualization, which reduced processing time by an order of magnitude and eliminated manual steps. Standardized SOPs for both data processing and user studies, increasing data yield and ensuring reproducible anthropometric measurements. Developed preliminary contact-quality metrics that enabled early quantitative analysis and informed new feature development for next-generation health sensing technologies.",
  },
  {
    role: "Research Assistant",
    team: "AI-Assisted Care",
    org: "Stanford Artificial Intelligence Laboratory",
    orgUrl: "https://ai.stanford.edu/",
    logoDomain: "stanford.edu",
    period: "2024 – May 2026",
    description: (
      <>
        Collaborated with the{" "}
        <ExtLink href="https://pac.stanford.edu/">Partnership in AI-Assisted Care (PAC)</ExtLink>{" "}
        group under Dr. Narayan Schutz,{" "}
        <ExtLink href="https://profiles.stanford.edu/fei-fei-li">Prof. Fei-Fei Li</ExtLink>, and{" "}
        <ExtLink href="https://profiles.stanford.edu/ehsan-adeli">Prof. Ehsan Adeli</ExtLink> to
        develop multi-view pose estimation and deep learning models for activity recognition and
        clinical applications in older adults.
      </>
    ),
  },
  {
    role: "AI Governance Researcher",
    team: "AI Governance",
    org: "Stanford Existential Risks Initiative",
    orgUrl:
      "https://seri.stanford.edu/resources/courses/courses/courses/courses/courses/2026-seri-summer-fellowship",
    logoDomain: "seri.stanford.edu",
    period: "Summer 2025",
    description:
      "Conducted an independent research project on frontier AI governance focused on monitoring indicators of existential risk, institutional design for cross-lab oversight, and pathways from voluntary norms to enforceable regulation. Developed a structured taxonomy of technical risk indicators and analyzed governance analogues from nuclear, biosecurity, and finance to propose scalable, multi-stakeholder oversight mechanisms for advanced AI systems.",
  },
  {
    role: "Student Fellow",
    team: "Future of Work",
    org: "Hoover Institution",
    orgUrl: "https://www.hoover.org/",
    logoDomain: "hoover.org",
    period: "2024 – 2025",
    description: (
      <>
        Conducted private sector outreach, organized a summit, performed employment data analysis,
        helped design chatbot interventions, and co-authored a report for the Hoover Institution's{" "}
        <ExtLink href="https://www.hoover.org/research-teams/future-work-women-initiative">
          Future of Work for Women Initiative
        </ExtLink>{" "}
        to identify scalable solutions for increasing female labor force participation in India with{" "}
        <ExtLink href="https://www.myna.org/about">Dr. Suhani Jalota</ExtLink>.
      </>
    ),
  },
  {
    role: "Undergraduate Researcher",
    team: "Synthetic Biology",
    org: "Stanford International Genetically Engineered Machine (iGEM)",
    orgUrl: "https://stanford-igem.org/",
    logoDomain: "stanford.edu",
    period: "Summer 2024",
    description: (
      <>
        Built a predictive gene expression model and disease progression simulator for{" "}
        <ExtLink href="https://www.fshsociety.org/about-fshd/what-is-fshd/">FSHD</ExtLink> using
        Poisson-Beta regression, physics-inspired neural networks, and ODE/Markov chain comparisons
        in collaboration with <ExtLink href="https://med.stanford.edu/">Stanford Medicine</ExtLink>.
        Won nominations for Best Therapeutic, Best Education, and Best Human Outreach in the{" "}
        <ExtLink href="https://2024.igem.wiki/stanford/">Paris iGEM 2024 Grand Jamboree</ExtLink>.
      </>
    ),
  },
  {
    role: "Research Assistant",
    team: "Bioinformatics",
    org: "The Ohio State University Bioinformatics & Mathematical Biosciences Lab",
    orgUrl: "https://u.osu.edu/mabbielab/",
    logoDomain: "osu.edu",
    period: "Summer 2023",
    description:
      "Applied computer vision and deep learning techniques to identify tissue modules in biomedical imaging data, enhancing precision in understanding biomedical data with Dr. Jordan Krull.",
  },
  {
    role: "Research Assistant",
    team: "Political Science",
    org: "The Ohio State University Department of Political Science",
    orgUrl: "https://polisci.osu.edu/",
    logoDomain: "osu.edu",
    period: "2023",
    description: (
      <>
        Contributed to political science research by analyzing tweets from political figures and
        groups in the United States and coding them by sentiment for analysis with{" "}
        <ExtLink href="https://polisci.osu.edu/people/ritchie.155">Dr. Melinda Ritchie</ExtLink>.
      </>
    ),
  },
];

function Experience() {
  return (
    <main className="min-h-screen pb-16 md:pb-24">
      <SiteNav />
      <article className="prose-academic mx-auto w-full max-w-3xl px-6 text-foreground">
        <h1>Experience</h1>
        <ul className="list-none border-t border-foreground/20 pl-0">
          {items.map((it, i) => (
            <li key={i} className="border-b border-foreground/20 py-6">
              <div className="grid gap-1 sm:grid-cols-[1fr_auto] sm:gap-8">
                <p className="m-0 font-medium text-foreground">
                  {it.orgUrl ? <ExtLink href={it.orgUrl}>{it.org}</ExtLink> : it.org}
                  <span className="text-foreground/55">, {it.team}</span>
                </p>
                <p className="m-0 text-sm text-foreground/55 sm:text-right">{it.period}</p>
              </div>
              <p className="mt-1 text-sm text-foreground/70">{it.role}</p>
              <p className="mb-0 mt-3 text-[0.96rem] leading-relaxed text-foreground/85">
                {it.description}
              </p>
            </li>
          ))}
        </ul>

        <footer className="mt-16 border-t border-border pt-6 text-sm text-muted-foreground">
          © 2026 Katherine Wang Xu · <a href="mailto:kwx04@stanford.edu">kwx04@stanford.edu</a> ·{" "}
          <a href="https://www.linkedin.com/" target="_blank" rel="noopener noreferrer">
            LinkedIn
          </a>{" "}
          ·{" "}
          <a
            href="https://scholar.google.com/citations?hl=en&user=Sli3mxEAAAAJ&view_op=list_works"
            target="_blank"
            rel="noopener noreferrer"
          >
            Google Scholar
          </a>
        </footer>
      </article>
    </main>
  );
}
