import { createFinance } from "@/application/finance/create-finance";
import { deleteFinance } from "@/application/finance/delete-finance";
import { listFinances } from "@/application/finance/list-finances";
import { markFinancePaid } from "@/application/finance/mark-finance-paid";
import { markFinanceUnpaid } from "@/application/finance/mark-finance-unpaid";
import { updateFinance } from "@/application/finance/update-finance";
import type { FinanceRepository } from "@/domain/finance/finance.repository";
import type {
  CreateFinanceInput,
  Finance,
  UpdateFinanceInput,
} from "@/domain/finance/finance.types";
import { useCallback, useEffect, useState } from "react";

export function useFinances(repository: FinanceRepository) {
  const [items, setItems] = useState<Finance[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const refresh = useCallback(
    async (options?: { silent?: boolean }) => {
      if (!options?.silent) {
        setLoading(true);
      }
      setError(null);
      try {
        const list = await listFinances(repository);
        setItems(list);
      } catch {
        if (!options?.silent) {
          setError("loadFailed");
        }
      } finally {
        if (!options?.silent) {
          setLoading(false);
        }
      }
    },
    [repository],
  );

  useEffect(() => {
    void refresh();
  }, [refresh]);

  const runMutation = async (fn: () => Promise<void>): Promise<boolean> => {
    try {
      await fn();
      await refresh({ silent: true });
      return true;
    } catch {
      return false;
    }
  };

  return {
    items,
    loading,
    error,
    refresh,
    create: (input: CreateFinanceInput) =>
      runMutation(async () => {
        await createFinance(repository, input);
      }),
    update: (id: string, input: UpdateFinanceInput) =>
      runMutation(async () => {
        await updateFinance(repository, id, input);
      }),
    remove: (id: string) =>
      runMutation(async () => {
        await deleteFinance(repository, id);
      }),
    markPaid: (id: string) =>
      runMutation(async () => {
        await markFinancePaid(repository, id);
      }),
    markUnpaid: (id: string) =>
      runMutation(async () => {
        await markFinanceUnpaid(repository, id);
      }),
  };
}
