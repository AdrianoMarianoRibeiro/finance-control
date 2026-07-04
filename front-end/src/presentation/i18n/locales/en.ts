export const en = {
  "app.title": "Finances",
  "app.subtitle": "Manage bills and recurring payments.",
  "app.pageTitle": "Finance Control",

  "language.label": "Language",
  "language.en": "English",
  "language.ptBR": "Português (Brasil)",

  "layout.brand": "Finance Control",
  "layout.tagline": "Personal finance admin",
  "layout.menuGeneral": "General",
  "layout.welcome": "Welcome,",
  "layout.user": "User",
  "layout.openMenu": "Open menu",
  "layout.footer": "Finance Control · Admin panel",
  "layout.footerCredit":
    "Finance Control — Gentelella-inspired layout with Tailwind CSS",
  "layout.status": "Status",
  "layout.actions": "Actions",

  "nav.finances": "Finances",
  "finances.newFinance": "New finance",
  "finances.editFinance": "Edit finance",
  "finances.allFinances": "All finances",
  "finances.previousMonth": "Previous",
  "finances.nextMonth": "Next",
  "finances.currentMonth": "Current month",
  "finances.emptyMonth": "No finances for this month.",
  "finances.loading": "Loading…",
  "finances.empty": "No finances yet. Create one above.",
  "finances.deleteConfirm": 'Delete "{{description}}"? This cannot be undone.',

  "modal.deleteTitle": "Delete finance",
  "modal.deleteMessage":
    'Are you sure you want to delete "{{description}}"? This action cannot be undone.',
  "modal.confirmDelete": "Yes, delete",

  "finances.due": "Due",
  "finances.amount": "Amount",
  "finances.balance": "Balance",
  "finances.repeat": "Repeat",
  "finances.repeatCount": "{{count}}x",
  "finances.installmentOf": "Installment {{current}} of {{total}}",

  "status.paid": "Paid",
  "status.unpaid": "Unpaid",

  "actions.edit": "Edit",
  "actions.delete": "Delete",
  "actions.markPaid": "Mark paid",
  "actions.markUnpaid": "Mark unpaid",
  "actions.save": "Save changes",
  "actions.create": "Create finance",
  "actions.cancel": "Cancel",

  "form.description": "Description",
  "form.amount": "Amount",
  "form.dueDate": "Due date",
  "form.datePlaceholder": "mm/dd/yyyy",

  "datePicker.today": "Today",
  "form.repeatType": "Repeat type",
  "form.repeatCount": "Repeat count",
  "form.installmentNumber": "Current installment",
  "form.markAsPaid": "Mark as paid",
  "form.amountPatternHint": "Decimal with up to 2 places",
  "form.totalToPay": "Total to pay",
  "form.balanceToPay": "Balance to pay",

  "repeatType.none": "None",
  "repeatType.fixed": "Fixed count",
  "repeatType.forever": "Forever",

  "errors.loadFailed": "Failed to load finances",
  "errors.operationFailed": "Operation failed",

  "toast.createSuccess": "Finance created successfully",
  "toast.updateSuccess": "Finance updated successfully",
  "toast.deleteSuccess": "Finance deleted successfully",
  "toast.markPaidSuccess": "Marked as paid",
  "toast.markUnpaidSuccess": "Marked as unpaid",
  "toast.dismiss": "Dismiss",
} as const;

export type TranslationKey = keyof typeof en;
