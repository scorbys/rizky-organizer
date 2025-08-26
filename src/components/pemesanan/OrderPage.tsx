'use client';

import React, { useState } from 'react';
import * as Dialog from '@radix-ui/react-dialog';
import * as Select from '@radix-ui/react-select';
import { Calendar, ChevronDown, X, Plus, Eye } from 'lucide-react';
import { useRouter } from 'next/navigation';

interface OrderItem {
  id: string;
  tanggalPesan: string;
  kodeBooking: string;
  namaCustomer: string;
  item: string[];
  status: string;
}

interface NewOrderData {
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

const mockOrders: OrderItem[] = [
  {
    id: '1',
    tanggalPesan: '2025-08-26',
    kodeBooking: 'RO-260825001',
    namaCustomer: 'John Doe',
    item: ['Bus Pariwisata', 'Driver'],
    status: 'Pending'
  },
  {
    id: '2',
    tanggalPesan: '2025-08-25',
    kodeBooking: 'RO-250825002',
    namaCustomer: 'Jane Smith',
    item: ['Mobil Sedan', 'Driver'],
    status: 'Confirmed'
  }
];

const availableItems = [
  { id: 'bus-pariwisata', name: 'Bus Pariwisata', price: 750000 },
  { id: 'mobil-sedan', name: 'Mobil Sedan', price: 500000 },
  { id: 'driver', name: 'Driver', price: 150000 },
  { id: 'minibus', name: 'Minibus', price: 400000 },
  { id: 'bus-medium', name: 'Bus Medium', price: 600000 }
];

export default function OrderPage() {
  const [orders, setOrders] = useState<OrderItem[]>(mockOrders);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [selectedItems, setSelectedItems] = useState<string[]>([]);
  const [formData, setFormData] = useState({
    namaCustomer: '',
    tanggalPesan: '',
    tanggalBalik: '',
    durasi: 0
  });
  
  const router = useRouter();

  const generateBookingCode = () => {
    const today = new Date();
    const dateStr = today.toISOString().slice(2, 10).replace(/-/g, '').slice(0, 6);
    const orderCount = orders.length + 1;
    return `RO-${dateStr}${orderCount.toString().padStart(3, '0')}`;
  };

  const calculateDuration = (startDate: string, endDate: string) => {
    if (!startDate || !endDate) return 0;
    const start = new Date(startDate);
    const end = new Date(endDate);
    const diffTime = Math.abs(end.getTime() - start.getTime());
    return Math.ceil(diffTime / (1000 * 60 * 60 * 24));
  };

  const handleDateChange = (field: 'tanggalPesan' | 'tanggalBalik', value: string) => {
    const newFormData = { ...formData, [field]: value };
    
    if (field === 'tanggalPesan' || field === 'tanggalBalik') {
      const duration = calculateDuration(
        field === 'tanggalPesan' ? value : formData.tanggalPesan,
        field === 'tanggalBalik' ? value : formData.tanggalBalik
      );
      newFormData.durasi = duration;
    }
    
    setFormData(newFormData);
  };

  const handleItemToggle = (itemId: string) => {
    setSelectedItems(prev => 
      prev.includes(itemId) 
        ? prev.filter(id => id !== itemId)
        : [...prev, itemId]
    );
  };

  const calculateTotalPrice = () => {
    const itemsPrice = selectedItems.reduce((total, itemId) => {
      const item = availableItems.find(i => i.id === itemId);
      return total + (item?.price || 0);
    }, 0);
    return itemsPrice * formData.durasi;
  };

  const handleProcess = () => {
    if (!formData.namaCustomer || !formData.tanggalPesan || !formData.tanggalBalik || selectedItems.length === 0) {
      alert('Mohon lengkapi semua field');
      return;
    }

    const totalHarga = calculateTotalPrice();
    const selectedItemNames = selectedItems.map(id => 
      availableItems.find(item => item.id === id)?.name || ''
    );
    const hargaPerHari = selectedItems.reduce((total, itemId) => {
      const item = availableItems.find(i => i.id === itemId);
      return total + (item?.price || 0);
    }, 0);

    const newOrderData: NewOrderData = {
      kodeBooking: generateBookingCode(),
      namaCustomer: formData.namaCustomer,
      tanggalPesan: formData.tanggalPesan,
      tanggalBalik: formData.tanggalBalik,
      durasi: formData.durasi,
      item: selectedItemNames,
      hargaPerHari,
      totalHarga,
      dpMinimum: Math.round(totalHarga * 0.1)
    };

    // Store data in localStorage for the details page
    localStorage.setItem('orderData', JSON.stringify(newOrderData));
    
    // Navigate to details page
    router.push('/order/details');
  };

  const handleSubmit = (kodeBooking: string) => {
    router.push(`/order/information?kode_bkg=${kodeBooking}`);
  };

  const resetForm = () => {
    setFormData({
      namaCustomer: '',
      tanggalPesan: '',
      tanggalBalik: '',
      durasi: 0
    });
    setSelectedItems([]);
  };

  return (
    <div className="p-6 bg-gray-50 min-h-screen">
      <div className="bg-white rounded-xl shadow-theme-sm p-6">
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-2xl font-semibold text-gray-900">Order Barang</h1>
          
          <Dialog.Root open={isDialogOpen} onOpenChange={setIsDialogOpen}>
            <Dialog.Trigger asChild>
              <button className="inline-flex items-center gap-2 px-4 py-2.5 bg-brand-500 text-white rounded-lg hover:bg-brand-600 transition-colors">
                <Plus className="w-4 h-4" />
                Order Barang
              </button>
            </Dialog.Trigger>
            
            <Dialog.Portal>
              <Dialog.Overlay className="fixed inset-0 bg-black/50 z-50" />
              <Dialog.Content className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-white rounded-xl p-6 w-full max-w-md z-50 max-h-[90vh] overflow-y-auto">
                <div className="flex justify-between items-center mb-4">
                  <Dialog.Title className="text-lg font-semibold text-gray-900">
                    Buat Order Baru
                  </Dialog.Title>
                  <Dialog.Close asChild>
                    <button className="p-1 rounded-lg hover:bg-gray-100">
                      <X className="w-5 h-5" />
                    </button>
                  </Dialog.Close>
                </div>

                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Kode Booking
                    </label>
                    <input
                      type="text"
                      value={generateBookingCode()}
                      disabled
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg bg-gray-50 text-gray-500"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Nama Customer
                    </label>
                    <input
                      type="text"
                      value={formData.namaCustomer}
                      onChange={(e) => setFormData({...formData, namaCustomer: e.target.value})}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-brand-500 focus:border-brand-500"
                      placeholder="Masukkan nama customer"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Tanggal Pesan
                    </label>
                    <input
                      type="date"
                      value={formData.tanggalPesan}
                      onChange={(e) => handleDateChange('tanggalPesan', e.target.value)}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-brand-500 focus:border-brand-500"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Tanggal Balik
                    </label>
                    <input
                      type="date"
                      value={formData.tanggalBalik}
                      onChange={(e) => handleDateChange('tanggalBalik', e.target.value)}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-brand-500 focus:border-brand-500"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Durasi
                    </label>
                    <input
                      type="text"
                      value={`${formData.durasi} Hari`}
                      disabled
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg bg-gray-50 text-gray-500"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Item ({selectedItems.length} dipilih)
                    </label>
                    <div className="space-y-2 max-h-40 overflow-y-auto border border-gray-200 rounded-lg p-2">
                      {availableItems.map((item) => (
                        <label key={item.id} className="flex items-center gap-3 p-2 hover:bg-gray-50 rounded cursor-pointer">
                          <input
                            type="checkbox"
                            checked={selectedItems.includes(item.id)}
                            onChange={() => handleItemToggle(item.id)}
                            className="w-4 h-4 text-brand-500 border-gray-300 rounded focus:ring-brand-500"
                          />
                          <div className="flex-1">
                            <div className="text-sm font-medium text-gray-900">{item.name}</div>
                            <div className="text-xs text-gray-500">Rp. {item.price.toLocaleString('id-ID')}/hari</div>
                          </div>
                        </label>
                      ))}
                    </div>
                  </div>

                  {selectedItems.length > 0 && formData.durasi > 0 && (
                    <div className="bg-gray-50 rounded-lg p-3">
                      <div className="text-sm text-gray-600">Estimasi Total:</div>
                      <div className="text-lg font-semibold text-brand-600">
                        Rp. {calculateTotalPrice().toLocaleString('id-ID')}
                      </div>
                    </div>
                  )}
                </div>

                <div className="flex gap-3 mt-6">
                  <Dialog.Close asChild>
                    <button 
                      onClick={resetForm}
                      className="flex-1 px-4 py-2.5 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
                    >
                      Batal
                    </button>
                  </Dialog.Close>
                  <button
                    onClick={handleProcess}
                    className="flex-1 px-4 py-2.5 bg-brand-500 text-white rounded-lg hover:bg-brand-600 transition-colors"
                  >
                    Process
                  </button>
                </div>
              </Dialog.Content>
            </Dialog.Portal>
          </Dialog.Root>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-200">
                <th className="text-left py-3 px-4 font-medium text-gray-700">No</th>
                <th className="text-left py-3 px-4 font-medium text-gray-700">Tanggal Pesan</th>
                <th className="text-left py-3 px-4 font-medium text-gray-700">Kode Booking</th>
                <th className="text-left py-3 px-4 font-medium text-gray-700">Nama Customer</th>
                <th className="text-left py-3 px-4 font-medium text-gray-700">Item</th>
                <th className="text-left py-3 px-4 font-medium text-gray-700">Aksi</th>
              </tr>
            </thead>
            <tbody>
              {orders.map((order, index) => (
                <tr key={order.id} className="border-b border-gray-100">
                  <td className="py-3 px-4 text-gray-600">{index + 1}</td>
                  <td className="py-3 px-4 text-gray-600">
                    {new Date(order.tanggalPesan).toLocaleDateString('id-ID')}
                  </td>
                  <td className="py-3 px-4">
                    <span className="px-2 py-1 bg-brand-50 text-brand-600 rounded text-sm font-medium">
                      {order.kodeBooking}
                    </span>
                  </td>
                  <td className="py-3 px-4 text-gray-900 font-medium">{order.namaCustomer}</td>
                  <td className="py-3 px-4 text-gray-600">
                    {order.item.join(', ')}
                  </td>
                  <td className="py-3 px-4">
                    <button
                      onClick={() => handleSubmit(order.kodeBooking)}
                      className="inline-flex items-center gap-1 px-3 py-1.5 bg-success-500 text-white rounded-lg hover:bg-success-600 transition-colors text-sm"
                    >
                      <Eye className="w-4 h-4" />
                      Submit
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}