import { useCallback, useEffect, useMemo, useRef, useState, type CSSProperties } from "react";
import { createPortal } from "react-dom";
import {
  BarChart3,
  BookOpenCheck,
  ChevronLeft,
  ChevronRight,
  FlaskConical,
  GraduationCap,
  Map,
  ShieldCheck,
  Sparkles,
  X,
} from "lucide-react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { useAuth } from "@/contexts/AuthContext";
import { cn } from "@/lib/utils";

interface TourStep {
  title: string;
  description: string;
  detail: string;
  target: string;
  icon: typeof Sparkles;
}

interface SpotlightRect {
  top: number;
  left: number;
  width: number;
  height: number;
  right: number;
  bottom: number;
}

const baseSteps: TourStep[] = [
  {
    title: "Bem-vindo ao Mock Fabric",
    description:
      "Este é o seu ambiente de preparação para as certificações DP-600 e DP-700 do Microsoft Fabric.",
    detail: "A identidade Mock Fabric leva você de volta ao início sempre que precisar.",
    target: '[data-tour="brand"]',
    icon: Sparkles,
  },
  {
    title: "Planos guiados DP-600 e DP-700",
    description:
      "Escolha a certificação, siga uma jornada de 15 ou 30 dias e acompanhe sua prontidão por domínio.",
    detail:
      "Cada etapa conecta conteúdo oficial, vídeo e prática já filtrada pelo assunto estudado.",
    target: '[data-tour="nav-study-plan"]',
    icon: Map,
  },
  {
    title: "Painel de desempenho",
    description:
      "Acompanhe simulados realizados, média de acertos, melhor nota e evolução por domínio da prova.",
    detail: "Os indicadores são atualizados automaticamente conforme você responde às questões.",
    target: '[data-tour="dashboard"]',
    icon: BarChart3,
  },
  {
    title: "Modo Treinamento",
    description:
      "Escolha uma categoria, pratique no seu ritmo e consulte a explicação após responder.",
    detail: "Ideal para reforçar assuntos específicos antes de fazer um simulado completo.",
    target: '[data-tour="nav-training"]',
    icon: BookOpenCheck,
  },
  {
    title: "Modo Exame",
    description:
      "Faça uma simulação com questões, controle de tempo e relatório ao final da prova.",
    detail: "Os resultados do exame alimentam os indicadores exibidos no seu painel.",
    target: '[data-tour="nav-exam"]',
    icon: GraduationCap,
  },
  {
    title: "Laboratório",
    description:
      "Encontre documentação oficial, treinamentos, avaliações práticas e vídeos de apoio.",
    detail: "Use estes recursos para aprofundar os conteúdos cobrados na certificação.",
    target: '[data-tour="nav-lab"]',
    icon: FlaskConical,
  },
];

const adminStep: TourStep = {
  title: "Portal Administrativo",
  description: "Cadastre perguntas, alternativas, resposta correta e explicação em um único lugar.",
  detail: "As questões publicadas ficam disponíveis diretamente nos modos Treino e Prova.",
  target: '[data-tour="nav-admin"]',
  icon: ShieldCheck,
};

const SPOTLIGHT_PADDING = 8;
const TOOLTIP_GAP = 16;
const TOOLTIP_MAX_WIDTH = 410;
const TOOLTIP_ESTIMATED_HEIGHT = 330;

function clamp(value: number, minimum: number, maximum: number) {
  return Math.min(Math.max(value, minimum), maximum);
}

export function FirstLoginTour() {
  const { accessLoading, isAdmin, onboardingCompleted, completeOnboarding } = useAuth();
  const [stepIndex, setStepIndex] = useState(0);
  const [saving, setSaving] = useState(false);
  const [mounted, setMounted] = useState(false);
  const [targetRect, setTargetRect] = useState<SpotlightRect | null>(null);
  const [viewport, setViewport] = useState({ width: 0, height: 0 });
  const cardRef = useRef<HTMLDivElement>(null);
  const steps = useMemo(() => (isAdmin ? [...baseSteps, adminStep] : baseSteps), [isAdmin]);
  const open = !accessLoading && !onboardingCompleted;
  const step = steps[stepIndex] ?? steps[0];
  const Icon = step.icon;
  const isLastStep = stepIndex === steps.length - 1;

  useEffect(() => setMounted(true), []);

  useEffect(() => {
    if (!open || !mounted) return;

    const target = [...document.querySelectorAll<HTMLElement>(step.target)].find((element) => {
      const rect = element.getBoundingClientRect();
      return (
        rect.width > 0 && rect.height > 0 && window.getComputedStyle(element).display !== "none"
      );
    });
    if (!target) {
      setTargetRect(null);
      return;
    }

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const isNavigationTarget = step.target.includes("nav-") || step.target.includes("brand");
    target.scrollIntoView({
      behavior: reduceMotion ? "auto" : "smooth",
      block: isNavigationTarget ? "nearest" : "center",
      inline: "center",
    });

    const updatePosition = () => {
      const rect = target.getBoundingClientRect();
      const viewportWidth = window.innerWidth;
      const viewportHeight = window.innerHeight;
      const top = clamp(rect.top - SPOTLIGHT_PADDING, 6, viewportHeight - 18);
      const left = clamp(rect.left - SPOTLIGHT_PADDING, 6, viewportWidth - 18);
      const right = clamp(rect.right + SPOTLIGHT_PADDING, 18, viewportWidth - 6);
      const bottom = clamp(rect.bottom + SPOTLIGHT_PADDING, 18, viewportHeight - 6);

      setViewport({ width: viewportWidth, height: viewportHeight });
      setTargetRect({
        top,
        left,
        right,
        bottom,
        width: Math.max(12, right - left),
        height: Math.max(12, bottom - top),
      });
    };

    updatePosition();
    const animationFrame = window.requestAnimationFrame(updatePosition);
    const settleTimer = window.setTimeout(updatePosition, reduceMotion ? 0 : 420);
    const resizeObserver = new ResizeObserver(updatePosition);
    resizeObserver.observe(target);
    window.addEventListener("resize", updatePosition);
    window.addEventListener("scroll", updatePosition, true);
    window.visualViewport?.addEventListener("resize", updatePosition);

    return () => {
      window.cancelAnimationFrame(animationFrame);
      window.clearTimeout(settleTimer);
      resizeObserver.disconnect();
      window.removeEventListener("resize", updatePosition);
      window.removeEventListener("scroll", updatePosition, true);
      window.visualViewport?.removeEventListener("resize", updatePosition);
    };
  }, [mounted, open, step.target]);

  useEffect(() => {
    if (!open) return;
    cardRef.current?.focus();
  }, [open, stepIndex]);

  const finish = useCallback(async () => {
    setSaving(true);
    try {
      await completeOnboarding();
    } catch {
      toast.error("Não foi possível concluir o tour. Tente novamente.");
    } finally {
      setSaving(false);
    }
  }, [completeOnboarding]);

  useEffect(() => {
    if (!open) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") void finish();
      if (event.key === "ArrowRight" && stepIndex < steps.length - 1) {
        setStepIndex((index) => index + 1);
      }
      if (event.key === "ArrowLeft" && stepIndex > 0) {
        setStepIndex((index) => index - 1);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [finish, open, stepIndex, steps.length]);

  if (!mounted || !open) return null;

  const cardWidth = Math.min(TOOLTIP_MAX_WIDTH, Math.max(296, viewport.width - 24));
  const isMobile = viewport.width < 640;
  const cardStyle: CSSProperties = isMobile
    ? { bottom: 12, left: 12, width: cardWidth }
    : targetRect
      ? {
          left: clamp(
            targetRect.left + targetRect.width / 2 - cardWidth / 2,
            12,
            viewport.width - cardWidth - 12,
          ),
          top:
            viewport.height - targetRect.bottom >= TOOLTIP_ESTIMATED_HEIGHT + TOOLTIP_GAP
              ? targetRect.bottom + TOOLTIP_GAP
              : Math.max(12, targetRect.top - TOOLTIP_ESTIMATED_HEIGHT - TOOLTIP_GAP),
          width: cardWidth,
        }
      : {
          left: Math.max(12, (viewport.width - cardWidth) / 2),
          top: Math.max(12, (viewport.height - TOOLTIP_ESTIMATED_HEIGHT) / 2),
          width: cardWidth,
        };

  return createPortal(
    <div className="fixed inset-0 z-[60]">
      <div className="absolute inset-0" aria-hidden="true" />

      {targetRect ? (
        <div
          className="pointer-events-none fixed rounded-[20px] border-2 border-primary shadow-[0_0_0_9999px_rgba(17,16,29,0.72),0_0_0_7px_rgba(255,196,61,0.2)] transition-[top,left,width,height] duration-300"
          style={{
            top: targetRect.top,
            left: targetRect.left,
            width: targetRect.width,
            height: targetRect.height,
          }}
          aria-hidden="true"
        />
      ) : (
        <div className="pointer-events-none fixed inset-0 bg-[rgba(17,16,29,0.72)]" />
      )}

      <div
        ref={cardRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="tour-title"
        aria-describedby="tour-description"
        aria-live="polite"
        tabIndex={-1}
        className="premium-surface fixed max-h-[calc(100dvh-1.5rem)] overflow-y-auto rounded-[20px] bg-card p-5 shadow-[0_28px_80px_rgba(21,20,36,0.22)] outline-none sm:p-6"
        style={cardStyle}
      >
        <div className="mb-5 flex items-start justify-between gap-4">
          <div className="flex min-w-0 items-center gap-3">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-secondary text-primary ring-1 ring-primary/20">
              <Icon className="h-5 w-5" />
            </div>
            <div>
              <p className="eyebrow text-muted-foreground">Tour guiado</p>
              <p className="mt-0.5 text-xs font-semibold text-primary">
                Passo {stepIndex + 1} de {steps.length}
              </p>
            </div>
          </div>
          <button
            type="button"
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/35"
            onClick={() => void finish()}
            disabled={saving}
            aria-label="Pular tour"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <h2
          id="tour-title"
          className="text-xl font-bold tracking-[-0.03em] text-foreground sm:text-2xl"
        >
          {step.title}
        </h2>
        <p id="tour-description" className="mt-2 text-sm leading-relaxed text-muted-foreground">
          {step.description}
        </p>
        <div className="mt-4 rounded-xl border border-border/75 bg-secondary/45 px-4 py-3 text-sm leading-relaxed text-foreground">
          {step.detail}
        </div>

        <div className="mt-5 flex gap-1.5" aria-label={`Passo ${stepIndex + 1} de ${steps.length}`}>
          {steps.map((item, index) => (
            <span
              key={item.title}
              className={cn(
                "h-1.5 flex-1 rounded-full transition-colors",
                index <= stepIndex ? "bg-[var(--action-primary)]" : "bg-muted",
              )}
            />
          ))}
        </div>

        <div className="mt-5 flex items-center justify-between gap-3">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setStepIndex((index) => Math.max(0, index - 1))}
            disabled={stepIndex === 0 || saving}
            aria-label="Voltar ao passo anterior"
          >
            <ChevronLeft className="h-4 w-4" />
            <span className="hidden min-[380px]:inline">Voltar</span>
          </Button>

          {isLastStep ? (
            <Button onClick={() => void finish()} disabled={saving}>
              {saving ? "Concluindo..." : "Começar a explorar"}
            </Button>
          ) : (
            <Button onClick={() => setStepIndex((index) => index + 1)}>
              Próximo
              <ChevronRight className="h-4 w-4" />
            </Button>
          )}
        </div>
      </div>
    </div>,
    document.body,
  );
}
