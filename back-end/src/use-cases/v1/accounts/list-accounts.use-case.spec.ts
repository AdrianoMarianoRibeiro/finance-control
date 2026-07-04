import { EventEmitter2 } from '@nestjs/event-emitter'
import { Test } from '@nestjs/testing'
import { AccountsRepository } from '@/database/repositories/accounts.repository'
import { ListAccountsUseCase } from './list-accounts.use-case'

describe('ListAccountsUseCase', () => {
  it('WHEN accounts exist THEN SHALL return public uuid as id (never bigint)', async () => {
    const repo = {
      listAll: vi.fn().mockResolvedValue([
        {
          uuid: '01932a1b-2c3d-7890-abcd-ef1234567890',
          name: 'Main',
          type: 'checking',
          currency: 'BRL',
          balance: '100.00',
        },
      ]),
    }

    const events = { emit: vi.fn() }

    const moduleRef = await Test.createTestingModule({
      providers: [
        ListAccountsUseCase,
        { provide: AccountsRepository, useValue: repo },
        { provide: EventEmitter2, useValue: events },
      ],
    }).compile()

    const useCase = moduleRef.get(ListAccountsUseCase)
    const result = await useCase.execute()

    expect(result.items).toHaveLength(1)
    expect(result.items[0]).toEqual({
      id: '01932a1b-2c3d-7890-abcd-ef1234567890',
      name: 'Main',
      type: 'checking',
      currency: 'BRL',
      balance: '100.00',
    })
    expect(events.emit).toHaveBeenCalledWith('accounts.listed', { count: 1 })
  })
})
