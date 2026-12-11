import { Badge } from "@/components/ui/badge";
import type { Language } from "@/data/questions";
import { certificationLabels, type CertificationCode } from "@/data/certifications";
import { cn } from "@/lib/utils";

interface CertificationTabsProps {
  language: Language;
  value: CertificationCode;
  onChange: (value: CertificationCode) => void;
  counts: Record<CertificationCode, number>;
  compact?: boolean;
}

const certifications: CertificationCode[] = ["DP-600", "DP-700"];

export function CertificationTabs({
  language,
  value,
  onChange,
  counts,
  compact = false,
}: CertificationTabsProps) {
  return (
    <div
      role="tablist"
      aria-label={
        language === "pt-br"
          ? "Escolha a certificação"
          : language === "es"
            ? "Elige la certificación"
            : language === "fr"
              ? "Choisissez la certification"
              : "Choose the certification"
      }
      className={cn(
        "grid grid-cols-2 gap-2 rounded-2xl border border-border bg-card p-2 shadow-sm",
        !compact && "mx-auto w-full max-w-3xl",
      )}
    >
      {certifications.map((certification) => {
        const meta = certificationLabels[certification];
        const selected = certification === value;

        return (
          <button
            key={certification}
            type="button"
            role="tab"
            aria-selected={selected}
            onClick={() => onChange(certification)}
            className={cn(
              "min-w-0 rounded-xl border px-3 py-3 text-left transition-[background-color,border-color,box-shadow,transform] focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-ring/20 sm:px-4",
              selected
                ? "border-primary/30 bg-secondary text-secondary-foreground shadow-sm"
                : "border-transparent bg-card text-muted-foreground hover:border-primary/15 hover:bg-muted",
            )}
          >
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-base font-black tracking-[-0.02em] sm:text-lg">
                {certification}
              </span>
              <Badge variant={selected ? "default" : "outline"} className="text-[10px]">
                {counts[certification]}
              </Badge>
            </div>
            {!compact && (
              <>
                <p className="mt-1 text-xs font-bold sm:text-sm">{meta.title[language]}</p>
                <p className="mt-1 hidden text-xs leading-relaxed text-muted-foreground sm:block">
                  {meta.description[language]}
                </p>
              </>
            )}
          </button>
        );
      })}
    </div>
  );
}
