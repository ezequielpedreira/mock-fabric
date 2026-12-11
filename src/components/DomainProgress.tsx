import { type Domain } from "@/types/quiz";
import type { Language } from "@/data/questions";
import { Progress } from "@/components/ui/progress";
import { getDomainLabel } from "@/lib/quiz-localization";

interface DomainProgressProps {
  domain: Domain;
  correct: number;
  total: number;
  language: Language;
}

export function DomainProgress({ domain, correct, total, language }: DomainProgressProps) {
  const percent = total > 0 ? Math.round((correct / total) * 100) : 0;
  const progressColors: Record<Domain, string> = {
    "manter-solucao": "bg-primary",
    "preparar-dados": "bg-success",
    "modelos-semanticos": "bg-info",
  };

  return (
    <div>
      <div className="flex items-center justify-between gap-2 mb-2">
        <span className="min-w-0 truncate text-sm font-bold text-foreground">
          {getDomainLabel(domain, language)}
        </span>
        <span className="text-xs sm:text-sm text-muted-foreground whitespace-nowrap shrink-0 tabular-nums">
          {total > 0 ? `${correct}/${total} (${percent}%)` : "—"}
        </span>
      </div>
      <Progress value={percent} className="h-2" indicatorClassName={progressColors[domain]} />
    </div>
  );
}
