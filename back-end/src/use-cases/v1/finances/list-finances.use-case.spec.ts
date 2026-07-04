import { EventEmitter2 } from "@nestjs/event-emitter";
import { Test } from "@nestjs/testing";
import { FinancesRepository } from "@/database/repositories/finances.repository";
import { ListFinancesUseCase } from "./list-finances.use-case";

describe("ListFinancesUseCase", () => {
  it("WHEN finances exist THEN SHALL return public uuid as id (never bigint)", async () => {
    const repo = {
      listAll: vi.fn().mockResolvedValue([
        {
          uuid: "01932a1b-2c3d-7890-abcd-ef1234567890",
          description: "Rent",
          amount: "1500.00",
          dueDate: "2026-07-10",
          repeatType: "fixed" as const,
          repeatCount: 12,
          installmentNumber: 1,
          totalToPay: "1500.00",
          balanceToPay: "1500.00",
          isPaid: false,
          paidAt: null,
        },
      ]),
    };

    const events = { emit: vi.fn() };

    const moduleRef = await Test.createTestingModule({
      providers: [
        ListFinancesUseCase,
        { provide: FinancesRepository, useValue: repo },
        { provide: EventEmitter2, useValue: events },
      ],
    }).compile();

    const useCase = moduleRef.get(ListFinancesUseCase);
    const result = await useCase.execute();

    expect(result.items).toHaveLength(1);
    expect(result.items[0]).toEqual({
      id: "01932a1b-2c3d-7890-abcd-ef1234567890",
      description: "Rent",
      amount: "1500.00",
      due_date: "2026-07-10",
      repeat_type: "fixed",
      repeat_count: 12,
      installment_number: 1,
      total_to_pay: "1500.00",
      balance_to_pay: "1500.00",
      is_paid: false,
      paid_at: null,
    });
    expect(events.emit).toHaveBeenCalledWith("finances.listed", { count: 1 });
  });
});
