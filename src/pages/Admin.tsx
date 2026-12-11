import { useState, type FormEvent } from "react";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { Navigate } from "@tanstack/react-router";
import { CheckCircle2, Database, Loader2, Plus, ShieldCheck, Trash2 } from "lucide-react";
import { toast } from "sonner";

import { HorizontalNav } from "@/components/landing/HorizontalNav";
import { Badge } from "@/components/ui/badge";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import { Textarea } from "@/components/ui/textarea";
import { useAuth } from "@/contexts/AuthContext";
import { useQuiz } from "@/contexts/QuizContext";
import type { Language } from "@/data/questions";
import { supabase } from "@/integrations/supabase/client";
import type { Json, Tables } from "@/integrations/supabase/types";
import { getCategoryLabel } from "@/lib/quiz-localization";

const categories = [
  "Segurança e Governança",
  "Ciclo de Vida",
  "Obter Dados",
  "Transformar Dados",
  "Consultar e Analisar",
  "Projetar Modelos Semânticos",
  "Otimizar Modelos Semânticos",
];

const optionKeys = ["A", "B", "C", "D"] as const;

type QuestionRow = Tables<"questions">;

const l = (pt: string, en: string, es: string, fr: string): Record<Language, string> => ({
  "pt-br": pt,
  "en-us": en,
  es,
  fr,
});

const copy = {
  adminOnly: l(
    "Acesso exclusivo do administrador",
    "Administrator-only access",
    "Acceso exclusivo del administrador",
    "Accès réservé à l’administrateur",
  ),
  title: l(
    "Banco de perguntas do Treino e da Prova",
    "Training and Exam question bank",
    "Banco de preguntas de Entrenamiento y Examen",
    "Banque de questions Entraînement et Examen",
  ),
  description: l(
    "Cadastre perguntas no idioma selecionado. As alternativas, a resposta correta e a explicação são gravadas no Supabase e publicadas nos modos Treino e Prova.",
    "Create questions in the selected language. Options, the correct answer, and the explanation are saved to Supabase and published in Training and Exam modes.",
    "Cree preguntas en el idioma seleccionado. Las opciones, la respuesta correcta y la explicación se guardan en Supabase y se publican en los modos Entrenamiento y Examen.",
    "Créez des questions dans la langue sélectionnée. Les choix, la bonne réponse et l’explication sont enregistrés dans Supabase et publiés dans les modes Entraînement et Examen.",
  ),
  registered: l("Cadastradas", "Created", "Creadas", "Créées"),
  published: l("Publicadas", "Published", "Publicadas", "Publiées"),
  newQuestion: l("Nova pergunta", "New question", "Nueva pregunta", "Nouvelle question"),
  requiredDescription: l(
    "Os campos obrigatórios são enviados diretamente ao Supabase no idioma selecionado.",
    "Required fields are sent directly to Supabase in the selected language.",
    "Los campos obligatorios se envían directamente a Supabase en el idioma seleccionado.",
    "Les champs obligatoires sont envoyés directement à Supabase dans la langue sélectionnée.",
  ),
  category: l("Categoria", "Category", "Categoría", "Catégorie"),
  scenario: l(
    "Cenário ou contexto",
    "Scenario or context",
    "Escenario o contexto",
    "Scénario ou contexte",
  ),
  scenarioPlaceholder: l(
    "Descreva a situação apresentada ao aluno.",
    "Describe the situation presented to the learner.",
    "Describa la situación presentada al alumno.",
    "Décrivez la situation présentée à l’apprenant.",
  ),
  question: l("Pergunta", "Question", "Pregunta", "Question"),
  questionPlaceholder: l(
    "Qual recurso deve ser utilizado?",
    "Which resource should be used?",
    "¿Qué recurso debe utilizarse?",
    "Quelle ressource doit être utilisée ?",
  ),
  alternatives: l("Alternativas", "Options", "Opciones", "Choix"),
  alternative: l("Alternativa", "Option", "Opción", "Choix"),
  alternativePlaceholder: l(
    "Texto da alternativa",
    "Option text",
    "Texto de la opción",
    "Texte du choix",
  ),
  correctAnswer: l("Resposta correta", "Correct answer", "Respuesta correcta", "Bonne réponse"),
  publishNow: l("Publicar agora", "Publish now", "Publicar ahora", "Publier maintenant"),
  availableModes: l(
    "Disponível no Treino e na Prova",
    "Available in Training and Exam",
    "Disponible en Entrenamiento y Examen",
    "Disponible en Entraînement et Examen",
  ),
  explanation: l(
    "Explicação da resposta",
    "Answer explanation",
    "Explicación de la respuesta",
    "Explication de la réponse",
  ),
  explanationPlaceholder: l(
    "Explique por que a alternativa correta resolve o cenário.",
    "Explain why the correct option solves the scenario.",
    "Explique por qué la opción correcta resuelve el escenario.",
    "Expliquez pourquoi le bon choix résout le scénario.",
  ),
  saving: l(
    "Salvando no Supabase...",
    "Saving to Supabase...",
    "Guardando en Supabase...",
    "Enregistrement dans Supabase...",
  ),
  saveQuestion: l(
    "Salvar pergunta",
    "Save question",
    "Guardar pregunta",
    "Enregistrer la question",
  ),
  savedQuestions: l(
    "Perguntas cadastradas",
    "Created questions",
    "Preguntas creadas",
    "Questions créées",
  ),
  savedDescription: l(
    "Publique, pause ou exclua permanentemente uma pergunta do Supabase.",
    "Publish, pause, or permanently delete a question from Supabase.",
    "Publique, pause o elimine permanentemente una pregunta de Supabase.",
    "Publiez, mettez en pause ou supprimez définitivement une question de Supabase.",
  ),
  loading: l("Carregando...", "Loading...", "Cargando...", "Chargement..."),
  empty: l(
    "Nenhuma pergunta cadastrada ainda.",
    "No questions have been created yet.",
    "Aún no hay preguntas creadas.",
    "Aucune question n’a encore été créée.",
  ),
  correct: l("Resposta correta", "Correct answer", "Respuesta correcta", "Bonne réponse"),
  pausePublication: l(
    "Pausar publicação",
    "Pause publication",
    "Pausar publicación",
    "Mettre la publication en pause",
  ),
  publishQuestion: l(
    "Publicar pergunta",
    "Publish question",
    "Publicar pregunta",
    "Publier la question",
  ),
  deleteQuestion: l(
    "Excluir pergunta",
    "Delete question",
    "Eliminar pregunta",
    "Supprimer la question",
  ),
  deleteTitle: l(
    "Excluir esta pergunta?",
    "Delete this question?",
    "¿Eliminar esta pregunta?",
    "Supprimer cette question ?",
  ),
  deleteDescription: l(
    "A pergunta será removida permanentemente do banco e deixará de aparecer no Treino e na Prova. As respostas históricas dos candidatos permanecerão preservadas.",
    "The question will be permanently removed from the bank and will no longer appear in Training or Exam. Historical candidate answers will be preserved.",
    "La pregunta se eliminará permanentemente del banco y dejará de aparecer en Entrenamiento y Examen. Las respuestas históricas de los candidatos se conservarán.",
    "La question sera définitivement supprimée de la banque et n’apparaîtra plus dans les modes Entraînement et Examen. L’historique des réponses sera conservé.",
  ),
  cancel: l("Cancelar", "Cancel", "Cancelar", "Annuler"),
  deletePermanently: l(
    "Excluir permanentemente",
    "Delete permanently",
    "Eliminar permanentemente",
    "Supprimer définitivement",
  ),
  validationError: l(
    "Preencha a pergunta, as quatro alternativas e a explicação.",
    "Fill in the question, all four options, and the explanation.",
    "Complete la pregunta, las cuatro opciones y la explicación.",
    "Renseignez la question, les quatre choix et l’explication.",
  ),
  saveError: l(
    "Não foi possível salvar",
    "Could not save",
    "No se pudo guardar",
    "Impossible d’enregistrer",
  ),
  saveSuccess: l(
    "Pergunta salva e publicada nos modos Treino e Prova.",
    "Question saved and published in Training and Exam modes.",
    "Pregunta guardada y publicada en los modos Entrenamiento y Examen.",
    "Question enregistrée et publiée dans les modes Entraînement et Examen.",
  ),
  updateError: l(
    "Não foi possível atualizar",
    "Could not update",
    "No se pudo actualizar",
    "Impossible de mettre à jour",
  ),
  deleteError: l(
    "Não foi possível excluir",
    "Could not delete",
    "No se pudo eliminar",
    "Impossible de supprimer",
  ),
  deleteSuccess: l(
    "Pergunta excluída do banco de questões.",
    "Question deleted from the question bank.",
    "Pregunta eliminada del banco de preguntas.",
    "Question supprimée de la banque de questions.",
  ),
};

function localizedText(value: Json, language: Language): string {
  if (typeof value !== "object" || value === null || Array.isArray(value)) return "";
  const source = value as Record<string, Json | undefined>;
  const preferred = source[language];
  if (typeof preferred === "string" && preferred) return preferred;
  const portuguese = source["pt-br"];
  if (typeof portuguese === "string" && portuguese) return portuguese;
  return Object.values(source).find((item): item is string => typeof item === "string") ?? "";
}

export default function Admin() {
  const { user, isAdmin } = useAuth();
  const { language, setLanguage } = useQuiz();
  const queryClient = useQueryClient();
  const [category, setCategory] = useState(categories[0]);
  const [scenario, setScenario] = useState("");
  const [question, setQuestion] = useState("");
  const [options, setOptions] = useState<Record<(typeof optionKeys)[number], string>>({
    A: "",
    B: "",
    C: "",
    D: "",
  });
  const [correctAnswer, setCorrectAnswer] = useState<(typeof optionKeys)[number]>("A");
  const [explanation, setExplanation] = useState("");
  const [isActive, setIsActive] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [deletingId, setDeletingId] = useState<number | null>(null);

  const questionsQuery = useQuery({
    queryKey: ["admin-questions"],
    enabled: isAdmin,
    queryFn: async () => {
      const { data, error } = await supabase
        .from("questions")
        .select("*")
        .order("created_at", { ascending: false });
      if (error) throw error;
      return data;
    },
  });

  if (!isAdmin) return <Navigate to="/" replace />;

  const resetForm = () => {
    setCategory(categories[0]);
    setScenario("");
    setQuestion("");
    setOptions({ A: "", B: "", C: "", D: "" });
    setCorrectAnswer("A");
    setExplanation("");
    setIsActive(true);
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (
      !user ||
      !question.trim() ||
      !explanation.trim() ||
      optionKeys.some((key) => !options[key].trim())
    ) {
      toast.error(copy.validationError[language]);
      return;
    }

    setSubmitting(true);
    const { error } = await supabase.from("questions").insert({
      question_origin: "admin",
      question_type: "single-choice",
      category,
      scenario: { [language]: scenario.trim() },
      question: { [language]: question.trim() },
      options: optionKeys.map((key) => ({ key, text: { [language]: options[key].trim() } })),
      correct_answer: correctAnswer,
      explanation: { [language]: explanation.trim() },
      is_active: isActive,
      created_by: user.id,
    });
    setSubmitting(false);

    if (error) {
      toast.error(`${copy.saveError[language]}: ${error.message}`);
      return;
    }

    resetForm();
    await queryClient.invalidateQueries({ queryKey: ["admin-questions"] });
    await queryClient.invalidateQueries({ queryKey: ["published-questions"] });
    toast.success(copy.saveSuccess[language]);
  };

  const toggleQuestion = async (row: QuestionRow) => {
    const { error } = await supabase
      .from("questions")
      .update({ is_active: !row.is_active })
      .eq("id", row.id);
    if (error) {
      toast.error(`${copy.updateError[language]}: ${error.message}`);
      return;
    }
    await Promise.all([
      queryClient.invalidateQueries({ queryKey: ["admin-questions"] }),
      queryClient.invalidateQueries({ queryKey: ["published-questions"] }),
    ]);
  };

  const deleteQuestion = async (row: QuestionRow) => {
    setDeletingId(row.id);
    const { error } = await supabase.from("questions").delete().eq("id", row.id);
    setDeletingId(null);

    if (error) {
      toast.error(`${copy.deleteError[language]}: ${error.message}`);
      return;
    }

    await Promise.all([
      queryClient.invalidateQueries({ queryKey: ["admin-questions"] }),
      queryClient.invalidateQueries({ queryKey: ["published-questions"] }),
    ]);
    toast.success(copy.deleteSuccess[language]);
  };

  const savedQuestions = questionsQuery.data ?? [];
  const activeCount = savedQuestions.filter((item) => item.is_active).length;

  return (
    <div className="app-shell min-h-screen fabric-ambient pb-20 lg:pb-0">
      <HorizontalNav language={language} onLanguageChange={setLanguage} />

      <main className="container space-y-8 py-8 sm:py-12">
        <section className="premium-panel overflow-hidden rounded-[20px]">
          <div className="grid gap-6 bg-secondary/45 p-6 md:grid-cols-[1fr_auto] md:items-center md:p-9">
            <div className="space-y-3">
              <Badge className="gap-2">
                <ShieldCheck className="h-4 w-4" />
                {copy.adminOnly[language]}
              </Badge>
              <h1 className="text-3xl font-bold tracking-[-0.04em] sm:text-4xl">
                {copy.title[language]}
              </h1>
              <p className="max-w-2xl text-muted-foreground">{copy.description[language]}</p>
            </div>
            <div className="grid grid-cols-2 gap-3 text-center">
              <div className="premium-surface rounded-2xl p-4">
                <div className="text-2xl font-bold">{savedQuestions.length}</div>
                <div className="text-xs text-muted-foreground">{copy.registered[language]}</div>
              </div>
              <div className="premium-surface rounded-2xl p-4">
                <div className="text-2xl font-bold text-emerald-600">{activeCount}</div>
                <div className="text-xs text-muted-foreground">{copy.published[language]}</div>
              </div>
            </div>
          </div>
        </section>

        <div className="grid gap-8 xl:grid-cols-[minmax(0,1.15fr)_minmax(340px,0.85fr)]">
          <Card className="premium-panel rounded-[20px]">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Plus className="h-5 w-5 text-primary" />
                {copy.newQuestion[language]}
              </CardTitle>
              <CardDescription>{copy.requiredDescription[language]}</CardDescription>
            </CardHeader>
            <CardContent>
              <form className="space-y-6" onSubmit={handleSubmit}>
                <div className="space-y-2">
                  <Label htmlFor="category">{copy.category[language]}</Label>
                  <Select value={category} onValueChange={setCategory}>
                    <SelectTrigger id="category">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {categories.map((item) => (
                        <SelectItem key={item} value={item}>
                          {getCategoryLabel(item, language)}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="scenario">{copy.scenario[language]}</Label>
                  <Textarea
                    id="scenario"
                    value={scenario}
                    onChange={(event) => setScenario(event.target.value)}
                    placeholder={copy.scenarioPlaceholder[language]}
                    rows={3}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="question">{copy.question[language]} *</Label>
                  <Textarea
                    id="question"
                    value={question}
                    onChange={(event) => setQuestion(event.target.value)}
                    placeholder={copy.questionPlaceholder[language]}
                    rows={3}
                    required
                  />
                </div>

                <fieldset className="space-y-3">
                  <legend className="text-sm font-medium">{copy.alternatives[language]} *</legend>
                  {optionKeys.map((key) => (
                    <div key={key} className="flex items-center gap-3">
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-muted font-bold">
                        {key}
                      </span>
                      <Input
                        aria-label={`${copy.alternative[language]} ${key}`}
                        value={options[key]}
                        onChange={(event) =>
                          setOptions((current) => ({ ...current, [key]: event.target.value }))
                        }
                        placeholder={`${copy.alternativePlaceholder[language]} ${key}`}
                        required
                      />
                    </div>
                  ))}
                </fieldset>

                <div className="grid gap-5 sm:grid-cols-2">
                  <div className="space-y-2">
                    <Label htmlFor="correct-answer">{copy.correctAnswer[language]}</Label>
                    <Select
                      value={correctAnswer}
                      onValueChange={(value) => setCorrectAnswer(value as typeof correctAnswer)}
                    >
                      <SelectTrigger id="correct-answer">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        {optionKeys.map((key) => (
                          <SelectItem key={key} value={key}>
                            {copy.alternative[language]} {key}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="flex items-center justify-between rounded-2xl border bg-background/55 p-4">
                    <div>
                      <Label htmlFor="publish-now">{copy.publishNow[language]}</Label>
                      <p className="text-xs text-muted-foreground">
                        {copy.availableModes[language]}
                      </p>
                    </div>
                    <Switch id="publish-now" checked={isActive} onCheckedChange={setIsActive} />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="explanation">{copy.explanation[language]} *</Label>
                  <Textarea
                    id="explanation"
                    value={explanation}
                    onChange={(event) => setExplanation(event.target.value)}
                    placeholder={copy.explanationPlaceholder[language]}
                    rows={4}
                    required
                  />
                </div>

                <Button type="submit" size="lg" className="w-full gap-2" disabled={submitting}>
                  {submitting ? (
                    <Loader2 className="h-4 w-4 animate-spin" />
                  ) : (
                    <Database className="h-4 w-4" />
                  )}
                  {submitting ? copy.saving[language] : copy.saveQuestion[language]}
                </Button>
              </form>
            </CardContent>
          </Card>

          <Card className="premium-panel h-fit rounded-[20px]">
            <CardHeader>
              <CardTitle>{copy.savedQuestions[language]}</CardTitle>
              <CardDescription>{copy.savedDescription[language]}</CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              {questionsQuery.isLoading ? (
                <div className="flex items-center justify-center py-12 text-muted-foreground">
                  <Loader2 className="mr-2 h-5 w-5 animate-spin" /> {copy.loading[language]}
                </div>
              ) : savedQuestions.length === 0 ? (
                <div className="rounded-xl border border-dashed p-8 text-center text-sm text-muted-foreground">
                  {copy.empty[language]}
                </div>
              ) : (
                savedQuestions.map((item) => (
                  <div key={item.id} className="interactive-card rounded-2xl border bg-card/80 p-4">
                    <div className="flex items-start justify-between gap-4">
                      <div className="min-w-0 space-y-2">
                        <Badge variant="outline">{getCategoryLabel(item.category, language)}</Badge>
                        <p className="font-medium leading-snug">
                          {localizedText(item.question, language)}
                        </p>
                        <p className="flex items-center gap-1.5 text-xs text-muted-foreground">
                          <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600" />
                          {copy.correct[language]}: {item.correct_answer}
                        </p>
                      </div>
                      <div className="flex shrink-0 items-center gap-2">
                        <Switch
                          aria-label={
                            item.is_active
                              ? copy.pausePublication[language]
                              : copy.publishQuestion[language]
                          }
                          checked={item.is_active}
                          onCheckedChange={() => toggleQuestion(item)}
                          disabled={deletingId === item.id}
                        />
                        <AlertDialog>
                          <AlertDialogTrigger asChild>
                            <Button
                              type="button"
                              variant="ghost"
                              size="icon"
                              className="text-muted-foreground hover:bg-destructive/10 hover:text-destructive"
                              aria-label={copy.deleteQuestion[language]}
                              disabled={deletingId === item.id}
                            >
                              {deletingId === item.id ? (
                                <Loader2 className="h-4 w-4 animate-spin" />
                              ) : (
                                <Trash2 className="h-4 w-4" />
                              )}
                            </Button>
                          </AlertDialogTrigger>
                          <AlertDialogContent>
                            <AlertDialogHeader>
                              <AlertDialogTitle>{copy.deleteTitle[language]}</AlertDialogTitle>
                              <AlertDialogDescription>
                                {copy.deleteDescription[language]}
                              </AlertDialogDescription>
                            </AlertDialogHeader>
                            <AlertDialogFooter>
                              <AlertDialogCancel>{copy.cancel[language]}</AlertDialogCancel>
                              <AlertDialogAction
                                className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
                                onClick={() => void deleteQuestion(item)}
                              >
                                {copy.deletePermanently[language]}
                              </AlertDialogAction>
                            </AlertDialogFooter>
                          </AlertDialogContent>
                        </AlertDialog>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  );
}
