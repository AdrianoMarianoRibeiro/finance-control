/**
 * LangGraph orchestration — routes intents to domain agents and task nuclei.
 * Run: pnpm agents:graph [intent]
 */
import { END, START, StateGraph } from "@langchain/langgraph";
import { accountsNode } from "./nodes/accounts.node";
import { healthNode } from "./nodes/health.node";
import {
  backendDeveloperNode,
  businessAnalystPoNode,
  codeReviewerNode,
  frontendDeveloperNode,
  qaEngineerNode,
  softwareArchitectNode,
  uxUiDesignerNode,
} from "./nodes/nucleus.nodes";
import { routerNode } from "./nodes/router.node";
import {
  type FinanceGraphState,
  type FinanceIntent,
  initialState,
} from "./state";

function routeAfterRouter(state: FinanceGraphState): string {
  const target = state.node;
  const knownNodes = new Set([
    "accounts_agent",
    "health_agent",
    "business_analyst_po",
    "software_architect",
    "ux_ui_designer",
    "backend_developer",
    "frontend_developer",
    "qa_engineer",
    "code_reviewer",
  ]);

  if (knownNodes.has(target)) return target;
  return END;
}

const graph = new StateGraph<FinanceGraphState>({
  channels: {
    intent: null,
    node: null,
    result: null,
    taskDescription: null,
    assignedAgent: null,
  },
})
  .addNode("router", routerNode)
  .addNode("accounts_agent", accountsNode)
  .addNode("health_agent", healthNode)
  .addNode("business_analyst_po", businessAnalystPoNode)
  .addNode("software_architect", softwareArchitectNode)
  .addNode("ux_ui_designer", uxUiDesignerNode)
  .addNode("backend_developer", backendDeveloperNode)
  .addNode("frontend_developer", frontendDeveloperNode)
  .addNode("qa_engineer", qaEngineerNode)
  .addNode("code_reviewer", codeReviewerNode)
  .addEdge(START, "router")
  .addConditionalEdges("router", routeAfterRouter)
  .addEdge("accounts_agent", END)
  .addEdge("health_agent", END)
  .addEdge("business_analyst_po", END)
  .addEdge("software_architect", END)
  .addEdge("ux_ui_designer", END)
  .addEdge("backend_developer", END)
  .addEdge("frontend_developer", END)
  .addEdge("qa_engineer", END)
  .addEdge("code_reviewer", END);

export const financeOrchestrator = graph.compile();

export async function runFinanceOrchestration(
  intent: FinanceIntent,
  options?: { taskDescription?: string },
) {
  return financeOrchestrator.invoke(initialState(intent, options));
}

async function main() {
  const intent = (process.argv[2] ?? "list_accounts") as FinanceIntent;
  const taskDescription = process.argv[3];
  const out = await runFinanceOrchestration(intent, { taskDescription });
  console.log(JSON.stringify(out, null, 2));
}

if (require.main === module) {
  main().catch(console.error);
}
