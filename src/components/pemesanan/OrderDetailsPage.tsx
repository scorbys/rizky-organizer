'use client';

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { ArrowLeft } from 'lucide-react';

interface OrderData {
  kodeBooking: string;
  namaCustomer: string;
  tanggalPesan: string;
  tanggalBalik: string;
  durasi: number;
  item: string[];
  hargaPerHari: number;
  totalHarga: number;
  dpMinimum: number;
}

export default function OrderDetailsPage() {
  const [orderData, setOrderData] = useState<OrderData | null>(null);
  const router = useRouter();

  useEffect(() => {
    // Get data from localStorage
    const storedData = localStorage.getItem('orderData');
    if (storedData) {
      setOrderData(JSON.parse(storedData));
    } else {
      // Redirect back if no data found
      router.push('/order');
    }
  }, [router]);

  const handlePesanSekarang = () => {
    if (!orderData) return;
    
    // You can implement the actual booking process here
    alert('Pemesanan berhasil! Terima kasih telah memesan.');
    
    // Clear localStorage and redirect back to order page
    localStorage.removeItem('orderData');
    router.push('/order');
  };

  const handleBack = () => {
    router.push('/order');
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('id-ID', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  if (!orderData) {
    return (
      <div className="p-6 bg-gray-50 min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-brand-500 mx-auto"></div>
          <p className="mt-4 text-gray-600">Memuat data...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="p-6 bg-gray-50 min-h-screen">
      <div className="max-w-2xl mx-auto">
        <div className="mb-6">
          <button
            onClick={handleBack}
            className="inline-flex items-center gap-2 text-gray-600 hover:text-gray-900 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Kembali ke Order
          </button>
        </div>

        <div className="bg-white rounded-xl shadow-theme-sm">
          <div className="border-b border-gray-200 px-6 py-4">
            <h1 className="text-xl font-semibold text-gray-900">Detail Pesanan</h1>
          </div>

          <div className="px-6 py-4">
            <div className="bg-gray-50 rounded-lg p-4 mb-6">
              <h2 className="text-lg font-medium text-gray-900 mb-4">Form Detail Pesanan</h2>
            </div>

            <div className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <dt className="text-sm font-medium text-gray-700 mb-1">Nama</dt>
                  <dd className="text-gray-900">{orderData.namaCustomer}</dd>
                </div>

                <div>
                  <dt className="text-sm font-medium text-gray-700 mb-1">Nama Bus</dt>
                  <dd className="text-gray-900">{orderData.item.join(', ')}</dd>
                </div>

                <div>
                  <dt className="text-sm font-medium text-gray-700 mb-1">Kode Booking</dt>
                  <dd>
                    <span className="px-2 py-1 bg-brand-50 text-brand-600 rounded text-sm font-medium">
                      {orderData.kodeBooking}
                    </span>
                  </dd>
                </div>

                <div>
                  <dt className="text-sm font-medium text-gray-700 mb-1">Tanggal Pesan</dt>
                  <dd className="text-gray-900">{formatDate(orderData.tanggalPesan)}</dd>
                </div>

                <div>
                  <dt className="text-sm font-medium text-gray-700 mb-1">Durasi Order</dt>
                  <dd className="text-gray-900">{orderData.durasi} Hari</dd>
                </div>

                <div>
                  <dt className="text-sm font-medium text-gray-700 mb-1">Tanggal Balik</dt>
                  <dd className="text-gray-900">{formatDate(orderData.tanggalBalik)}</dd>
                </div>

                <div>
                  <dt className="text-sm font-medium text-gray-700 mb-1">Harga per hari</dt>
                  <dd className="text-gray-900">Rp. {orderData.hargaPerHari.toLocaleString('id-ID')}</dd>
                </div>

                <div>
                  <dt className="text-sm font-medium text-gray-700 mb-1">Total Harga</dt>
                  <dd className="text-gray-900 font-semibold">Rp. {orderData.totalHarga.toLocaleString('id-ID')}</dd>
                </div>

                <div className="md:col-span-2">
                  <dt className="text-sm font-medium text-gray-700 mb-1">Dp Minimum</dt>
                  <dd className="text-gray-900 font-semibold text-lg">Rp. {orderData.dpMinimum.toLocaleString('id-ID')}</dd>
                </div>
              </div>

              <div className="pt-6 border-t border-gray-200">
                <button
                  onClick={handlePesanSekarang}
                  className="w-full px-6 py-3 bg-brand-500 text-white rounded-lg hover:bg-brand-600 transition-colors font-medium"
                >
                  Pesan Sekarang
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}