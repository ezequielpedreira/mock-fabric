import { Link, useLocation } from "@/lib/router-compat";
import { translations, languageLabels } from "@/data/translations";
import type { Language } from "@/data/questions";
import {
  Home,
  PlayCircle,
  GraduationCap,
  FlaskConical,
  Globe,
  LogOut,
  ShieldCheck,
  Map,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { useAuth } from "@/contexts/AuthContext";
import { useNavigate } from "@tanstack/react-router";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Button } from "@/components/ui/button";
import { FabricMark } from "@/components/FabricMark";
import { quizUiCopy } from "@/lib/quiz-localization";
import { ThemeToggle } from "@/components/ThemeToggle";

interface HorizontalNavProps {
  language: Language;
  onScrollToSection?: (section: string) => void;
  onLanguageChange?: (lang: Language) => void;
}

const mobileNavLabels: Record<
  Language,
  { home: string; plan: string; training: string; exam: string; lab: string; admin: string }
> = {
  "pt-br": {
    home: "Início",
    plan: "Plano",
    training: "Treino",
    exam: "Prova",
    lab: "Lab",
    admin: "Admin",
  },
  "en-us": {
    home: "Home",
    plan: "Plan",
    training: "Train",
    exam: "Exam",
    lab: "Lab",
    admin: "Admin",
  },
  es: {
    home: "Inicio",
    plan: "Plan",
    training: "Entreno",
    exam: "Examen",
    lab: "Lab",
    admin: "Admin",
  },
  fr: {
    home: "Accueil",
    plan: "Plan",
    training: "Entraîn.",
    exam: "Examen",
    lab: "Lab",
    admin: "Admin",
  },
};

const studyPlanLabels: Record<Language, string> = {
  "pt-br": "Plano de estudos",
  "en-us": "Study plan",
  es: "Plan de estudio",
  fr: "Plan d’étude",
};

export function HorizontalNav({ language, onLanguageChange }: HorizontalNavProps) {
  const t = translations[language];
  const ui = quizUiCopy[language];
  const mobile = mobileNavLabels[language];
  const location = useLocation();
  const { user, isAdmin, signOut } = useAuth();
  const navigate = useNavigate();

  const handleSignOut = async () => {
    await signOut();
    navigate({ to: "/login" });
  };

  const navItems = [
    { label: t.navHome, mobileLabel: mobile.home, icon: Home, href: "/" },
    {
      label: studyPlanLabels[language],
      mobileLabel: mobile.plan,
      icon: Map,
      href: "/study-plan",
    },
    { label: t.navTraining, mobileLabel: mobile.training, icon: PlayCircle, href: "/training" },
    { label: t.navExam, mobileLabel: mobile.exam, icon: GraduationCap, href: "/exam" },
    { label: t.navLab, mobileLabel: mobile.lab, icon: FlaskConical, href: "/lab" },
    ...(isAdmin
      ? [
          {
            label: mobile.admin,
            mobileLabel: mobile.admin,
            icon: ShieldCheck,
            href: "/admin",
          },
        ]
      : []),
  ];

  const brand = (
    <Link
      to="/"
      data-tour="brand"
      className="group flex min-w-0 items-center gap-3"
      aria-label={`Mock Fabric DP-600 e DP-700 — ${t.navHome}`}
    >
      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-border bg-white shadow-[0_7px_0_rgba(47,38,83,0.06)]">
        <FabricMark className="h-8 w-8" />
      </span>
      <span className="min-w-0 leading-none">
        <span className="font-display block truncate text-base text-foreground">Mock Fabric</span>
        <span className="mt-1.5 block text-[11px] font-black uppercase tracking-[0.13em] text-primary">
          DP-600 · DP-700
        </span>
      </span>
    </Link>
  );

  const controls = (
    <div className="flex shrink-0 items-center gap-1.5">
      {user?.email && (
        <div className="hidden max-w-48 items-center gap-2 rounded-xl border border-border bg-background/70 px-3 py-2 xl:flex">
          <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-secondary text-xs font-black uppercase text-primary">
            {user.email.slice(0, 1)}
          </span>
          <span className="truncate text-xs font-extrabold text-muted-foreground">
            {user.email}
          </span>
        </div>
      )}
      {onLanguageChange && (
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button
              variant="ghost"
              size="icon"
              aria-label={`${ui.language}: ${languageLabels[language]}`}
            >
              <Globe className="h-5 w-5" />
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
      )}
      <ThemeToggle language={language} />
      {user && (
        <Button
          variant="ghost"
          size="icon"
          onClick={handleSignOut}
          className="hover:bg-destructive/10 hover:text-destructive"
          title={t.signOut}
          aria-label={t.signOut}
        >
          <LogOut className="h-5 w-5" />
        </Button>
      )}
    </div>
  );

  return (
    <>
      <header className="sticky top-0 z-40 hidden border-b border-border/80 bg-card/95 shadow-[0_8px_24px_rgba(31,26,55,0.05)] backdrop-blur-xl lg:block">
        <div className="mx-auto flex min-h-[76px] max-w-[1440px] items-center gap-6 px-6 xl:px-8">
          <div className="shrink-0">{brand}</div>

          <nav className="min-w-0 flex-1" aria-label={ui.mainNavigation}>
            <ul className="mx-auto flex w-fit max-w-full items-center gap-1 rounded-2xl border border-border/80 bg-background/75 p-1.5 shadow-[inset_0_1px_0_rgba(255,255,255,0.9)]">
              {navItems.map((item) => {
                const Icon = item.icon;
                const isActive = location.pathname === item.href;
                return (
                  <li key={item.href} className="shrink-0">
                    <Link
                      to={item.href}
                      data-tour={`nav-${item.href.slice(1) || "home"}`}
                      className={cn(
                        "relative flex h-11 items-center gap-2 rounded-xl px-3.5 text-sm font-extrabold transition-all duration-200 xl:px-4",
                        isActive
                          ? "bg-primary text-primary-foreground shadow-[0_6px_16px_rgba(108,76,255,0.22)] after:absolute after:-bottom-1 after:left-1/2 after:h-1 after:w-5 after:-translate-x-1/2 after:rounded-full after:bg-accent"
                          : "text-muted-foreground hover:bg-card hover:text-foreground hover:shadow-sm",
                      )}
                      aria-current={isActive ? "page" : undefined}
                    >
                      <Icon className="h-[18px] w-[18px] shrink-0" strokeWidth={2} />
                      <span className="hidden xl:inline">{item.label}</span>
                      <span className="xl:hidden">{item.mobileLabel}</span>
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>

          {controls}
        </div>
      </header>

      <header className="sticky top-0 z-40 border-b border-border bg-card/95 shadow-[0_6px_20px_rgba(31,26,55,0.05)] backdrop-blur-xl lg:hidden">
        <div className="flex min-h-16 items-center justify-between gap-3 px-4 py-2">
          {brand}
          {controls}
        </div>
      </header>

      <nav
        className="fixed inset-x-3 bottom-3 z-50 rounded-[20px] border border-border bg-card/98 p-1.5 shadow-[0_18px_45px_rgba(29,25,48,0.18)] backdrop-blur-xl lg:hidden"
        aria-label={ui.mobileNavigation}
      >
        <ul className="grid auto-cols-fr grid-flow-col gap-1">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = location.pathname === item.href;
            return (
              <li key={item.href} className="min-w-0">
                <Link
                  to={item.href}
                  data-tour={`nav-${item.href.slice(1) || "home"}`}
                  className={cn(
                    "flex min-h-14 min-w-0 flex-col items-center justify-center gap-1 rounded-xl px-1 text-[10px] font-extrabold transition-colors duration-150",
                    isActive
                      ? "bg-secondary text-secondary-foreground"
                      : "text-muted-foreground hover:bg-muted hover:text-foreground",
                  )}
                  aria-current={isActive ? "page" : undefined}
                  title={item.label}
                >
                  <Icon className="h-5 w-5 shrink-0" strokeWidth={1.9} />
                  <span className="max-w-full truncate">{item.mobileLabel}</span>
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>
    </>
  );
}
