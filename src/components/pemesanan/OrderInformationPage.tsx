'use client';

import React, { useState, useEffect } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { ArrowLeft } from 'lucide-react';

interface OrderInformation {
  nama: string;
  namaKendaraan: string;
  kodePemesanan: string;
  tanggalPesan: string;
  durasi: string;
  tanggalBalik: string;
  hargaPerHari: number;
  totalHarga: number;
  dp: number;
  total: number;
}

// Mock data untuk informasi pemesanan
const mockOrderInformation: Record<string, OrderInformation> = {
  'RO-260825001': {
    nama: 'bagas',
    namaKendaraan: 'fortuner',
    kodePemesanan: 'RO-23387381',
    tanggalPesan: '2025-08-26',
    durasi: '3 Hari',
    tanggalBalik: '2025-08-29',
    hargaPerHari: 750000,
    totalHarga: 2250000,
    dp: 225000,
    total: 2025000
  },
  'RO-250825002': {
    nama: 'Jane Smith',
    namaKendaraan: 'sedan',
    kodePemesanan: 'RO-10435742',
    tanggalPesan: '2025-08-25',
    durasi: '2 Hari',
    tanggalBalik: '2025-08-27',
    hargaPerHari: 500000,
    totalHarga: 1000000,
    dp: 100000,
    total: 900000
  }
};

export default function OrderInformationPage() {
  const [orderInfo, setOrderInfo] = useState<OrderInformation | null>(null);
  const [loading, setLoading] = useState(true);
  const router = useRouter();
  const searchParams = useSearchParams();
  const kodeBkg = searchParams.get('kode_bkg');

  useEffect(() => {
    if (kodeBkg) {
      // Simulate API call
      setTimeout(() => {
        const info = mockOrderInformation[kodeBkg];
        setOrderInfo(info || null);
        setLoading(false);
      }, 500);
    } else {
      setLoading(false);
    }
  }, [kodeBkg]);

  const handleBack = () => {
    router.push('/order');
  };

  const handleProcess = () => {
    alert('Proses pemesanan berhasil!');
    router.push('/order');
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('id-ID', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  if (loading) {
    return (
      <div className="p-6 bg-gray-50 min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-brand-500 mx-auto"></div>
          <p className="mt-4 text-gray-600">Memuat informasi...</p>
        </div>
      </div>
    );
  }

  if (!orderInfo) {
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
          
          <div className="bg-white rounded-xl shadow-theme-sm p-6 text-center">
            <p className="text-gray-600">Data pesanan tidak ditemukan.</p>
          </div>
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
            <h1 className="text-xl font-semibold text-gray-900">Proses Pengembalian</h1>
          </div>

          <div className="px-6 py-4">
            <div className="bg-gray-50 rounded-lg p-4 mb-6">
              <h2 className="text-lg font-medium text-gray-900 mb-4">Informasi Sewa</h2>
            </div>

            <div className="space-y-4">
              <div className="grid grid-cols-3 gap-4 py-3 border-b border-gray-100">
                <dt className="text-sm font-medium text-gray-700">Nama</dt>
                <dd className="col-span-2 text-gray-900">: {orderInfo.nama}</dd>
              </div>

              <div className="grid grid-cols-3 gap-4 py-3 border-b border-gray-100">
                <dt className="text-sm font-medium text-gray-700">Nama Kendaraan</dt>
                <dd className="col-span-2 text-gray-900">: {orderInfo.namaKendaraan}</dd>
              </div>

              <div className="grid grid-cols-3 gap-4 py-3 border-b border-gray-100">
                <dt className="text-sm font-medium text-gray-700">Kode Pemesanan</dt>
                <dd className="col-span-2">
                  : <span className="px-2 py-1 bg-brand-50 text-brand-600 rounded text-sm font-medium ml-1">
                    {orderInfo.kodePemesanan}
                  </span>
                </dd>
              </div>

              <div className="grid grid-cols-3 gap-4 py-3 border-b border-gray-100">
                <dt className="text-sm font-medium text-gray-700">Tanggal Pesan</dt>
                <dd className="col-span-2 text-gray-900">: {formatDate(orderInfo.tanggalPesan)}</dd>
              </div>

              <div className="grid grid-cols-3 gap-4 py-3 border-b border-gray-100">
                <dt className="text-sm font-medium text-gray-700">Durasi</dt>
                <dd className="col-span-2 text-gray-900">: {orderInfo.durasi}</dd>
              </div>

              <div className="grid grid-cols-3 gap-4 py-3 border-b border-gray-100">
                <dt className="text-sm font-medium text-gray-700">Tanggal Balik</dt>
                <dd className="col-span-2 text-gray-900">: {formatDate(orderInfo.tanggalBalik)}</dd>
              </div>

              <div className="grid grid-cols-3 gap-4 py-3 border-b border-gray-100">
                <dt className="text-sm font-medium text-gray-700">Harga per hari</dt>
                <dd className="col-span-2 text-gray-900">: Rp. {orderInfo.hargaPerHari.toLocaleString('id-ID')}</dd>
              </div>

              <div className="grid grid-cols-3 gap-4 py-3 border-b border-gray-100">
                <dt className="text-sm font-medium text-gray-700">Total Harga</dt>
                <dd className="col-span-2 text-gray-900 font-semibold">: Rp. {orderInfo.totalHarga.toLocaleString('id-ID')}</dd>
              </div>

              <div className="grid grid-cols-3 gap-4 py-3 border-b border-gray-100">
                <dt className="text-sm font-medium text-gray-700">DP</dt>
                <dd className="col-span-2 text-gray-900 font-semibold">: Rp. {orderInfo.dp.toLocaleString('id-ID')}</dd>
              </div>

              <div className="grid grid-cols-3 gap-4 py-3 mb-6">
                <dt className="text-sm font-medium text-gray-700 text-lg">TOTAL</dt>
                <dd className="col-span-2 text-gray-900 font-bold text-lg">Rp. {orderInfo.total.toLocaleString('id-ID')}</dd>
              </div>

              <div className="pt-4">
                <button
                  onClick={handleProcess}
                  className="px-6 py-2.5 bg-brand-500 text-white rounded-lg hover:bg-brand-600 transition-colors font-medium"
                >
                  Process
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}