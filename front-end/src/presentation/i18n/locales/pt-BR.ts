import type { TranslationKey } from "./en";

export const ptBR: Record<TranslationKey, string> = {
  "app.title": "Finanças",
  "app.subtitle": "Gerencie contas e pagamentos recorrentes.",
  "app.pageTitle": "Finance Control",

  "language.label": "Idioma",
  "language.en": "English",
  "language.ptBR": "Português (Brasil)",

  "layout.brand": "Finance Control",
  "layout.tagline": "Painel financeiro pessoal",
  "layout.menuGeneral": "Geral",
  "layout.welcome": "Bem-vindo,",
  "layout.user": "Usuário",
  "layout.openMenu": "Abrir menu",
  "layout.footer": "Finance Control · Painel admin",
  "layout.footerCredit":
    "Finance Control — layout inspirado no Gentelella com Tailwind CSS",
  "layout.status": "Status",
  "layout.actions": "Ações",

  "nav.finances": "Finanças",
  "finances.newFinance": "Nova finança",
  "finances.editFinance": "Editar finança",
  "finances.allFinances": "Todas as finanças",
  "finances.previousMonth": "Anterior",
  "finances.nextMonth": "Próximo",
  "finances.currentMonth": "Mês atual",
  "finances.emptyMonth": "Nenhuma finança neste mês.",
  "finances.loading": "Carregando…",
  "finances.empty": "Nenhuma finança ainda. Crie uma acima.",
  "finances.deleteConfirm":
    'Excluir "{{description}}"? Esta ação não pode ser desfeita.',

  "modal.deleteTitle": "Excluir finança",
  "modal.deleteMessage":
    'Tem certeza que deseja excluir "{{description}}"? Esta ação não pode ser desfeita.',
  "modal.confirmDelete": "Sim, excluir",

  "finances.due": "Vencimento",
  "finances.amount": "Valor",
  "finances.balance": "Saldo",
  "finances.repeat": "Repetição",
  "finances.repeatCount": "{{count}}x",
  "finances.installmentOf": "Parcela {{current}} de {{total}}",

  "status.paid": "Pago",
  "status.unpaid": "Não pago",

  "actions.edit": "Editar",
  "actions.delete": "Excluir",
  "actions.markPaid": "Marcar como pago",
  "actions.markUnpaid": "Marcar como não pago",
  "actions.save": "Salvar alterações",
  "actions.create": "Criar finança",
  "actions.cancel": "Cancelar",

  "form.description": "Descrição",
  "form.amount": "Valor",
  "form.dueDate": "Data de vencimento",
  "form.datePlaceholder": "dd/mm/aaaa",

  "datePicker.today": "Hoje",
  "form.repeatType": "Tipo de repetição",
  "form.repeatCount": "Quantidade de repetições",
  "form.installmentNumber": "Parcela atual",
  "form.markAsPaid": "Marcar como pago",
  "form.amountPatternHint": "Decimal com até 2 casas",
  "form.totalToPay": "Total a pagar",
  "form.balanceToPay": "Saldo a pagar",

  "repeatType.none": "Nenhuma",
  "repeatType.fixed": "Quantidade fixa",
  "repeatType.forever": "Para sempre",

  "errors.loadFailed": "Falha ao carregar finanças",
  "errors.operationFailed": "Falha na operação",

  "toast.createSuccess": "Finança criada com sucesso",
  "toast.updateSuccess": "Finança atualizada com sucesso",
  "toast.deleteSuccess": "Finança excluída com sucesso",
  "toast.markPaidSuccess": "Marcada como paga",
  "toast.markUnpaidSuccess": "Marcada como não paga",
  "toast.dismiss": "Fechar",
};
