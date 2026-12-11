import type { Question } from "@/data/questions";

function selectedKeys(answer: string, separator: "," | ">") {
  return answer
    .split(separator)
    .map((key) => key.trim())
    .filter(Boolean);
}

export function isQuestionAnswerCorrect(question: Question, selectedAnswer: string): boolean {
  if (question.questionType !== "multiple-choice") {
    return selectedAnswer === question.correctAnswer;
  }

  const selected = selectedKeys(selectedAnswer, ",").sort();
  const expected = selectedKeys(question.correctAnswer, ",").sort();
  return (
    selected.length === expected.length && selected.every((key, index) => key === expected[index])
  );
}

export function shuffledCopy<T>(items: readonly T[]): T[] {
  const shuffled = [...items];

  for (let index = shuffled.length - 1; index > 0; index -= 1) {
    const randomIndex = Math.floor(Math.random() * (index + 1));
    [shuffled[index], shuffled[randomIndex]] = [shuffled[randomIndex], shuffled[index]];
  }

  return shuffled;
}

function randomizeQuestionOptions(question: Question): Question {
  if (question.questionType === "ordering") {
    return { ...question, options: shuffledCopy(question.options) };
  }

  const answerChoices = shuffledCopy(
    question.options.map((option) => ({
      originalKey: option.key,
      text: option.text,
    })),
  );
  const options = question.options.map((option, index) => ({
    key: option.key,
    text: answerChoices[index].text,
  }));
  const originalCorrectKeys = new Set(
    selectedKeys(question.correctAnswer, question.questionType === "multiple-choice" ? "," : ">"),
  );
  const remappedCorrectKeys = answerChoices.flatMap((choice, index) =>
    originalCorrectKeys.has(choice.originalKey) ? [options[index].key] : [],
  );
  const correctAnswer =
    question.questionType === "multiple-choice"
      ? remappedCorrectKeys.join(",")
      : remappedCorrectKeys[0];

  return { ...question, options, correctAnswer };
}

function groupCaseStudyQuestions(questions: readonly Question[]): Question[] {
  const groups = new Map<string, Question[]>();
  for (const question of questions) {
    if (!question.caseStudy) continue;
    const group = groups.get(question.caseStudy.id) ?? [];
    group.push(question);
    groups.set(question.caseStudy.id, group);
  }

  return shuffledCopy([...groups.values()]).flatMap((group) =>
    [...group].sort((left, right) => left.id - right.id),
  );
}

export function createQuizSession(questions: readonly Question[], limit?: number): Question[] {
  const onlyCaseStudies = questions.length > 0 && questions.every((question) => question.caseStudy);
  const sessionQuestions = onlyCaseStudies
    ? groupCaseStudyQuestions(questions)
    : shuffledCopy(questions);
  const selectedQuestions =
    typeof limit === "number" ? sessionQuestions.slice(0, limit) : sessionQuestions;

  return selectedQuestions.map(randomizeQuestionOptions);
}

export function createExamSession(questions: readonly Question[], limit: number): Question[] {
  const caseStudyGroups = new Map<string, Question[]>();
  for (const question of questions) {
    if (!question.caseStudy) continue;
    const group = caseStudyGroups.get(question.caseStudy.id) ?? [];
    group.push(question);
    caseStudyGroups.set(question.caseStudy.id, group);
  }
  const selectedCaseStudies: Question[] = [];
  for (const group of shuffledCopy([...caseStudyGroups.values()]).slice(0, 2)) {
    const orderedGroup = [...group].sort((left, right) => left.id - right.id);
    if (selectedCaseStudies.length + orderedGroup.length <= Math.min(limit, 10)) {
      selectedCaseStudies.push(...orderedGroup);
    }
  }
  const regularQuestions = questions.filter((question) => !question.caseStudy);
  const interactiveQuestions = shuffledCopy(
    regularQuestions.filter(
      (question) =>
        question.questionType === "multiple-choice" ||
        question.questionType === "ordering" ||
        question.questionType === "code-completion",
    ),
  ).slice(0, 8);
  const interactiveIds = new Set(interactiveQuestions.map((question) => question.id));
  const remainingPool = regularQuestions.filter((question) => !interactiveIds.has(question.id));
  const categoryPools = new Map<string, Question[]>();
  for (const question of shuffledCopy(remainingPool)) {
    const pool = categoryPools.get(question.category) ?? [];
    pool.push(question);
    categoryPools.set(question.category, pool);
  }
  const balancedQuestions: Question[] = [];
  const pools = shuffledCopy([...categoryPools.values()]);
  while (pools.some((pool) => pool.length > 0)) {
    for (const pool of pools) {
      const nextQuestion = pool.shift();
      if (nextQuestion) balancedQuestions.push(nextQuestion);
    }
  }
  const bodySlots = Math.max(0, limit - selectedCaseStudies.length);
  const body = [...interactiveQuestions, ...balancedQuestions].slice(0, bodySlots);

  return [...selectedCaseStudies, ...shuffledCopy(body)].map(randomizeQuestionOptions);
}
