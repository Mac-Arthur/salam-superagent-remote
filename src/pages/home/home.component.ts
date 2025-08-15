import { CurrencyPipe } from '@angular/common';
import { Component } from '@angular/core';
import { Shared } from '../../shared/shared';
import { PrimeNgImports } from '../../shared/prime-ng-imports';
import { RecentTrxn } from '../../models/transaction';

@Component({
  selector: 'app-home',
  imports: [Shared, PrimeNgImports],
  templateUrl: './home.component.html',
  styleUrl: './home.component.css',
})
export class HomeComponent {
  balance: number = 0;
  emptyState:boolean = true;

  recentTrxns: RecentTrxn[] = [
    {
      id: 1,
      amount: '4500.00',
      approvalDate: '2025-08-14T14:10:00.000Z',
      status: 'Successful',
      creditAccountName: 'Alice Brown',
      subagentCode: 'SA723322',
    },
    {
      id: 2,
      amount: '120.75',
      approvalDate: '2025-08-14T13:30:00.000Z',
      status: 'Failed',
      creditAccountName: 'Tony Owusu',
      subagentCode: 'SA221122',
    },
    {
      id: 3,
      amount: '7800.50',
      approvalDate: '2025-08-14T12:00:00.000Z',
      status: 'Successful',
      creditAccountName: 'Carol Davis',
      subagentCode: 'SA986622',
    },
    {
      id: 4,
      amount: '2500.25',
      approvalDate: '2025-08-14T11:45:00.000Z',
      status: 'Successful',
      creditAccountName: 'Pushkin Damson',
      subagentCode: 'SA471200',
    },
    {
      id: 5,
      amount: '300.10',
      approvalDate: '2025-08-14T14:15:00.000Z',
      status: 'Failed',
      creditAccountName: 'Genius Fatty lamo',
      subagentCode: 'SA456688',
    },
  ];

  getStatus(status: string) {
    if (status === 'Successful') {
      return 'text-[#75bf44]';
    } else {
      return 'text-red-600';
    }
  }
}
