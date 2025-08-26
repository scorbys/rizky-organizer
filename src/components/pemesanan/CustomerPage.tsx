"use client"
import React, { useState } from 'react';
import { Trash2, Edit3, Plus, Search, Filter, Phone, MapPin, Calendar, Users, MoreVertical } from 'lucide-react';

// Interface untuk data customer
interface Customer {
  id: number;
  name: string;
  phone: string;
  address: string;
  registrationDate: string;
}

// Interface untuk form data
interface FormData {
  name: string;
  phone: string;
  address: string;
}

// Mock data untuk contoh
const mockCustomers: Customer[] = [
  {
    id: 1,
    name: "Ahmad Rizki",
    phone: "081234567890",
    address: "Jl. Merdeka No. 123, Jakarta Pusat",
    registrationDate: "2024-01-15",
  },
  {
    id: 2,
    name: "Siti Nurhaliza",
    phone: "081234567891",
    address: "Jl. Sudirman No. 456, Jakarta Selatan",
    registrationDate: "2024-02-20",
  },
  {
    id: 3,
    name: "Budi Santoso",
    phone: "081234567892",
    address: "Jl. Gatot Subroto No. 789, Jakarta Barat",
    registrationDate: "2024-03-10",
  },
  {
    id: 4,
    name: "Maria Gonzalez",
    phone: "081234567893",
    address: "Jl. Thamrin No. 321, Jakarta Pusat",
    registrationDate: "2024-03-25",
  },
  {
    id: 5,
    name: "Robert Johnson",
    phone: "081234567894",
    address: "Jl. Casablanca No. 654, Jakarta Selatan",
    registrationDate: "2024-04-05",
  }
];

const CustomerTable = () => {
  const [customers, setCustomers] = useState<Customer[]>(mockCustomers);
  const [searchTerm, setSearchTerm] = useState<string>('');
  const [showAddModal, setShowAddModal] = useState<boolean>(false);
  const [formData, setFormData] = useState<FormData>({
    name: '',
    phone: '',
    address: ''
  });
  
  const formatDate = (dateString: string): string => {
    return new Date(dateString).toLocaleDateString('id-ID', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  const handleEdit = (id: number): void => {
    console.log('Edit customer:', id);
    // Implementasi edit functionality
  };

  const handleDelete = (id: number): void => {
    if (window.confirm('Apakah Anda yakin ingin menghapus customer ini?')) {
      setCustomers(customers.filter(customer => customer.id !== id));
    }
  };

  const handleAddCustomer = (e: React.FormEvent<HTMLFormElement>): void => {
    e.preventDefault();
    if (formData.name && formData.phone && formData.address) {
      const newCustomer: Customer = {
        id: Math.max(...customers.map(c => c.id)) + 1,
        name: formData.name,
        phone: formData.phone,
        address: formData.address,
        registrationDate: new Date().toISOString().split('T')[0]
      };
      setCustomers([...customers, newCustomer]);
      setFormData({ name: '', phone: '', address: '' });
      setShowAddModal(false);
    }
  };

  const filteredCustomers: Customer[] = customers.filter(customer =>
    customer.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    customer.phone.includes(searchTerm) ||
    customer.address.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-white rounded-2xl border border-slate-200/60">
      <div className="w-full">
        {/* Modern Header Section */}
        <div className="bg-white/80 backdrop-blur-xl rounded-2xl border-b border-slate-200/60 px-8 py-6 shadow-sm">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="space-y-1">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-xl flex items-center justify-center">
                  <Users className="w-5 h-5 text-white" />
                </div>
                <div>
                  <h1 className="text-3xl font-bold bg-gradient-to-r from-slate-900 to-slate-700 bg-clip-text text-transparent">
                    Customer Management
                  </h1>
                  <p className="text-slate-600 mt-1">Kelola data customer dengan mudah dan efisien</p>
                </div>
              </div>
            </div>
            <button 
              onClick={() => setShowAddModal(true)}
              className="group relative overflow-hidden bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white px-6 py-3 rounded-2xl font-semibold transition-all duration-300 transform hover:scale-105 hover:shadow-lg hover:shadow-blue-500/25"
            >
              <div className="absolute inset-0 bg-white/20 transform -skew-x-12 -translate-x-full group-hover:translate-x-full transition-transform duration-700"></div>
              <div className="relative flex items-center gap-2">
                <Plus className="w-5 h-5" />
                Tambah Customer
              </div>
            </button>
          </div>
        </div>

        {/* Modern Stats Cards */}
        <div className="px-8 py-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            <div className="bg-gradient-to-br from-blue-50 to-blue-100/50 backdrop-blur-sm border border-blue-200/50 rounded-3xl p-6 hover:shadow-lg hover:shadow-blue-500/10 transition-all duration-300">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-blue-600 font-medium text-sm">Total Customer</p>
                  <p className="text-3xl font-bold text-blue-900 mt-1">{customers.length}</p>
                </div>
                <div className="w-12 h-12 bg-blue-500 rounded-2xl flex items-center justify-center">
                  <Users className="w-6 h-6 text-white" />
                </div>
              </div>
            </div>
            
            <div className="bg-gradient-to-br from-emerald-50 to-emerald-100/50 backdrop-blur-sm border border-emerald-200/50 rounded-3xl p-6 hover:shadow-lg hover:shadow-emerald-500/10 transition-all duration-300">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-emerald-600 font-medium text-sm">Customer Baru</p>
                  <p className="text-3xl font-bold text-emerald-900 mt-1">12</p>
                </div>
                <div className="w-12 h-12 bg-emerald-500 rounded-2xl flex items-center justify-center">
                  <Calendar className="w-6 h-6 text-white" />
                </div>
              </div>
            </div>
            
            <div className="bg-gradient-to-br from-purple-50 to-purple-100/50 backdrop-blur-sm border border-purple-200/50 rounded-3xl p-6 hover:shadow-lg hover:shadow-purple-500/10 transition-all duration-300">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-purple-600 font-medium text-sm">Customer Aktif</p>
                  <p className="text-3xl font-bold text-purple-900 mt-1">{filteredCustomers.length}</p>
                </div>
                <div className="w-12 h-12 bg-purple-500 rounded-2xl flex items-center justify-center">
                  <Phone className="w-6 h-6 text-white" />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Modern Search Section */}
        <div className="px-8 pb-6">
          <div className="bg-white/70 backdrop-blur-xl border border-slate-200/60 rounded-3xl p-6 shadow-xl shadow-slate-900/5">
            <div className="flex flex-col lg:flex-row gap-4">
              <div className="relative flex-1">
                <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-slate-400 w-5 h-5" />
                <input
                  type="text"
                  placeholder="Cari customer berdasarkan nama, nomor HP, atau alamat..."
                  className="w-full pl-12 pr-6 py-4 bg-slate-50/50 border border-slate-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500/50 focus:bg-white transition-all duration-300"
                  value={searchTerm}
                  onChange={(e: React.ChangeEvent<HTMLInputElement>) => setSearchTerm(e.target.value)}
                />
              </div>
              <button className="inline-flex items-center gap-3 bg-slate-100 hover:bg-slate-200 text-slate-700 px-6 py-4 rounded-2xl font-medium transition-all duration-300 hover:shadow-md">
                <Filter className="w-5 h-5" />
                Filter Data
              </button>
            </div>
          </div>
        </div>

        {/* Modern Table Section */}
        <div className="px-8 pb-8">
          <div className="bg-white/70 backdrop-blur-xl border border-slate-200/60 rounded-3xl overflow-hidden shadow-xl shadow-slate-900/5">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="bg-gradient-to-r from-slate-50 to-slate-100/80 border-b border-slate-200/60">
                    <th className="text-left py-6 px-8 font-semibold text-slate-700 text-sm tracking-wide">
                      #
                    </th>
                    <th className="text-left py-6 px-8 font-semibold text-slate-700 text-sm tracking-wide">
                      Customer Info
                    </th>
                    <th className="text-left py-6 px-8 font-semibold text-slate-700 text-sm tracking-wide">
                      Contact
                    </th>
                    <th className="text-left py-6 px-8 font-semibold text-slate-700 text-sm tracking-wide">
                      Lokasi
                    </th>
                    <th className="text-left py-6 px-8 font-semibold text-slate-700 text-sm tracking-wide">
                      Terdaftar
                    </th>
                    <th className="text-left py-6 px-8 font-semibold text-slate-700 text-sm tracking-wide">
                      Actions
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200/60">
                  {filteredCustomers.length === 0 ? (
                    <tr>
                      <td colSpan={6} className="text-center py-16 text-slate-500">
                        <div className="flex flex-col items-center space-y-4">
                          <div className="w-20 h-20 bg-slate-100 rounded-full flex items-center justify-center">
                            <Search className="w-10 h-10 text-slate-400" />
                          </div>
                          <div>
                            <p className="text-xl font-semibold text-slate-600">Tidak ada data ditemukan</p>
                            <p className="text-sm text-slate-500 mt-1">Coba ubah kata kunci pencarian Anda</p>
                          </div>
                        </div>
                      </td>
                    </tr>
                  ) : (
                    filteredCustomers.map((customer, index) => (
                      <tr 
                        key={customer.id} 
                        className="group hover:bg-slate-50/50 transition-all duration-200 hover:shadow-sm"
                      >
                        <td className="py-6 px-8">
                          <div className="w-8 h-8 text-slate-600 bg-white border border-slate-300 rounded-xl flex items-center justify-center font-bold text-sm">
                            {index + 1}
                          </div>
                        </td>
                        <td className="py-6 px-8">
                          <div className="flex items-center space-x-4">
                            <div>
                              <p className="font-semibold text-slate-900 text-base">
                                {customer.name}
                              </p>
                            </div>
                          </div>
                        </td>
                        <td className="py-6 px-8">
                          <div className="flex items-center space-x-2 bg-slate-50 rounded-xl px-3 py-2 w-fit">
                            <Phone className="w-4 h-4 text-slate-500" />
                            <span className="text-slate-700 font-medium text-sm">{customer.phone}</span>
                          </div>
                        </td>
                        <td className="py-6 px-8">
                          <div className="flex items-start space-x-2 max-w-xs">
                            <MapPin className="w-4 h-4 text-slate-500 mt-0.5 flex-shrink-0" />
                            <span className="text-slate-700 text-sm leading-relaxed" title={customer.address}>
                              {customer.address}
                            </span>
                          </div>
                        </td>
                        <td className="py-6 px-8">
                          <div className="flex items-center space-x-2 bg-gradient-to-r from-emerald-50 to-emerald-100 rounded-xl px-3 py-2 w-fit">
                            <Calendar className="w-4 h-4 text-emerald-600" />
                            <span className="text-emerald-700 font-medium text-sm">
                              {formatDate(customer.registrationDate)}
                            </span>
                          </div>
                        </td>
                        <td className="py-6 px-8">
                          <div className="flex items-center space-x-2">
                            <button
                              onClick={() => handleEdit(customer.id)}
                              className="group/btn w-10 h-10 bg-blue-50 hover:bg-blue-100 text-blue-600 rounded-xl transition-all duration-200 flex items-center justify-center hover:shadow-md hover:scale-105"
                              title="Edit Customer"
                            >
                              <Edit3 className="w-4 h-4 group-hover/btn:scale-110 transition-transform duration-200" />
                            </button>
                            <button
                              onClick={() => handleDelete(customer.id)}
                              className="group/btn w-10 h-10 bg-red-50 hover:bg-red-100 text-red-600 rounded-xl transition-all duration-200 flex items-center justify-center hover:shadow-md hover:scale-105"
                              title="Hapus Customer"
                            >
                              <Trash2 className="w-4 h-4 group-hover/btn:scale-110 transition-transform duration-200" />
                            </button>
                            <button
                              className="group/btn w-10 h-10 bg-slate-50 hover:bg-slate-100 text-slate-600 rounded-xl transition-all duration-200 flex items-center justify-center hover:shadow-md hover:scale-105"
                              title="More Options"
                            >
                              <MoreVertical className="w-4 h-4 group-hover/btn:scale-110 transition-transform duration-200" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
            
            {/* Modern Footer/Pagination */}
            <div className="bg-gradient-to-r from-slate-50/80 to-slate-100/80 px-8 py-6 border-t border-slate-200/60">
              <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
                <p className="text-slate-600 font-medium">
                  Menampilkan <span className="font-bold text-slate-900">{filteredCustomers.length}</span> dari <span className="font-bold text-slate-900">{customers.length}</span> customer
                </p>
                <div className="flex items-center space-x-2">
                  <button className="px-4 py-2 text-sm font-medium text-slate-600 bg-white border border-slate-300 rounded-xl hover:bg-slate-50 hover:shadow-md transition-all duration-200">
                    Previous
                  </button>
                  <div className="px-4 py-2 text-sm font-bold text-slate-600 bg-white border border-slate-300 rounded-xl hover:bg-slate-50 hover:shadow-md transition-all duration-200">
                    1
                  </div>
                  <button className="px-4 py-2 text-sm font-medium text-slate-600 bg-white border border-slate-300 rounded-xl hover:bg-slate-50 hover:shadow-md transition-all duration-200">
                    Next
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Ultra Modern Modal */}
        {showAddModal && (
          <>
            {/* Animated Backdrop */}
            <div 
              className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 animate-in fade-in duration-200"
              onClick={() => setShowAddModal(false)}
            />
            
            {/* Modal Content */}
            <div className="fixed inset-0 flex items-center justify-center p-4 z-50 pointer-events-none">
              <div 
                className="bg-white/95 backdrop-blur-xl rounded-3xl shadow-2xl w-full max-w-md pointer-events-auto border border-white/20 animate-in zoom-in-95 duration-300"
                onClick={(e) => e.stopPropagation()}
              >
                <div className="p-8">
                  <div className="flex items-center justify-between mb-8">
                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-2xl flex items-center justify-center">
                        <Plus className="w-5 h-5 text-white" />
                      </div>
                      <div>
                        <h2 className="text-2xl font-bold text-slate-900">Tambah Customer</h2>
                        <p className="text-slate-600 text-sm">Masukkan informasi customer baru</p>
                      </div>
                    </div>
                    <button 
                      onClick={() => setShowAddModal(false)}
                      className="w-10 h-10 bg-slate-100 hover:bg-slate-200 rounded-2xl flex items-center justify-center transition-all duration-200 hover:rotate-90"
                    >
                      <svg className="w-5 h-5 text-slate-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                      </svg>
                    </button>
                  </div>
                  
                  <form onSubmit={handleAddCustomer} className="space-y-6">
                    <div className="space-y-2">
                      <label className="block text-sm font-semibold text-slate-700">
                        Nama Customer *
                      </label>
                      <input
                        type="text"
                        required
                        value={formData.name}
                        onChange={(e: React.ChangeEvent<HTMLInputElement>) => setFormData({...formData, name: e.target.value})}
                        className="w-full px-4 py-4 bg-slate-50/50 border border-slate-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500/50 focus:bg-white transition-all duration-300"
                        placeholder="Masukkan nama lengkap customer"
                      />
                    </div>
                    
                    <div className="space-y-2">
                      <label className="block text-sm font-semibold text-slate-700">
                        Nomor HP *
                      </label>
                      <input
                        type="tel"
                        required
                        value={formData.phone}
                        onChange={(e: React.ChangeEvent<HTMLInputElement>) => setFormData({...formData, phone: e.target.value})}
                        className="w-full px-4 py-4 bg-slate-50/50 border border-slate-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500/50 focus:bg-white transition-all duration-300"
                        placeholder="08xxxxxxxxxx"
                      />
                    </div>
                    
                    <div className="space-y-2">
                      <label className="block text-sm font-semibold text-slate-700">
                        Alamat Lengkap *
                      </label>
                      <textarea
                        required
                        rows={4}
                        value={formData.address}
                        onChange={(e: React.ChangeEvent<HTMLTextAreaElement>) => setFormData({...formData, address: e.target.value})}
                        className="w-full px-4 py-4 bg-slate-50/50 border border-slate-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500/50 focus:bg-white transition-all duration-300 resize-none"
                        placeholder="Masukkan alamat lengkap customer"
                      />
                    </div>
                    
                    <div className="flex space-x-4 pt-6">
                      <button
                        type="button"
                        onClick={() => setShowAddModal(false)}
                        className="flex-1 px-6 py-4 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-2xl font-semibold transition-all duration-200 hover:shadow-md"
                      >
                        Batal
                      </button>
                      <button
                        type="submit"
                        className="flex-1 px-6 py-4 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white rounded-2xl font-semibold transition-all duration-200 hover:shadow-lg hover:shadow-blue-500/25 transform hover:scale-105"
                      >
                        Simpan Customer
                      </button>
                    </div>
                  </form>
                </div>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default CustomerTable;