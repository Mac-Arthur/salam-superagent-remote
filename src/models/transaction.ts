export interface TransactionModel {
  id: number;
  amount?: string | null;
  fee?: number | null;
  commissionAmount?: number | null;
  narration?: string | null;
  requestDate?: string | null;
  approvalDate?: string | null;
  transactionReference?: string | null;
  transactionType?: string | null;
  requestType?: string | null;
  creditAccountNumber?: string | null;
  creditAccountName?: string | null;
  debitAccountName?: string | null;
  debitAccountNumber?: string | null;
  status?: string | null;
}

export interface RecentTrxn {
  id: number;
  amount?: string | null;
  approvalDate?: string | null;
  status:string;
  creditAccountName?: string | null;
  subagentCode:string;
}