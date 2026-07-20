import { Reveal, RevealGroup } from "../reveal";
import { Section, SectionHeading } from "../ui";
import { Icon } from "../icons";
import { skills } from "@/lib/content";

export function Build() {
  return (
    <Section id="build" className="scroll-mt-24 py-16 sm:py-24">
      <SectionHeading
        eyebrow="Your Founder Skillset"
        title={
          <>
            What I <span className="text-gradient">Build</span>
          </>
        }
        intro="Full-stack range — from the routing logic of an AI defense engine to the brand identity it ships under."
      />

      <RevealGroup className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {skills.map((skill) => {
          const IconEl = Icon[skill.icon as keyof typeof Icon];
          return (
            <Reveal as="div" key={skill.title}>
              <div className="group h-full rounded-xl border border-border bg-surface/40 p-5 transition-colors duration-300 hover:border-cyan/40 hover:bg-surface/70">
                <span className="flex h-11 w-11 items-center justify-center rounded-lg border border-border bg-background text-cyan transition-colors group-hover:border-cyan/40">
                  {IconEl ? <IconEl className="h-5 w-5" /> : null}
                </span>
                <h3 className="mt-4 text-sm font-semibold tracking-tight">{skill.title}</h3>
                <p className="mt-1.5 text-xs leading-relaxed text-muted">{skill.blurb}</p>
              </div>
            </Reveal>
          );
        })}
      </RevealGroup>
    </Section>
  );
}
