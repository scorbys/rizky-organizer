import OrderDetailsPage from '@/components/pemesanan/OrderDetailsPage';
import { Metadata } from "next";
import React from "react";

export const metadata: Metadata = {
  title: "Detail Pesanan | TailAdmin - Next.js Dashboard Template",
  description: "This is Detail Pesanan page for TailAdmin - Next.js Tailwind CSS Admin Dashboard Template",
};

export default function OrderDetails() {
  return <OrderDetailsPage />;
}