import type { Payment } from "./model";

export interface PaymentRequest {
  orderId: string;
  amountInCents: number;
  currency: "EUR";
}
export interface PaymentResult {
  reference: string;
  status: Payment;
  checkoutUrl?: string;
}
export interface PaymentProvider {
  createPayment(request: PaymentRequest): Promise<PaymentResult>;
}
export function demoProvider(outcome: Payment): PaymentProvider {
  return {
    async createPayment({ orderId }) {
      return { reference: "demo-" + orderId, status: outcome };
    },
  };
}
