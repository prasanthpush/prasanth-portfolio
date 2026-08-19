import { GraduationCap } from "lucide-react";
import { StaggerGroup, StaggerItem } from "@/components/ui/reveal";
import { education } from "@/data/experience";

export function Education() {
  return (
    <StaggerGroup className="grid gap-4 md:grid-cols-3">
      {education.map((item) => (
        <StaggerItem key={item.degree}>
          <div className="h-full rounded-2xl border border-line bg-surface p-6 transition-colors duration-300 hover:border-line-strong">
            <div className="flex items-center justify-between">
              <GraduationCap className="size-5 text-accent-text" />
              <span className="rounded-full border border-line bg-surface-2 px-2.5 py-1 font-mono text-[0.68rem] text-muted">
                {item.score}
              </span>
            </div>
            <h3 className="mt-4 text-base leading-snug font-semibold tracking-tight">
              {item.degree}
            </h3>
            <p className="mt-1.5 text-sm text-muted">{item.school}</p>
            <p className="mt-3 font-mono text-[0.7rem] tracking-wider text-muted/80">
              {item.period}
            </p>
          </div>
        </StaggerItem>
      ))}
    </StaggerGroup>
  );
}
