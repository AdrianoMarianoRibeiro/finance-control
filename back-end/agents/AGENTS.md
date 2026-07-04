# Agents — Runtime Guide

> Agentes que operam sobre a Finance Control API.

## Agentes

| Agente | Papel | Spec | Card |
|--------|-------|------|------|
| **finance-orchestrator-agent** | Roteia intents via LangGraph | `contracts/agents/orchestrator.agent_spec.yaml` | `agents/cards/finance-orchestrator.card.json` |
| **finance-accounts-agent** | Domínio contas | `contracts/agents/accounts.agent_spec.yaml` | `agents/cards/finance-accounts.card.json` |
| **finance-health-agent** | Health / infra | `contracts/agents/health.agent_spec.yaml` | `agents/cards/finance-health.card.json` |
| **business-analyst-po** | Planning — requirements | `contracts/agents/business-analyst-po.agent_spec.yaml` | `agents/cards/business-analyst-po.card.json` |
| **software-architect** | Planning — architecture | `contracts/agents/software-architect.agent_spec.yaml` | `agents/cards/software-architect.card.json` |
| **ux-ui-designer** | Experience — UI/UX | `contracts/agents/ux-ui-designer.agent_spec.yaml` | `agents/cards/ux-ui-designer.card.json` |
| **backend-developer** | Engineering — API/DB | `contracts/agents/backend-developer.agent_spec.yaml` | `agents/cards/backend-developer.card.json` |
| **frontend-developer** | Engineering — UI code | `contracts/agents/frontend-developer.agent_spec.yaml` | `agents/cards/frontend-developer.card.json` |
| **qa-engineer** | Quality — testing | `contracts/agents/qa-engineer.agent_spec.yaml` | `agents/cards/qa-engineer.card.json` |
| **code-reviewer** | Quality — review | `contracts/agents/code-reviewer.agent_spec.yaml` | `agents/cards/code-reviewer.card.json` |

## Estrutura

```
agents/
├── orchestration/     # LangGraph — graph.ts, classify-task.ts, nodes/
├── tools/             # Implementações MCP (HTTP → API)
├── mcp/               # Manifest + register-tools.ts
├── cards/             # A2A Agent Cards (JSON)
├── a2a/               # Protocolo agent-to-agent
├── rag/               # Manifest de indexação RAG
└── memory/            # Config de memória de sessão
```

## Comandos

```bash
pnpm agents:graph list_accounts
pnpm agents:graph health_check
pnpm agents:graph submit_task "Write BDD tests for finances"
pnpm harness
```

## Fluxo orchestrator

1. Intent ou task description recebido
2. `classify-task.ts` (para submit_task)
3. LangGraph router node
4. Delegação ao domain agent ou núcleo
5. Tool executa HTTP ou use case mapeado

## Contratos

- Tools: `contracts/tools/tools.contract.yaml`
- Security: `contracts/security/security.contract.yaml`
- Antes de editar código de domínio: ler `contracts/agents/*.agent_spec.yaml`
