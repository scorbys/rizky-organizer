'use client';

import React, { useState } from 'react';
import * as Dialog from '@radix-ui/react-dialog';
import * as Select from '@radix-ui/react-select';
import { Plus, Edit, Trash2, Search, X, ChevronDown, Check } from 'lucide-react';

interface InventoryItem {
  id: number;
  no: string;
  namaItem: string;
  stok: number;
  harga: number;
  brand: string;
  kondisi: string;
}

const InventoryPage = () => {
  const [items, setItems] = useState<InventoryItem[]>([
    {
      id: 1,
      no: 'INV-001',
      namaItem: 'Laptop Dell XPS 13',
      stok: 15,
      harga: 18500000,
      brand: 'Dell',
      kondisi: 'baik'
    },
    {
      id: 2,
      no: 'INV-002',
      namaItem: 'Mouse Wireless Logitech',
      stok: 25,
      harga: 350000,
      brand: 'Logitech',
      kondisi: 'baik'
    },
    {
      id: 3,
      no: 'INV-003',
      namaItem: 'Keyboard Mechanical',
      stok: 8,
      harga: 750000,
      brand: 'Razer',
      kondisi: 'perlu perbaikan'
    },
    {
      id: 4,
      no: 'INV-004',
      namaItem: 'Monitor LG 24 inch',
      stok: 12,
      harga: 2500000,
      brand: 'LG',
      kondisi: 'baik'
    },
    {
      id: 5,
      no: 'INV-005',
      namaItem: 'Headset Gaming',
      stok: 3,
      harga: 1200000,
      brand: 'SteelSeries',
      kondisi: 'rusak'
    }
  ]);

  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [editingItem, setEditingItem] = useState<InventoryItem | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  
  const [formData, setFormData] = useState({
    no: '',
    namaItem: '',
    stok: '',
    harga: '',
    brand: '',
    kondisi: 'baik'
  });

  const kondisiOptions = [
    { value: 'baik', label: 'Baik' },
    { value: 'perlu perbaikan', label: 'Perlu Perbaikan' },
    { value: 'rusak', label: 'Rusak' }
  ];

  const kondisiColors = {
    'baik': 'bg-success-50 text-success-700 border-success-200',
    'perlu perbaikan': 'bg-warning-50 text-warning-700 border-warning-200',
    'rusak': 'bg-error-50 text-error-700 border-error-200'
  };

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0
    }).format(amount);
  };

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleSubmit = () => {
    // Basic validation
    if (!formData.no || !formData.namaItem || !formData.stok || !formData.harga || !formData.brand) {
      alert('Semua field harus diisi!');
      return;
    }
    
    if (editingItem) {
      setItems(prev => prev.map(item => 
        item.id === editingItem.id 
          ? { ...item, ...formData, stok: parseInt(formData.stok), harga: parseInt(formData.harga) }
          : item
      ));
    } else {
      const newItem: InventoryItem = {
        id: Date.now(),
        ...formData,
        stok: parseInt(formData.stok),
        harga: parseInt(formData.harga)
      };
      setItems(prev => [...prev, newItem]);
    }
    
    resetForm();
  };

  const resetForm = () => {
    setFormData({
      no: '',
      namaItem: '',
      stok: '',
      harga: '',
      brand: '',
      kondisi: 'baik'
    });
    setEditingItem(null);
    setIsDialogOpen(false);
  };

  const handleEdit = (item: InventoryItem) => {
    setEditingItem(item);
    setFormData({
      no: item.no,
      namaItem: item.namaItem,
      stok: item.stok.toString(),
      harga: item.harga.toString(),
      brand: item.brand,
      kondisi: item.kondisi
    });
    setIsDialogOpen(true);
  };

  const handleDelete = (id: number) => {
    if (window.confirm('Apakah Anda yakin ingin menghapus item ini?')) {
      setItems(prev => prev.filter(item => item.id !== id));
    }
  };

  const filteredItems = items.filter(item =>
    item.namaItem.toLowerCase().includes(searchTerm.toLowerCase()) ||
    item.brand.toLowerCase().includes(searchTerm.toLowerCase()) ||
    item.no.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="p-6 bg-gray-50 min-h-screen">
      <div className="bg-white rounded-xl shadow-theme-sm p-6">
        <div className="flex flex-col sm:flex-row gap-4 justify-between items-start sm:items-center mb-6">
          <div>
            <h1 className="text-2xl font-semibold text-gray-900 mb-1">
              Manajemen Inventory
            </h1>
            <p className="text-gray-600">
              Kelola dan pantau stok barang dalam inventory
            </p>
          </div>
          
          <Dialog.Root open={isDialogOpen} onOpenChange={setIsDialogOpen}>
            <Dialog.Trigger asChild>
              <button className="inline-flex items-center gap-2 px-4 py-2.5 bg-brand-500 text-white rounded-lg hover:bg-brand-600 transition-colors">
                <Plus className="w-4 h-4" />
                Tambah Item
              </button>
            </Dialog.Trigger>
            
            <Dialog.Portal>
              <Dialog.Overlay className="fixed inset-0 bg-black/50 z-50" />
              <Dialog.Content className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-white rounded-xl p-6 w-full max-w-md z-50 max-h-[90vh] overflow-y-auto">
                <div className="flex justify-between items-center mb-4">
                  <Dialog.Title className="text-lg font-semibold text-gray-900">
                    {editingItem ? 'Edit Item' : 'Tambah Item Baru'}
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
                      No Item
                    </label>
                    <input
                      type="text"
                      value={formData.no}
                      onChange={(e) => handleInputChange('no', e.target.value)}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-brand-500 focus:border-brand-500"
                      placeholder="INV-001"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Nama Item
                    </label>
                    <input
                      type="text"
                      value={formData.namaItem}
                      onChange={(e) => handleInputChange('namaItem', e.target.value)}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-brand-500 focus:border-brand-500"
                      placeholder="Masukkan nama item"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Stok
                    </label>
                    <input
                      type="number"
                      value={formData.stok}
                      onChange={(e) => handleInputChange('stok', e.target.value)}
                      min="0"
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-brand-500 focus:border-brand-500"
                      placeholder="0"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Harga
                    </label>
                    <input
                      type="number"
                      value={formData.harga}
                      onChange={(e) => handleInputChange('harga', e.target.value)}
                      min="0"
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-brand-500 focus:border-brand-500"
                      placeholder="0"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Brand
                    </label>
                    <input
                      type="text"
                      value={formData.brand}
                      onChange={(e) => handleInputChange('brand', e.target.value)}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-brand-500 focus:border-brand-500"
                      placeholder="Masukkan brand"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Kondisi
                    </label>
                    <Select.Root 
                      value={formData.kondisi} 
                      onValueChange={(value) => handleInputChange('kondisi', value)}
                    >
                      <Select.Trigger className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-brand-500 focus:border-brand-500 flex items-center justify-between bg-white">
                        <Select.Value />
                        <Select.Icon>
                          <ChevronDown className="w-4 h-4 text-gray-400" />
                        </Select.Icon>
                      </Select.Trigger>
                      
                      <Select.Portal>
                        <Select.Content className="bg-white border border-gray-200 rounded-lg shadow-lg z-50 overflow-hidden">
                          <Select.Viewport className="p-1">
                            {kondisiOptions.map(option => (
                              <Select.Item 
                                key={option.value} 
                                value={option.value}
                                className="px-3 py-2 text-sm cursor-pointer hover:bg-gray-100 rounded flex items-center justify-between outline-none"
                              >
                                <Select.ItemText>{option.label}</Select.ItemText>
                                <Select.ItemIndicator>
                                  <Check className="w-4 h-4 text-brand-500" />
                                </Select.ItemIndicator>
                              </Select.Item>
                            ))}
                          </Select.Viewport>
                        </Select.Content>
                      </Select.Portal>
                    </Select.Root>
                  </div>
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
                    onClick={handleSubmit}
                    className="flex-1 px-4 py-2.5 bg-brand-500 text-white rounded-lg hover:bg-brand-600 transition-colors"
                  >
                    {editingItem ? 'Simpan' : 'Tambah'}
                  </button>
                </div>
              </Dialog.Content>
            </Dialog.Portal>
          </Dialog.Root>
        </div>

        {/* Search Bar */}
        <div className="mb-6">
          <div className="relative max-w-md">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
            <input
              type="text"
              placeholder="Cari item, brand, atau nomor..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-brand-500 focus:border-brand-500 outline-none transition-colors"
            />
          </div>
        </div>

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-200">
                <th className="text-left py-3 px-4 font-medium text-gray-700">No</th>
                <th className="text-left py-3 px-4 font-medium text-gray-700">Nama Item</th>
                <th className="text-left py-3 px-4 font-medium text-gray-700">Stok</th>
                <th className="text-left py-3 px-4 font-medium text-gray-700">Harga</th>
                <th className="text-left py-3 px-4 font-medium text-gray-700">Brand</th>
                <th className="text-left py-3 px-4 font-medium text-gray-700">Kondisi</th>
                <th className="text-left py-3 px-4 font-medium text-gray-700">Aksi</th>
              </tr>
            </thead>
            <tbody>
              {filteredItems.map((item, index) => (
                <tr key={item.id} className="border-b border-gray-100 hover:bg-gray-50 transition-colors">
                  <td className="py-3 px-4">
                    <span className="px-2 py-1 bg-brand-50 text-brand-600 rounded text-sm font-medium">
                      {item.no}
                    </span>
                  </td>
                  <td className="py-3 px-4 text-gray-900 font-medium">{item.namaItem}</td>
                  <td className="py-3 px-4 text-gray-600">{item.stok}</td>
                  <td className="py-3 px-4 text-gray-900 font-medium">
                    {formatCurrency(item.harga)}
                  </td>
                  <td className="py-3 px-4 text-gray-600">{item.brand}</td>
                  <td className="py-3 px-4">
                    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border ${kondisiColors[item.kondisi]}`}>
                      {kondisiOptions.find(opt => opt.value === item.kondisi)?.label}
                    </span>
                  </td>
                  <td className="py-3 px-4">
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => handleEdit(item)}
                        className="inline-flex items-center justify-center w-8 h-8 text-brand-600 hover:text-brand-700 hover:bg-brand-50 rounded-lg transition-colors"
                      >
                        <Edit className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => handleDelete(item.id)}
                        className="inline-flex items-center justify-center w-8 h-8 text-error-600 hover:text-error-700 hover:bg-error-50 rounded-lg transition-colors"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {filteredItems.length === 0 && (
          <div className="text-center py-12">
            <p className="text-gray-500">Tidak ada item yang ditemukan</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default InventoryPage;