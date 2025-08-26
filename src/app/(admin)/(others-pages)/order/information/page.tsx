import OrderInformationPage from '@/components/pemesanan/OrderInformationPage';
import { Metadata } from "next";
import React from "react";

export const metadata: Metadata = {
  title: "Informasi Pemesanan | TailAdmin - Next.js Dashboard Template",
  description: "This is Informasi Pemesanan page for TailAdmin - Next.js Tailwind CSS Admin Dashboard Template",
};

export default function OrderInformation() {
  return <OrderInformationPage />;
}