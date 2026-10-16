export interface Donation {
  id: string;
  donorName: string;
  email: string;
  phone?: string;
  amount: number;
  currency: string;
  purpose?: string;
  paymentId?: string;
  screenshotUrl?: string;
  status: "pending" | "success" | "failed";
  createdAt: string;
}

export interface DonationStats {
  totalAmount: number;
  totalCount: number;
  thisMonthAmount: number;
  thisMonthCount: number;
  statusBreakdown: {
    pending: number;
    success: number;
    failed: number;
  };
}
