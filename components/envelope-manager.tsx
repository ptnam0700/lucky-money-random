'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

export interface Envelope {
  id: string;
  amount: number;
  message: string;
}

interface EnvelopeManagerProps {
  envelopes: Envelope[];
  onAdd: (envelope: Envelope) => void;
  onUpdate: (id: string, envelope: Envelope) => void;
  onDelete: (id: string) => void;
  onClose: () => void;
}

export default function EnvelopeManager({
  envelopes,
  onAdd,
  onUpdate,
  onDelete,
  onClose,
}: EnvelopeManagerProps) {
  const [isAdding, setIsAdding] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [formData, setFormData] = useState({ amount: '', message: '' });

  const handleAddClick = () => {
    setIsAdding(true);
    setFormData({ amount: '', message: '' });
    setEditingId(null);
  };

  const handleEditClick = (envelope: Envelope) => {
    setEditingId(envelope.id);
    setFormData({ amount: envelope.amount.toString(), message: envelope.message });
    setIsAdding(false);
  };

  const handleSave = () => {
    if (!formData.amount || !formData.message) {
      alert('Vui lòng điền đầy đủ tất cả các trường');
      return;
    }

    const amount = parseInt(formData.amount);
    if (isNaN(amount) || amount <= 0) {
      alert('Số tiền phải là số dương');
      return;
    }

    if (editingId) {
      onUpdate(editingId, {
        id: editingId,
        amount,
        message: formData.message,
      });
    } else {
      onAdd({
        id: Date.now().toString(),
        amount,
        message: formData.message,
      });
    }

    setFormData({ amount: '', message: '' });
    setEditingId(null);
    setIsAdding(false);
  };

  const handleCancel = () => {
    setFormData({ amount: '', message: '' });
    setEditingId(null);
    setIsAdding(false);
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="bg-gradient-to-r from-red-600 to-orange-600 px-6 py-4 flex justify-between items-center sticky top-0 z-10">
          <h2 className="text-2xl font-bold text-white">Quản Lý Lì Xì</h2>
          <button
            onClick={onClose}
            className="text-white hover:bg-white hover:bg-opacity-20 rounded-lg p-2 transition-colors"
          >
            ✕
          </button>
        </div>

        <div className="p-6 space-y-4">
          {/* Form for adding/editing */}
          {(isAdding || editingId) && (
            <div className="bg-gradient-to-br from-yellow-50 to-orange-50 rounded-xl p-4 border-2 border-yellow-200 space-y-3">
              <div>
                <label className="block text-sm font-bold text-gray-800 mb-2">
                  Số Tiền (đ)
                </label>
                <Input
                  type="number"
                  step="1000"
                  placeholder="Nhập số tiền..."
                  value={formData.amount}
                  onChange={(e) =>
                    setFormData({ ...formData, amount: e.target.value })
                  }
                  className="w-full border-2 border-yellow-300 focus:border-red-500 text-gray-800"
                />
              </div>

              <div>
                <label className="block text-sm font-bold text-gray-800 mb-2">
                  Lời Chúc
                </label>
                <Input
                  type="text"
                  placeholder="Thêm lời chúc..."
                  value={formData.message}
                  onChange={(e) =>
                    setFormData({ ...formData, message: e.target.value })
                  }
                  maxLength={50}
                  className="w-full border-2 border-yellow-300 focus:border-red-500 text-gray-800"
                />
                <p className="text-xs text-gray-600 mt-1">
                  {formData.message.length}/50 ký tự
                </p>
              </div>

              <div className="flex gap-2 justify-end">
                <Button
                  onClick={handleCancel}
                  className="bg-gray-300 hover:bg-gray-400 text-gray-800 font-bold py-2 px-4 rounded-lg"
                >
                  Hủy
                </Button>
                <Button
                  onClick={handleSave}
                  className="bg-green-600 hover:bg-green-700 text-white font-bold py-2 px-4 rounded-lg"
                >
                  {editingId ? 'Cập Nhật' : 'Thêm'}
                </Button>
              </div>
            </div>
          )}

          {/* Add button */}
          {!isAdding && !editingId && (
            <Button
              onClick={handleAddClick}
              className="w-full bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 text-white font-bold py-3 rounded-lg"
            >
              + Thêm Lì Xì Mới
            </Button>
          )}

          {/* Envelopes list */}
          {envelopes.length > 0 ? (
            <div className="space-y-2">
              <p className="font-bold text-gray-800 text-sm">
                Danh Sách Lì Xì ({envelopes.length})
              </p>
              {envelopes.map((envelope) => (
                <div
                  key={envelope.id}
                  className="flex items-center justify-between p-3 bg-gradient-to-r from-red-50 to-orange-50 rounded-lg border-2 border-red-200 hover:border-red-400 transition-colors"
                >
                  <div className="flex-1">
                    <p className="font-bold text-red-600">
                      {envelope.amount.toLocaleString('vi-VN')} đ
                    </p>
                    <p className="text-sm text-gray-700">"{envelope.message}"</p>
                  </div>
                  <div className="flex gap-2 ml-4">
                    <Button
                      onClick={() => handleEditClick(envelope)}
                      className="bg-blue-500 hover:bg-blue-600 text-white font-bold py-1 px-3 text-sm rounded"
                    >
                      Sửa
                    </Button>
                    <Button
                      onClick={() => {
                        if (confirm('Bạn có chắc muốn xóa lì xì này?')) {
                          onDelete(envelope.id);
                        }
                      }}
                      className="bg-red-500 hover:bg-red-600 text-white font-bold py-1 px-3 text-sm rounded"
                    >
                      Xóa
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-8 bg-gray-50 rounded-lg border-2 border-dashed border-gray-300">
              <p className="text-gray-600 font-semibold">Chưa có lì xì nào</p>
            </div>
          )}

          {/* Stats */}
          {envelopes.length > 0 && (
            <div className="bg-gradient-to-r from-yellow-100 to-orange-100 rounded-lg p-4 border-2 border-yellow-300">
              <p className="text-center font-bold text-gray-800">
                Tổng Tiền: {envelopes.reduce((sum, e) => sum + e.amount, 0).toLocaleString('vi-VN')} đ
              </p>
            </div>
          )}

          {/* Close button */}
          <Button
            onClick={onClose}
            className="w-full bg-gradient-to-r from-red-600 to-red-700 hover:from-red-700 hover:to-red-800 text-white font-bold py-3 rounded-lg"
          >
            Đóng
          </Button>
        </div>
      </div>
    </div>
  );
}
