import {
  BriefcaseBusiness,
  Code2,
  Database,
  Gift,
  Heart,
  MonitorSmartphone,
  PanelsTopLeft,
  PlugZap,
  Sparkles,
  UserRound,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Reveal, SplitText } from "./motion-kit";

type Service = {
  title: string;
  description: string;
  tone: "cyan" | "electric" | "magenta" | "gold" | "jade";
  icon: LucideIcon;
};

const SERVICES: Service[] = [
  {
    title: "Flutter Android & iOS Development",
    description: "Cross-platform Flutter apps with polished, practical mobile experiences.",
    tone: "cyan",
    icon: MonitorSmartphone,
  },
  {
    title: "Firebase Backend Development",
    description: "Authentication, cloud data, notifications and connected app workflows.",
    tone: "electric",
    icon: Database,
  },
  {
    title: "REST API Integration",
    description: "Reliable connections between mobile apps, web services and live data.",
    tone: "jade",
    icon: PlugZap,
  },
  {
    title: "UI/UX to Flutter Development",
    description: "Thoughtful designs translated into responsive, production-minded screens.",
    tone: "magenta",
    icon: Code2,
  },
  {
    title: "Admin Panels and Dashboards",
    description: "Clear management views for teams, activity and operational data.",
    tone: "gold",
    icon: PanelsTopLeft,
  },
  {
    title: "Wedding Invitation Websites",
    description: "Personal invitation experiences with stories, schedules and RSVP details.",
    tone: "magenta",
    icon: Heart,
  },
  {
    title: "Birthday Surprise Websites",
    description: "Made-to-order birthday pages with personal messages and interactive reveals.",
    tone: "gold",
    icon: Gift,
  },
  {
    title: "Anniversary and Proposal Websites",
    description: "Romantic digital keepsakes designed around a couple’s story.",
    tone: "electric",
    icon: Sparkles,
  },
  {
    title: "Personalized Digital Gift Websites",
    description: "One-of-a-kind online gifts for the people and moments that matter.",
    tone: "jade",
    icon: UserRound,
  },
  {
    title: "Business Websites",
    description: "Responsive websites that present your services and work with clarity.",
    tone: "cyan",
    icon: BriefcaseBusiness,
  },
];

export function Services() {
  return (
    <section id="services" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid gap-8 lg:grid-cols-[0.85fr_1.15fr] lg:items-end">
          <div>
            <Reveal>
              <p className="mono-label">03 — Services</p>
            </Reveal>
            <SplitText
              as="h2"
              text="From mobile products to personal websites."
              className="display mt-5 text-[clamp(2rem,4.8vw,4rem)]"
            />
          </div>
          <Reveal delay={0.1}>
            <p className="max-w-xl leading-relaxed text-muted-foreground lg:ml-auto">
              Flutter development for teams and thoughtful digital experiences for special occasions — shaped around
              the people they are made for.
            </p>
          </Reveal>
        </div>

        <div className="mt-12 grid gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
          {SERVICES.map((service, index) => {
            const Icon = service.icon;

            return (
              <Reveal key={service.title} delay={Math.min(index, 4) * 0.045} className="h-full">
                <article className="glass flex h-full flex-col rounded-2xl p-5 transition-transform duration-300 hover:-translate-y-1">
                  <Icon className="mb-5 h-5 w-5" style={{ color: `var(--tone-${service.tone})` }} aria-hidden="true" />
                  <h3 className="text-sm font-semibold leading-snug">{service.title}</h3>
                  <p className="mt-2 flex-1 text-xs leading-relaxed text-muted-foreground">{service.description}</p>
                  <Button asChild variant="link" size="sm" className="mt-4 h-auto justify-start p-0 text-foreground">
                    <a href="#contact">
                      Contact Me <span aria-hidden="true">↗</span>
                    </a>
                  </Button>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}