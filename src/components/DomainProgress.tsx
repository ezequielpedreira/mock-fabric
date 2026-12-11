import { type Domain } from "@/types/quiz";
import type { Language } from "@/data/questions";
import { Progress } from "@/components/ui/progress";
import { getDomainLabel } from "@/lib/quiz-localization";
import { getDomainProgress } from "@/lib/domain-progress";

interface DomainProgressProps {
  domain: Domain;
  correct: number;
  total: number;
  language: Language;
}

export function DomainProgress({ domain, correct, total, language }: DomainProgressProps) {
  const { hasAnswers, percent } = getDomainProgress(correct, total);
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
          {hasAnswers ? `${correct}/${total} (${percent}%)` : "—"}
        </span>
      </div>
      <Progress value={percent} className="h-2" indicatorClassName={progressColors[domain]} />
    </div>
  );
}
