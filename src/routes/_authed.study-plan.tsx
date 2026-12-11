import { createFileRoute } from "@tanstack/react-router";
import StudyPlan from "@/pages/StudyPlan";

export const Route = createFileRoute("/_authed/study-plan")({
  component: StudyPlan,
});
