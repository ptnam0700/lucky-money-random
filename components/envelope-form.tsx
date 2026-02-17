'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

interface Envelope {
  id: string;
  amount: number;
  message: string;
  opened: boolean;
}

interface EnvelopeFormProps {
  onAddEnvelope: (envelope: Envelope) => void;
  envelopeCount: number;
}

export function EnvelopeForm({ onAddEnvelope, envelopeCount }: EnvelopeFormProps) {
  const [amount, setAmount] = useState('');
  const [message, setMessage] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!amount || !message) {
      alert('Vui lòng điền đầy đủ tất cả các trường');
      return;
    }

    const newEnvelope: Envelope = {
      id: `envelope-${Date.now()}`,
      amount: parseFloat(amount),
      message: message,
      opened: false,
    };

    onAddEnvelope(newEnvelope);
    setAmount('');
    setMessage('');
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4 p-6 bg-card rounded-xl shadow-lg border-2 border-primary">
      <div>
        <label className="block text-sm font-semibold text-primary mb-2">
          💰 Số Tiền (đ)
        </label>
        <Input
          type="number"
          step="1000"
          placeholder="Nhập số tiền..."
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          className="w-full border-2 border-secondary focus:border-primary"
        />
      </div>

      <div>
        <label className="block text-sm font-semibold text-primary mb-2">
          ✨ Lời Chúc May Mắn
        </label>
        <Input
          type="text"
          placeholder="Thêm lời chúc hoặc ước mong..."
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          maxLength={50}
          className="w-full border-2 border-secondary focus:border-primary"
        />
        <p className="text-xs text-muted-foreground mt-1">{message.length}/50 ký tự</p>
      </div>

      <Button
        type="submit"
        className="w-full bg-primary hover:bg-red-700 text-white font-bold py-3 rounded-lg transition-all transform hover:scale-105 active:scale-95"
      >
        Thêm Lì Xì ({envelopeCount})
      </Button>
    </form>
  );
}
