'use client';

import { EnvelopeCard } from './envelope-card';

interface Envelope {
  id: string;
  amount: number;
  message: string;
  opened: boolean;
}

interface EnvelopeGridProps {
  envelopes: Envelope[];
  onOpenEnvelope: (id: string) => void;
  gameStarted: boolean;
}

export function EnvelopeGrid({ envelopes, onOpenEnvelope, gameStarted }: EnvelopeGridProps) {
  if (!gameStarted || envelopes.length === 0) {
    return null;
  }

  return (
    <div className="w-full space-y-6 animate-in fade-in">
      <div className="text-center mb-8">
        <h2 className="text-3xl font-bold text-primary mb-2">🎊 Chọn Lì Xì May Mắn! 🎊</h2>
        <p className="text-lg text-amber-900 font-semibold">Nhấn vào lì xì để mở ra tài lộc!</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 auto-rows-max">
        {envelopes.map((envelope) => (
          <EnvelopeCard
            key={envelope.id}
            envelope={envelope}
            onOpen={onOpenEnvelope}
            isPickable={!envelope.opened}
          />
        ))}
      </div>

      <div className="flex justify-center gap-4 mt-8 pb-8">
        <div className="bg-white bg-opacity-70 rounded-full px-6 py-3 border-2 border-primary shadow-lg">
          <p className="text-center text-primary font-bold">
            Chưa Mở: <span className="text-2xl">{envelopes.filter(e => !e.opened).length}</span>
          </p>
        </div>
        <div className="bg-white bg-opacity-70 rounded-full px-6 py-3 border-2 border-accent shadow-lg">
          <p className="text-center text-accent-foreground font-bold">
            Tổng: <span className="text-2xl">{envelopes.reduce((sum, e) => sum + e.amount, 0).toLocaleString('vi-VN')} đ</span>
          </p>
        </div>
      </div>
    </div>
  );
}
