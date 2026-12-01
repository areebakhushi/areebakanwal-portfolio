import { CheckCircle2, ClipboardList, Lightbulb, MessageCircle, PackageCheck } from "lucide-react";
import { Reveal, SplitText } from "./motion-kit";

const STEPS = [
  { title: "Idea & Discussion", detail: "Understand the goal, audience and what success looks like.", icon: MessageCircle, tone: "cyan" },
  { title: "Planning & Design", detail: "Shape the scope and the experience before development begins.", icon: ClipboardList, tone: "electric" },
  { title: "Development", detail: "Build the agreed experience with care and clear progress updates.", icon: Lightbulb, tone: "magenta" },
  { title: "Testing & Revisions", detail: "Check the details across devices and refine the result together.", icon: CheckCircle2, tone: "gold" },
  { title: "Final Delivery", detail: "Share the finished work and hand over the agreed deliverables.", icon: PackageCheck, tone: "jade" },
] as const;

export function DevelopmentProcess() {
  return (
    <section id="process" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="max-w-3xl">
          <Reveal>
            <p className="mono-label">07 — Development process</p>
          </Reveal>
          <SplitText
            as="h2"
            text="A clear path from idea to delivery."
            className="display mt-5 text-[clamp(2.2rem,5vw,4.5rem)]"
          />
        </div>

        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {STEPS.map((step, index) => {
            const Icon = step.icon;

            return (
              <Reveal key={step.title} delay={index * 0.06} className="h-full">
                <article className="glass h-full rounded-2xl p-5 sm:p-6">
                  <div className="flex items-center justify-between">
                    <span className="display text-3xl text-muted-foreground">0{index + 1}</span>
                    <Icon className="h-5 w-5" style={{ color: `var(--tone-${step.tone})` }} aria-hidden="true" />
                  </div>
                  <h3 className="mt-8 text-base font-semibold">{step.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{step.detail}</p>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}