import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteNav } from "@/components/SiteNav";

const profileLinks = [
  { label: "GitHub", href: "https://github.com/katherinewxu" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/katherine-xu-6758421b1/" },
  {
    label: "Google Scholar",
    href: "https://scholar.google.com/citations?hl=en&user=Sli3mxEAAAAJ&view_op=list_works",
  },
];

export const Route = createFileRoute("/")({
  component: Index,
  head: () => ({
    meta: [
      { title: "Katherine Xu" },
      {
        name: "description",
        content:
          "Katherine Xu, Stanford student in Symbolic Systems and Computer Science, researching AI for human benefit.",
      },
      { property: "og:title", content: "Katherine Xu" },
      {
        property: "og:description",
        content:
          "Stanford student in Symbolic Systems (AI) and CS, researching AI for human benefit at Stanford Vision and Learning Lab.",
      },
    ],
  }),
});

function Index() {
  return (
    <main className="home-page min-h-screen pb-16 md:pb-24">
      <SiteNav />

      <article className="home-editorial prose-academic mx-auto w-full px-[24px] pt-12 text-foreground sm:pt-[4.5rem]">
        <p>
          <strong className="home-accent-name">Katherine Wang Xu</strong> is a student at Stanford
          University pursuing a B.S. in Symbolic Systems (
          <a href="https://symsys.stanford.edu/" target="_blank" rel="noopener noreferrer">
            What's SymSys?
          </a>
          ) and concurrently pursuing an M.S. in Computer Science, concentrating in AI in both
          programs. She spent Winter Quarter 2026 abroad at{" "}
          <a href="https://www.magd.ox.ac.uk/" target="_blank" rel="noopener noreferrer">
            Magdalen College, Oxford
          </a>
          , where she studied modern literature and literary criticism.
        </p>

        <p>
          Katherine is interested in building AI systems that model and engineer the physical
          world, especially biology. Through James Zou's{" "}
          <a href="https://www.james-zou.com/" target="_blank" rel="noopener noreferrer">
            Stanford AI for Science Lab
          </a>
          {" "}
          and earlier work with Stanford's{" "}
          <a href="https://pac.stanford.edu/" target="_blank" rel="noopener noreferrer">
            Partnership in AI-Assisted Care
          </a>
          , she studies how AI systems can conduct, verify, and learn from scientific work,
          spanning agent evaluation and memory, genomic foundation models, and clinical computer
          vision. At{" "}
          <a href="https://www.lila.ai/" target="_blank" rel="noopener noreferrer">
            Lila Sciences
          </a>
          , she developed procedural memory systems for scientific agents and evaluations measuring
          their effect on scientific accuracy.
        </p>

        <p>
          Previously, Katherine worked on RL post-training and trust and safety at{" "}
          <a href="https://inflection.ai/" target="_blank" rel="noopener noreferrer">
            Inflection AI
          </a>{" "}
          and built 3D data infrastructure for health-sensing R&amp;D at{" "}
          <a href="https://www.apple.com/" target="_blank" rel="noopener noreferrer">
            Apple
          </a>
          . Her technical work is shaped by a broader interest in language, ethics, and the human
          questions surrounding technology.
        </p>

        <p>
          In her free time, Katherine enjoys exploring the outdoors, sampling the local food scene,
          curating increasingly niche Spotify playlists, and reading. Some of her favorite books
          can be found{" "}
          <Link to="/bookshelf">here</Link>. She can be reached at{" "}
          <a href="mailto:kwx04@stanford.edu">kwx04@stanford.edu</a>.
        </p>

        <nav aria-label="Profile links" className="mt-8 flex flex-wrap items-center gap-x-2">
          {profileLinks.map((profileLink, index) => (
            <span key={profileLink.label}>
              {index > 0 && <span className="mr-2 text-foreground/45">/</span>}
              <a href={profileLink.href} target="_blank" rel="noopener noreferrer">
                {profileLink.label}
              </a>
            </span>
          ))}
        </nav>

        <section className="mt-16" aria-labelledby="updates-heading">
          <h2 id="updates-heading" className="home-accent-heading">
            Updates
          </h2>
          <ul className="mt-5 list-disc space-y-2 pl-5 text-[1rem] leading-[1.5] marker:text-foreground/45">
            <li>
              [09/2026] Katherine's work,{" "}
              <a
                href="https://openreview.net/forum?id=Ra1o0e3uMs"
                target="_blank"
                rel="noopener noreferrer"
              >
                Audit Before Design: Failure Modes of SAE-Guided Steering in Genomic Foundation
                Models
              </a>
              , audits the limits of sparse autoencoder guided steering in genomic foundation
              models.
            </li>
            <li>
              [08/04/2026] Stanford iGEM's work on competitive DUX4 inhibition for FSHD is now
              available as a{" "}
              <a
                href="https://www.biorxiv.org/content/10.64898/2026.08.04.742607v3.abstract"
                target="_blank"
                rel="noopener noreferrer"
              >
                bioRxiv preprint
              </a>
              .
            </li>
            <li>
              [06/22/2026] Katherine joined{" "}
              <a href="https://inflection.ai/" target="_blank" rel="noopener noreferrer">
                Inflection AI
              </a>{" "}
              for the summer, working on post-training and trust and safety.
            </li>
            <li>
              [Winter 2026] Katherine spent the quarter abroad at{" "}
              <a href="https://www.magd.ox.ac.uk/" target="_blank" rel="noopener noreferrer">
                Magdalen College, Oxford
              </a>
              , studying modern literature and literary criticism.
            </li>
            <li>
              [06/23/2025] Katherine joined{" "}
              <a href="https://www.apple.com/" target="_blank" rel="noopener noreferrer">
                Apple
              </a>{" "}
              for the summer on the Health Sensing team, supporting R&amp;D efforts.
            </li>
            <li>
              [2025] Katherine's work on{" "}
              <a
                href="https://ojs.aaai.org/index.php/AAAI/article/view/35342"
                target="_blank"
                rel="noopener noreferrer"
              >
                AI-driven personalized fall prevention for older adults
              </a>{" "}
              appeared at AAAI.
            </li>
            <li>
              [10/26/2024] Stanford iGEM won a Gold Medal at the{" "}
              <a
                href="https://engineering.stanford.edu/news/undergraduates-earn-gold-genetic-engineering-contest"
                target="_blank"
                rel="noopener noreferrer"
              >
                iGEM Grand Jamboree in Paris
              </a>{" "}
              for the team's project, “dux.”
            </li>
          </ul>
        </section>
      </article>
    </main>
  );
}
