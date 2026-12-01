import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import botanicalPreview from "@/assets/botanical-wedding-preview.webp.asset.json";
import saraAhmedPreview from "@/assets/sara-ahmed-wedding-preview.webp.asset.json";
import arhamAyatPreview from "@/assets/arham-ayat-preview.webp.asset.json";
import mynoheliaPreview from "@/assets/mynohelia-anniversary-preview.webp.asset.json";
import littleDreamPreview from "@/assets/littledream.jpg.asset.json";
import countdownPreview from "@/assets/countdown-2.jpg.asset.json";
import interactiveBirthdayPreview from "@/assets/birthday-iqra.jpg.asset.json";
import { Reveal, SplitText } from "./motion-kit";

const CATEGORIES = [
  "All",
  "Wedding Invitations",
  "Birthday Websites",
  "Romantic Surprises",
  "Anniversary Websites",
  "Friendship Websites",
] as const;

type Category = (typeof CATEGORIES)[number];
type ProjectCategory = Exclude<Category, "All">;

type DigitalProject = {
  title: string;
  category: ProjectCategory;
  description: string;
  image: string;
  alt: string;
  href?: string;
  tone: "cyan" | "electric" | "magenta" | "gold" | "jade";
};

const DIGITAL_PROJECTS: DigitalProject[] = [
  {
    title: "Botanical Wedding Storybook",
    category: "Wedding Invitations",
    description: "A botanical invitation with the couple’s story, event details and RSVP.",
    image: botanicalPreview.url,
    alt: "Botanical wedding invitation with a couple at the coast",
    href: "https://botanical-wedding-storybook.lovable.app/",
    tone: "jade",
  },
  {
    title: "Sara & Ahmed",
    category: "Wedding Invitations",
    description: "A cinematic wedding invitation with story chapters, schedule and RSVP.",
    image: saraAhmedPreview.url,
    alt: "Sarah and Ahmed wedding invitation opening screen",
    href: "https://weddinginvitationsaraahmed.lovable.app/",
    tone: "gold",
  },
  {
    title: "Arham & Ayat",
    category: "Romantic Surprises",
    description: "A romantic keepsake pairing a live relationship countdown with a shared story.",
    image: arhamAyatPreview.url,
    alt: "Arham and Ayat romantic story website with a relationship countdown",
    href: "https://arham-and-ayat-heartfelt.lovable.app/",
    tone: "magenta",
  },
  {
    title: "Mynohelia",
    category: "Anniversary Websites",
    description: "A Spanish-language anniversary tribute with a relationship countdown and memories.",
    image: mynoheliaPreview.url,
    alt: "Mynohelia anniversary website with a night-sky scene",
    href: "https://mynohelia.lovable.app/",
    tone: "electric",
  },
  {
    title: "Little Dream",
    category: "Birthday Websites",
    description: "A soft-pink birthday surprise with a tap-to-open gift and personal messages.",
    image: littleDreamPreview.url,
    alt: "Little Dream birthday website preview",
    href: "https://littledream-website.lovable.app/",
    tone: "magenta",
  },
  {
    title: "Birthday Countdown",
    category: "Birthday Websites",
    description: "A personalized countdown that ends with an animated birthday celebration.",
    image: countdownPreview.url,
    alt: "Birthday Countdown website preview",
    href: "https://happybirthdayiqra.lovable.app/",
    tone: "gold",
  },
  {
    title: "Interactive Birthday Website",
    category: "Friendship Websites",
    description: "A birthday storybook for a close friend, told through scroll-driven chapters.",
    image: interactiveBirthdayPreview.url,
    alt: "Interactive birthday storybook website preview",
    tone: "cyan",
  },
];

export function DigitalExperiences() {
  const [activeCategory, setActiveCategory] = useState<Category>("All");
  const visibleProjects = DIGITAL_PROJECTS.filter(
    (project) => activeCategory === "All" || project.category === activeCategory,
  );

  return (
    <section id="digital-experiences" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-3xl">
            <Reveal>
              <p className="mono-label">04 — Digital experiences</p>
            </Reveal>
            <SplitText
              as="h2"
              text="Specially designed for special occasions."
              className="display mt-5 text-[clamp(2.2rem,5vw,4.5rem)]"
            />
            <Reveal delay={0.1}>
              <p className="mt-5 max-w-2xl leading-relaxed text-muted-foreground">
                Personal websites made for weddings, birthdays, anniversaries and the people behind every story.
              </p>
            </Reveal>
          </div>

          <div className="flex max-w-full flex-wrap gap-2" role="group" aria-label="Filter digital experiences">
            {CATEGORIES.map((category) => (
              <Button
                key={category}
                type="button"
                size="sm"
                variant={activeCategory === category ? "secondary" : "outline"}
                aria-pressed={activeCategory === category}
                onClick={() => setActiveCategory(category)}
                className="h-9 shrink-0 rounded-full px-3 text-xs"
              >
                {category}
              </Button>
            ))}
          </div>
        </div>

        <div className="mt-12 grid gap-5 md:grid-cols-2 xl:grid-cols-3" aria-live="polite">
          {visibleProjects.map((project, index) => (
            <Reveal key={project.title} delay={Math.min(index, 4) * 0.05} className="h-full">
              <article className="glass h-full overflow-hidden rounded-2xl">
                <div className="relative aspect-[16/10] overflow-hidden border-b" style={{ borderColor: "var(--hairline)" }}>
                  <img
                    src={project.image}
                    alt={project.alt}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover transition-transform duration-700 hover:scale-[1.03]"
                  />
                </div>
                <div className="flex h-full flex-col p-5 sm:p-6">
                  <p className="mono-label" style={{ color: `var(--tone-${project.tone})` }}>
                    {project.category}
                  </p>
                  <h3 className="display mt-3 text-2xl">{project.title}</h3>
                  <p className="mt-2 min-h-12 text-sm leading-relaxed text-muted-foreground">{project.description}</p>
                  {project.href ? (
                    <Button asChild size="sm" className="mt-5 w-fit rounded-full">
                      <a href={project.href} target="_blank" rel="noreferrer noopener">
                        View Live Website <ArrowUpRight aria-hidden="true" />
                      </a>
                    </Button>
                  ) : null}
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}