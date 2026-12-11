import { useState } from "react";
import { Bug, Heart, Lightbulb, Loader2, MessageCircleMore, Star } from "lucide-react";
import { z } from "zod";

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Textarea } from "@/components/ui/textarea";
import { useQuiz } from "@/contexts/QuizContext";
import type { Language } from "@/data/questions";
import { toast } from "@/hooks/use-toast";
import { supabase } from "@/integrations/supabase/client";
import { notifyFeedback } from "@/lib/feedback.functions";
import { cn } from "@/lib/utils";

const categoryValues = ["compliment", "suggestion", "problem", "other"] as const;
type FeedbackCategory = (typeof categoryValues)[number];

const feedbackSchema = z.object({
  category: z.enum(categoryValues),
  rating: z.number().int().min(1).max(5),
  comment: z.string().trim().max(2000).optional(),
});

const l = (pt: string, en: string, es: string, fr: string): Record<Language, string> => ({
  "pt-br": pt,
  "en-us": en,
  es,
  fr,
});

const copy = {
  trigger: l("Enviar feedback", "Send feedback", "Enviar feedback", "Envoyer un avis"),
  title: l(
    "Conte para a gente",
    "Tell us what you think",
    "Cuéntenos qué piensa",
    "Dites-nous ce que vous en pensez",
  ),
  description: l(
    "Escolha uma categoria, avalie sua experiência e compartilhe sua opinião.",
    "Choose a category, rate your experience, and share your thoughts.",
    "Elija una categoría, valore su experiencia y comparta su opinión.",
    "Choisissez une catégorie, évaluez votre expérience et partagez votre avis.",
  ),
  categoryLabel: l(
    "Qual é o tipo de feedback?",
    "What type of feedback is it?",
    "¿Qué tipo de feedback es?",
    "Quel type d’avis souhaitez-vous partager ?",
  ),
  ratingLabel: l(
    "Como foi sua experiência?",
    "How was your experience?",
    "¿Cómo fue su experiencia?",
    "Comment s’est passée votre expérience ?",
  ),
  commentPlaceholder: l(
    "Conte o que você gostou ou o que podemos melhorar (opcional)",
    "Tell us what you liked or what we can improve (optional)",
    "Cuéntenos qué le gustó o qué podemos mejorar (opcional)",
    "Dites-nous ce que vous avez aimé ou ce que nous pouvons améliorer (facultatif)",
  ),
  cancel: l("Cancelar", "Cancel", "Cancelar", "Annuler"),
  send: l("Enviar feedback", "Send feedback", "Enviar feedback", "Envoyer l’avis"),
  validationTitle: l(
    "Complete o feedback",
    "Complete your feedback",
    "Complete el feedback",
    "Complétez votre avis",
  ),
  validationDescription: l(
    "Selecione uma categoria e uma nota de 1 a 5 estrelas.",
    "Choose a category and a rating from 1 to 5 stars.",
    "Seleccione una categoría y una valoración de 1 a 5 estrellas.",
    "Choisissez une catégorie et une note de 1 à 5 étoiles.",
  ),
  successTitle: l(
    "Obrigado pelo feedback!",
    "Thanks for your feedback!",
    "¡Gracias por su feedback!",
    "Merci pour votre avis !",
  ),
  successDescription: l(
    "Sua opinião nos ajuda a melhorar.",
    "Your feedback helps us improve.",
    "Su opinión nos ayuda a mejorar.",
    "Votre avis nous aide à nous améliorer.",
  ),
  errorTitle: l(
    "Não foi possível enviar",
    "Could not send feedback",
    "No se pudo enviar",
    "Impossible d’envoyer l’avis",
  ),
  errorDescription: l(
    "Tente novamente em instantes.",
    "Please try again in a moment.",
    "Inténtelo de nuevo en unos instantes.",
    "Réessayez dans quelques instants.",
  ),
  star: l("estrela", "star", "estrella", "étoile"),
  stars: l("estrelas", "stars", "estrellas", "étoiles"),
};

const categories = [
  {
    value: "compliment" as const,
    icon: Heart,
    label: l("Elogio", "Compliment", "Elogio", "Compliment"),
    description: l(
      "Algo que funcionou muito bem",
      "Something worked really well",
      "Algo funcionó muy bien",
      "Quelque chose a très bien fonctionné",
    ),
  },
  {
    value: "suggestion" as const,
    icon: Lightbulb,
    label: l("Sugestão", "Suggestion", "Sugerencia", "Suggestion"),
    description: l(
      "Uma ideia para melhorar",
      "An idea for improvement",
      "Una idea para mejorar",
      "Une idée d’amélioration",
    ),
  },
  {
    value: "problem" as const,
    icon: Bug,
    label: l("Problema", "Problem", "Problema", "Problème"),
    description: l(
      "Algo não funcionou como esperado",
      "Something did not work as expected",
      "Algo no funcionó como esperaba",
      "Quelque chose n’a pas fonctionné comme prévu",
    ),
  },
  {
    value: "other" as const,
    icon: MessageCircleMore,
    label: l("Outro", "Other", "Otro", "Autre"),
    description: l(
      "Quero compartilhar outra coisa",
      "I want to share something else",
      "Quiero compartir otra cosa",
      "Je souhaite partager autre chose",
    ),
  },
];

export function FeedbackButton() {
  const { language } = useQuiz();
  const [open, setOpen] = useState(false);
  const [category, setCategory] = useState<FeedbackCategory | null>(null);
  const [rating, setRating] = useState(0);
  const [hover, setHover] = useState(0);
  const [comment, setComment] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const reset = () => {
    setCategory(null);
    setRating(0);
    setHover(0);
    setComment("");
  };

  const handleSubmit = async () => {
    const parsed = feedbackSchema.safeParse({ category, rating, comment: comment || undefined });
    if (!parsed.success) {
      toast({
        title: copy.validationTitle[language],
        description: copy.validationDescription[language],
        variant: "destructive",
      });
      return;
    }

    setSubmitting(true);
    try {
      const { data: userData } = await supabase.auth.getUser();
      const page = typeof window !== "undefined" ? window.location.pathname : null;
      const { error } = await supabase.from("feedback").insert({
        user_id: userData.user?.id ?? null,
        category: parsed.data.category,
        rating: parsed.data.rating,
        comment: parsed.data.comment ?? null,
        page,
      });
      if (error) throw error;

      notifyFeedback({
        data: {
          category: parsed.data.category,
          rating: parsed.data.rating,
          comment: parsed.data.comment ?? null,
          page,
        },
      }).catch((error) => console.error("notifyFeedback failed", error));

      toast({
        title: copy.successTitle[language],
        description: copy.successDescription[language],
      });
      reset();
      setOpen(false);
    } catch (error) {
      console.error("feedback submit error", error);
      toast({
        title: copy.errorTitle[language],
        description: copy.errorDescription[language],
        variant: "destructive",
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <Dialog
      open={open}
      onOpenChange={(nextOpen) => {
        setOpen(nextOpen);
        if (!nextOpen) reset();
      }}
    >
      <DialogTrigger asChild>
        <Button
          size="lg"
          aria-label={copy.trigger[language]}
          title={copy.trigger[language]}
          className="group fixed right-4 bottom-24 z-50 h-12 w-12 gap-2 rounded-full border border-primary/20 bg-card p-0 text-primary shadow-[0_10px_30px_rgba(42,33,82,0.18)] hover:bg-secondary hover:text-primary lg:right-6 lg:bottom-6 lg:w-auto lg:px-5"
        >
          <Star className="h-5 w-5 fill-primary/15 transition-transform group-hover:rotate-12 group-hover:scale-110" />
          <span className="hidden lg:inline">Feedback</span>
        </Button>
      </DialogTrigger>
      <DialogContent className="w-[calc(100%-2rem)] rounded-[20px] sm:max-w-lg">
        <DialogHeader>
          <div className="mb-2 flex h-11 w-11 items-center justify-center rounded-2xl bg-secondary text-primary">
            <Star className="h-5 w-5 fill-primary/15" />
          </div>
          <DialogTitle>{copy.title[language]}</DialogTitle>
          <DialogDescription>{copy.description[language]}</DialogDescription>
        </DialogHeader>

        <div className="space-y-6 py-2">
          <fieldset className="space-y-3">
            <legend className="text-sm font-extrabold text-foreground">
              {copy.categoryLabel[language]}
            </legend>
            <div className="grid gap-2 sm:grid-cols-2">
              {categories.map((item) => {
                const Icon = item.icon;
                const active = category === item.value;
                return (
                  <button
                    key={item.value}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setCategory(item.value)}
                    className={cn(
                      "flex min-h-20 items-start gap-3 rounded-2xl border p-3.5 text-left transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/40",
                      active
                        ? "border-primary bg-secondary text-secondary-foreground shadow-sm"
                        : "border-border bg-card hover:border-primary/35 hover:bg-muted",
                    )}
                  >
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-background text-primary">
                      <Icon className="h-4.5 w-4.5" />
                    </span>
                    <span className="min-w-0">
                      <span className="block text-sm font-black">{item.label[language]}</span>
                      <span className="mt-0.5 block text-xs leading-snug text-muted-foreground">
                        {item.description[language]}
                      </span>
                    </span>
                  </button>
                );
              })}
            </div>
          </fieldset>

          <fieldset className="space-y-3">
            <legend className="text-sm font-extrabold text-foreground">
              {copy.ratingLabel[language]}
            </legend>
            <div className="flex items-center justify-center gap-1 rounded-2xl bg-muted/70 p-2">
              {[1, 2, 3, 4, 5].map((value) => {
                const active = (hover || rating) >= value;
                return (
                  <button
                    key={value}
                    type="button"
                    onClick={() => setRating(value)}
                    onMouseEnter={() => setHover(value)}
                    onMouseLeave={() => setHover(0)}
                    className="flex h-11 w-11 items-center justify-center rounded-xl transition-transform hover:scale-110 hover:bg-warning/8 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/40"
                    aria-label={`${value} ${value === 1 ? copy.star[language] : copy.stars[language]}`}
                  >
                    <Star
                      className={cn(
                        "h-8 w-8 transition-colors",
                        active ? "fill-warning text-warning" : "text-muted-foreground/35",
                      )}
                    />
                  </button>
                );
              })}
            </div>
          </fieldset>

          <div className="space-y-1.5">
            <Textarea
              value={comment}
              onChange={(event) => setComment(event.target.value)}
              placeholder={copy.commentPlaceholder[language]}
              rows={4}
              maxLength={2000}
            />
            <p className="text-right text-xs text-muted-foreground">{comment.length}/2000</p>
          </div>
        </div>

        <DialogFooter>
          <Button variant="outline" onClick={() => setOpen(false)} disabled={submitting}>
            {copy.cancel[language]}
          </Button>
          <Button onClick={handleSubmit} disabled={submitting || !category || rating === 0}>
            {submitting ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : null}
            {copy.send[language]}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
