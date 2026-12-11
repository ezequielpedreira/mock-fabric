import { Globe, ArrowLeft } from "lucide-react";
import { type Language } from "@/data/questions";
import { languageLabels } from "@/data/translations";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Button } from "@/components/ui/button";
import { FabricMark } from "@/components/FabricMark";
import { quizUiCopy } from "@/lib/quiz-localization";

interface HeaderProps {
  language: Language;
  onLanguageChange: (lang: Language) => void;
  title: string;
  onBack?: () => void;
}

export function Header({ language, onLanguageChange, title, onBack }: HeaderProps) {
  const ui = quizUiCopy[language];

  return (
    <header className="relative flex min-h-16 shrink-0 items-center justify-between gap-2 border-b border-border bg-card px-3 sm:px-6">
      <div className="flex min-w-0 flex-1 items-center gap-2 sm:gap-3">
        {onBack && (
          <Button
            variant="outline"
            size="icon"
            onClick={onBack}
            className="shrink-0"
            aria-label={ui.back}
          >
            <ArrowLeft className="h-4 w-4" />
          </Button>
        )}
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-border bg-white shadow-[0_7px_0_rgba(47,38,83,0.06)]">
          <FabricMark className="h-7 w-7 rounded-md bg-white p-0.5" />
        </div>
        <h1 className="font-display truncate text-base text-foreground sm:text-lg">{title}</h1>
      </div>

      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button
            variant="outline"
            size="icon"
            className="shrink-0"
            aria-label={`${ui.language}: ${languageLabels[language]}`}
          >
            <Globe className="h-4 w-4" />
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end">
          {(Object.keys(languageLabels) as Language[]).map((lang) => (
            <DropdownMenuItem
              key={lang}
              onClick={() => onLanguageChange(lang)}
              className={language === lang ? "bg-secondary text-secondary-foreground" : ""}
            >
              {languageLabels[lang]}
            </DropdownMenuItem>
          ))}
        </DropdownMenuContent>
      </DropdownMenu>
    </header>
  );
}
