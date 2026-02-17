'use client';

import { useEffect, useState } from 'react';
import AnimatedEnvelope from '@/components/animated-envelope';
import SparkleExplosion from '@/components/sparkle-explosion';
import MoneyDisplay from '@/components/money-display';
import GoldenHorse from '@/components/golden-horse';
import ParticleBackground from '@/components/particle-background';
import Fireworks from '@/components/fireworks';
import EnvelopeManager, { type Envelope } from '@/components/envelope-manager';
import { Button } from '@/components/ui/button';

interface WinRecord {
  amount: number;
  message: string;
  timestamp: number;
}

const LUCKY_MESSAGES = [
  'Chúc bạn may mắn!',
  'Tài lộc đến với bạn!',
  'Năm mới tươi sáng!',
  'Vạn sự như ý!',
  'Tình yêu và hạnh phúc!',
  'Sức khỏe và giàu có!',
  'Con ngựa chạy vào nhà bạn!',
  'Năm tuổi ngựa thành công!',
  'Lộc lớn đến năm nay!',
  'Chiếc lì xì vàng!',
  'Tài vận hanh thông!',
  'Phát tài phát lộc!',
];

const DEFAULT_CUSTOM_ENVELOPES = [
  { amount: 66000, message: 'Song lộc' },
  { amount: 68000, message: 'Lộc phát' },
  { amount: 86000, message: 'Phát lộc' },
  { amount: 88000, message: 'Song phát' },
  { amount: 99000, message: 'Trường cửu' },
  { amount: 168000, message: 'Nhất lộc phát' },
  { amount: 188000, message: 'Nhất phát phát' },
  { amount: 200000, message: 'Song hỷ' },
  { amount: 268000, message: 'Mãi lộc phát' },
  { amount: 368000, message: 'Tài lộc phát' },
  { amount: 888000, message: 'Phát mãi không dừng' },
  { amount: 226000, message: 'Mãi lộc (ngựa phi tới lộc)' },
  { amount: 686000, message: 'Lộc phát lộc' },
  { amount: 999999, message: 'Mã đáo thành công, bền vững dài lâu' },
];

const createDefaultCustomEnvelopes = (): Envelope[] =>
  DEFAULT_CUSTOM_ENVELOPES.map((envelope, index) => ({
    id: `default-${index + 1}`,
    amount: envelope.amount,
    message: envelope.message,
  }));

export default function Home() {
  const [isAnimating, setIsAnimating] = useState(false);
  const [showSparkle, setShowSparkle] = useState(false);
  const [showMoney, setShowMoney] = useState(false);
  const [showHorse, setShowHorse] = useState(false);
  const [showFireworks, setShowFireworks] = useState(false);
  const [currentWin, setCurrentWin] = useState({ amount: 0, message: '' });
  const [totalMoney, setTotalMoney] = useState(0);
  const [winHistory, setWinHistory] = useState<WinRecord[]>([]);
  const [attemptCount, setAttemptCount] = useState(0);
  const [customEnvelopes, setCustomEnvelopes] = useState<Envelope[]>(() => createDefaultCustomEnvelopes());
  const [showManager, setShowManager] = useState(false);
  const [useCustomEnvelopes, setUseCustomEnvelopes] = useState(false);
  const [showEnvelope, setShowEnvelope] = useState(true);
  const [showPickAgain, setShowPickAgain] = useState(false);

  // Load saved data
  useEffect(() => {
    const saved = localStorage.getItem('lny-lucky-money');
    if (saved) {
      const data = JSON.parse(saved);
      setTotalMoney(data.totalMoney || 0);
      setWinHistory(data.winHistory || []);
      setAttemptCount(data.attemptCount || 0);
      setCustomEnvelopes(
        Array.isArray(data.customEnvelopes) && data.customEnvelopes.length > 0
          ? data.customEnvelopes
          : createDefaultCustomEnvelopes()
      );
      setUseCustomEnvelopes(data.useCustomEnvelopes || false);
    }
  }, []);

  // Save data whenever it changes
  useEffect(() => {
    localStorage.setItem(
      'lny-lucky-money',
      JSON.stringify({
        totalMoney,
        winHistory,
        attemptCount,
        customEnvelopes,
        useCustomEnvelopes,
      })
    );
  }, [totalMoney, winHistory, attemptCount, customEnvelopes, useCustomEnvelopes]);

  const generateRandomAmount = () => {
    // Varied amounts with some lucky numbers (8, 18, 28, 88, 888, etc.)
    const luckySuffixes = [8, 18, 28, 38, 48, 58, 68, 78, 88, 98];
    const baseTens = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 20, 30, 40, 50, 60, 70, 80];

    // 70% normal amounts, 25% with lucky 8 suffix, 5% jackpot
    const rand = Math.random();

    if (rand < 0.05) {
      // 5% chance for big jackpot (50,000 - 999,888)
      return (50 + Math.floor(Math.random() * 95)) * 10000 + luckySuffixes[Math.floor(Math.random() * luckySuffixes.length)];
    } else if (rand < 0.30) {
      // 25% chance for lucky number with 8
      const base = (baseTens[Math.floor(Math.random() * baseTens.length)] * 1000);
      return base + luckySuffixes[Math.floor(Math.random() * luckySuffixes.length)];
    } else {
      // Normal amounts
      return (Math.floor(Math.random() * 50) + 5) * 1000 + Math.floor(Math.random() * 100) * 10;
    }
  };

  const handleEnvelopeOpen = async () => {
    if (isAnimating || !showEnvelope) return;

    // Clear previous result when user starts another round ("Again")
    setShowMoney(false);
    setCurrentWin({ amount: 0, message: '' });
    setShowPickAgain(false);

    setIsAnimating(true);
    setAttemptCount(prev => prev + 1);

    // Generate win
    let amount: number;
    let message: string;

    if (useCustomEnvelopes && customEnvelopes.length > 0) {
      // Use custom envelopes
      const randomEnvelope = customEnvelopes[Math.floor(Math.random() * customEnvelopes.length)];
      amount = randomEnvelope.amount;
      message = randomEnvelope.message;
    } else {
      // Use random generation
      amount = generateRandomAmount();
      message = LUCKY_MESSAGES[Math.floor(Math.random() * LUCKY_MESSAGES.length)];
    }

    setCurrentWin({ amount, message });

    // Timeline of animations
    // 0ms - start
    // 600ms - envelope done shaking
    await new Promise(resolve => setTimeout(resolve, 600));

    // Trigger sparkle
    setShowSparkle(true);
    await new Promise(resolve => setTimeout(resolve, 100));

    // Show money
    setShowMoney(true);
    setShowEnvelope(false);
    setShowPickAgain(true);

    // Check for jackpot (10% chance for dramatic effect)
    const isJackpot = Math.random() < 0.1;
    if (isJackpot) {
      setShowHorse(true);
      await new Promise(resolve => setTimeout(resolve, 500));
    }

    // Check for big win fireworks (if amount > 50,000)
    if (amount > 50000) {
      setShowFireworks(true);
    }

    // Update stats
    setTotalMoney(prev => prev + amount);
    setWinHistory(prev => [
      {
        amount,
        message,
        timestamp: Date.now(),
      },
      ...prev.slice(0, 19), // Keep last 20 wins
    ]);

    setIsAnimating(false);
    setShowSparkle(false);
    setShowHorse(false);
    setShowFireworks(false);
  };

  const handlePickAgain = () => {
    setShowMoney(false);
    setCurrentWin({ amount: 0, message: '' });
    setShowSparkle(false);
    setShowHorse(false);
    setShowFireworks(false);
    setShowPickAgain(false);
    setShowEnvelope(true);
  };

  const resetStats = () => {
    setTotalMoney(0);
    setWinHistory([]);
    setAttemptCount(0);
  };

  const handleAddEnvelope = (envelope: Envelope) => {
    setCustomEnvelopes([...customEnvelopes, envelope]);
  };

  const handleUpdateEnvelope = (id: string, envelope: Envelope) => {
    setCustomEnvelopes(customEnvelopes.map(e => e.id === id ? envelope : e));
  };

  const handleDeleteEnvelope = (id: string) => {
    setCustomEnvelopes(customEnvelopes.filter(e => e.id !== id));
  };

  return (
    <main className="relative w-full min-h-screen bg-gradient-to-br from-yellow-100 via-orange-50 to-red-100 overflow-hidden">
      {/* Background effects */}
      <ParticleBackground />
      <SparkleExplosion trigger={showSparkle} />
      <MoneyDisplay amount={currentWin.amount} message={currentWin.message} isVisible={showMoney} />
      <GoldenHorse trigger={showHorse} />
      <Fireworks trigger={showFireworks} count={1} />

      {/* Header */}
      <div className="fixed top-0 left-0 right-0 z-20 bg-gradient-to-b from-red-600 to-transparent pt-4 pb-6">
        <div className="text-center mb-3">
          <h1 className="text-3xl sm:text-4xl font-black text-white glow-gold mb-1">
            🧧 Year of The Horse 🧧
          </h1>
          <p className="text-yellow-100 font-bold text-sm sm:text-base">
            Lucky Money Generator - Máy Phát Tài Lộc
          </p>
        </div>
        
        {/* Manager button in header */}
        <div className="flex justify-center gap-2 px-4">
          <Button
            onClick={() => setShowManager(true)}
            className="glow-button bg-gradient-to-r from-yellow-400 to-yellow-500 hover:from-yellow-500 hover:to-yellow-600 text-gray-900 font-bold py-2 px-4 rounded-lg text-sm"
          >
            ⚙️ Settings
          </Button>
          {customEnvelopes.length > 0 && (
            <Button
              onClick={() => setUseCustomEnvelopes(!useCustomEnvelopes)}
              className={`font-bold py-2 px-4 rounded-lg text-sm transition-all ${
                useCustomEnvelopes
                  ? 'bg-green-500 hover:bg-green-600 text-white'
                  : 'bg-gray-400 hover:bg-gray-500 text-white'
              }`}
            >
              {useCustomEnvelopes ? '✓ Use Custom' : 'Random'}
            </Button>
          )}
        </div>
      </div>

      {/* Main action in center */}
      {showEnvelope && (
        <AnimatedEnvelope onOpen={handleEnvelopeOpen} isAnimating={isAnimating} />
      )}
      {showPickAgain && (
        <button
          type="button"
            onClick={handlePickAgain}
          aria-label="Pick again"
          className="fixed inset-0 z-10 cursor-pointer"
        />
      )}

      {/* Bottom stats panel */}
      <div className="fixed bottom-0 left-0 right-0 z-20 bg-gradient-to-t from-red-700 via-red-600 to-transparent pt-6 pb-4">
        <div className="max-w-4xl mx-auto px-4">
          <div className="grid grid-cols-3 gap-2 sm:gap-4 mb-4">
            {/* Total money */}
            <div className="bg-white bg-opacity-30 backdrop-blur rounded-xl p-3 sm:p-4 text-center border border-yellow-300 border-opacity-50">
              <div className="text-xs sm:text-sm text-gray-800 font-bold mb-1">Tổng Tài Lộc</div>
              <div className="text-xl sm:text-2xl font-black text-yellow-500" style={{
                textShadow: '1px 1px 2px rgba(0, 0, 0, 0.3)'
              }}>
                {totalMoney.toLocaleString('vi-VN')}
              </div>
              <div className="text-xs text-gray-800 font-semibold">đ</div>
            </div>

            {/* Attempt count */}
            <div className="bg-white bg-opacity-30 backdrop-blur rounded-xl p-3 sm:p-4 text-center border border-yellow-300 border-opacity-50">
              <div className="text-xs sm:text-sm text-gray-800 font-bold mb-1">Lần Mở</div>
              <div className="text-xl sm:text-2xl font-black text-yellow-500" style={{
                textShadow: '1px 1px 2px rgba(0, 0, 0, 0.3)'
              }}>
                {attemptCount}
              </div>
              <div className="text-xs text-gray-800 font-semibold">lần</div>
            </div>

            {/* Average win */}
            <div className="bg-white bg-opacity-30 backdrop-blur rounded-xl p-3 sm:p-4 text-center border border-yellow-300 border-opacity-50">
              <div className="text-xs sm:text-sm text-gray-800 font-bold mb-1">Trung Bình</div>
              <div className="text-xl sm:text-2xl font-black text-yellow-500" style={{
                textShadow: '1px 1px 2px rgba(0, 0, 0, 0.3)'
              }}>
                {attemptCount > 0 ? (totalMoney / attemptCount).toLocaleString('vi-VN', { maximumFractionDigits: 0 }) : '0'}
              </div>
              <div className="text-xs text-gray-800 font-semibold">đ</div>
            </div>
          </div>

          {/* Recent wins */}
          {winHistory.length > 0 && (
            <div className="bg-white bg-opacity-20 backdrop-blur rounded-lg p-3 mb-3 border border-yellow-300 border-opacity-40 max-h-20 sm:max-h-24 overflow-y-auto">
              <p className="text-xs sm:text-sm text-gray-800 font-bold mb-2">Lần Mở Gần Đây:</p>
              <div className="space-y-1 text-xs sm:text-sm">
                {winHistory.slice(0, 3).map((win, i) => (
                  <div key={i} className="text-gray-900 flex justify-between">
                    <span>{win.message}</span>
                    <span className="font-bold text-yellow-600 ml-2">
                      {win.amount.toLocaleString('vi-VN')} đ
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Action buttons */}
          <div className="flex gap-2 justify-center">
            <Button
              onClick={resetStats}
              className="glow-button bg-gradient-to-r from-orange-500 to-red-600 hover:from-orange-600 hover:to-red-700 text-white font-bold py-2 px-4 sm:py-3 sm:px-6 rounded-lg text-sm sm:text-base transition-all"
            >
              🔄 Xóa Dữ Liệu
            </Button>
            <Button
              className="glow-button bg-gradient-to-r from-yellow-400 to-yellow-500 hover:from-yellow-500 hover:to-yellow-600 text-yellow-900 font-bold py-2 px-4 sm:py-3 sm:px-6 rounded-lg text-sm sm:text-base transition-all"
              disabled={isAnimating}
            >
              ✨ Chia Sẻ
            </Button>
          </div>
        </div>
      </div>

      {/* Year of the Horse decoration */}
      <div className="fixed top-20 left-4 sm:left-8 text-4xl sm:text-5xl opacity-30 pointer-events-none animate-float">
        🐴
      </div>
      <div className="fixed top-24 right-4 sm:right-8 text-4xl sm:text-5xl opacity-30 pointer-events-none animate-float" style={{ animationDelay: '0.5s' }}>
        🐴
      </div>

      {/* Envelope Manager Modal */}
      {showManager && (
        <EnvelopeManager
          envelopes={customEnvelopes}
          onAdd={handleAddEnvelope}
          onUpdate={handleUpdateEnvelope}
          onDelete={handleDeleteEnvelope}
          onClose={() => setShowManager(false)}
        />
      )}
    </main>
  );
}
