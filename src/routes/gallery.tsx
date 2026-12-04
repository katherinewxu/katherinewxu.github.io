import { createFileRoute } from "@tanstack/react-router";
import { SiteNav } from "@/components/SiteNav";

export const Route = createFileRoute("/gallery")({
  component: Gallery,
  head: () => ({
    meta: [
      { title: "Gallery | Katherine Xu" },
      {
        name: "description",
        content: "A running collection of art that Katherine Xu loves.",
      },
      { property: "og:title", content: "Gallery | Katherine Xu" },
      {
        property: "og:description",
        content: "A running collection of art that Katherine Xu loves.",
      },
    ],
  }),
});

type Artwork = {
  artist: string;
  title: string;
  year: string;
  image: string;
  museum: string;
  sourceUrl: string;
};

const artworks: Artwork[] = [
  {
    artist: "Joseph Mallord William Turner",
    title: "The Fighting Temeraire",
    year: "1839",
    image: "/art/fighting-temeraire.jpg",
    museum: "National Gallery, London",
    sourceUrl:
      "https://www.nationalgallery.org.uk/paintings/joseph-mallord-william-turner-the-fighting-temeraire",
  },
  {
    artist: "Paul Delaroche",
    title: "The Execution of Lady Jane Grey",
    year: "1833",
    image: "/art/ladyjanegrey.jpg",
    museum: "National Gallery, London",
    sourceUrl: "https://www.nationalgallery.org.uk/paintings/paul-delaroche-the-execution-of-lady-jane-grey",
  },
  {
    artist: "Jeong Seon",
    title: "Painting of a Scholar Gazing at a Waterfall",
    year: "Joseon dynasty",
    image: "/art/scholar-waterfall.jpg",
    museum: "National Museum of Korea",
    sourceUrl:
      "https://www.museum.go.kr/ENG/contents/E0402000000.do?relicId=6022&schM=view&searchId=search",
  },
  {
    artist: "Kim Whanki",
    title: "05-IV-71 #200 (Universe)",
    year: "1971",
    image: "/art/universe-kim-whanki.jpg",
    museum: "Global Sae-A Art Space",
    sourceUrl: "https://www.globalsaeaartspace.com/artworks/101-whanki-kim-05-iv-71-200-universe-1971/",
  },
  {
    artist: "Gustave Caillebotte",
    title: "Paris Street; Rainy Day",
    year: "1877",
    image: "/art/paris-street.jpg",
    museum: "Art Institute of Chicago",
    sourceUrl: "https://www.artic.edu/artworks/20684/paris-street-rainy-day",
  },
  {
    artist: "Jan Asselijn",
    title: "The Threatened Swan",
    year: "c. 1650",
    image: "/art/threatened-swan.jpg",
    museum: "Rijksmuseum",
    sourceUrl:
      "https://www.rijksmuseum.nl/en/collection/object/The-Threatened-Swan--22040f90565e730131983a44a85b989f",
  },
  {
    artist: "Jan van Eyck",
    title: "The Arnolfini Portrait",
    year: "1434",
    image: "/art/arnolfini-portrait.jpg",
    museum: "National Gallery, London",
    sourceUrl: "https://www.nationalgallery.org.uk/paintings/jan-van-eyck-the-arnolfini-portrait",
  },
  {
    artist: "Frederic Edwin Church",
    title: "Twilight in the Wilderness",
    year: "1860",
    image: "/art/twilight-wilderness.jpg",
    museum: "Cleveland Museum of Art",
    sourceUrl: "https://www.clevelandart.org/art/1965.233",
  },
  {
    artist: "Jeong Seon",
    title: "Painting of a Returning Boat",
    year: "Joseon dynasty",
    image: "/art/returning-boat.jpg",
    museum: "National Museum of Korea",
    sourceUrl:
      "https://www.museum.go.kr/ENG/contents/E0402000000.do?relicId=8662&schM=view&searchId=search",
  },
  {
    artist: "Jules Breton",
    title: "The Song of the Lark",
    year: "1884",
    image: "/art/song-of-the-lark.jpg",
    museum: "Art Institute of Chicago",
    sourceUrl: "https://www.artic.edu/artworks/94841/the-song-of-the-lark",
  },
  {
    artist: "Thomas Cole",
    title: "The Voyage of Life: Youth",
    year: "1842",
    image: "/art/voyage-youth.jpg",
    museum: "National Gallery of Art, Washington",
    sourceUrl: "https://www.nga.gov/artworks/52451-voyage-life-youth",
  },
  {
    artist: "Gustave Caillebotte",
    title: "The Floor Scrapers",
    year: "1875",
    image: "/art/floor-scrapers.jpg",
    museum: "Musée d'Orsay",
    sourceUrl: "https://www.musee-orsay.fr/en/artworks/les-raboteurs-de-parquet-105",
  },
  {
    artist: "Hieronymus Bosch",
    title: "The Garden of Earthly Delights",
    year: "c. 1490 to 1500",
    image: "/art/garden-earthly-delights.jpg",
    museum: "Museo Nacional del Prado",
    sourceUrl:
      "https://www.museodelprado.es/en/the-collection/art-work/the-garden-of-earthly-delights/02388242-6d6a-4e9e-a992-e1311eab3609",
  },
  {
    artist: "Lawrence Alma-Tadema",
    title: "Spring",
    year: "1894",
    image: "/art/spring-alma-tadema.jpg",
    museum: "J. Paul Getty Museum",
    sourceUrl: "https://www.getty.edu/art/collection/object/103RC9",
  },
  {
    artist: "Winslow Homer",
    title: "The Gulf Stream",
    year: "1899, reworked by 1906",
    image: "/art/gulf-stream.jpg",
    museum: "The Metropolitan Museum of Art",
    sourceUrl: "https://www.metmuseum.org/art/collection/search/11122",
  },
];

function ArtworkCard({ artwork }: { artwork: Artwork }) {
  return (
    <figure className="mb-11 break-inside-avoid-column">
      <a
        href={artwork.sourceUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`View ${artwork.title} in the ${artwork.museum} collection`}
        className="block overflow-hidden bg-[oklch(0.93_0.015_85)] shadow-[0_12px_32px_-24px_oklch(0.25_0.04_150_/_0.55)]"
      >
        <img
          src={artwork.image}
          alt={`${artwork.title} by ${artwork.artist}`}
          loading="lazy"
          className="block h-auto w-full"
        />
      </a>
      <figcaption className="mt-3.5">
        <p className="font-ui text-[0.68rem] font-medium uppercase tracking-[0.14em] text-[oklch(0.4_0.08_150)]">
          {artwork.artist}
        </p>
        <p className="mt-1 text-[1.02rem] leading-snug text-foreground">
          <em>{artwork.title}</em>, {artwork.year}
        </p>
        <a
          href={artwork.sourceUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="font-ui mt-1.5 inline-block text-[0.76rem] text-[oklch(0.36_0.075_154)] hover:underline"
        >
          {artwork.museum}
        </a>
      </figcaption>
    </figure>
  );
}

function Gallery() {
  return (
    <main className="min-h-screen pb-20 md:pb-28">
      <SiteNav />

      <header className="mx-auto max-w-6xl px-6 pb-12 pt-14 sm:pb-16 sm:pt-20">
        <div className="grid gap-7 border-b border-border pb-10 md:grid-cols-[1fr_1.25fr] md:items-end">
          <h1 className="font-display text-5xl font-normal tracking-[-0.02em] text-foreground sm:text-6xl">
            Gallery
          </h1>
          <div className="max-w-2xl text-foreground">
            <p className="text-[1.35rem] leading-[1.45] sm:text-[1.85rem]">
              A running list of art that I love.
            </p>
            <p className="mt-4 text-base leading-relaxed sm:text-lg">
              Some of my favorite museums are the National Gallery in London and The Metropolitan
              Museum of Art in New York.
            </p>
          </div>
        </div>
      </header>

      <section className="mx-auto max-w-6xl px-6" aria-label="Favorite artworks">
        <div className="columns-1 gap-7 sm:columns-2 lg:columns-3 lg:gap-9">
          {artworks.map((artwork) => (
            <ArtworkCard key={`${artwork.artist}-${artwork.title}`} artwork={artwork} />
          ))}
        </div>
      </section>

      <footer className="mx-auto mt-14 max-w-6xl border-t border-border px-6 pt-6 text-sm text-muted-foreground">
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
    </main>
  );
}
