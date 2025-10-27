import { useState, useEffect, useRef } from 'react';
import { X, Sparkles } from 'lucide-react';
import type { Case, NFTItem } from '../lib/supabase';

interface CaseOpeningModalProps {
  case_: Case;
  nftItems: NFTItem[];
  onClose: () => void;
}

const rarityColors = {
  common: '#9ca3af',
  rare: '#3b82f6',
  epic: '#a855f7',
  legendary: '#f59e0b'
};

export default function CaseOpeningModal({ case_, nftItems, onClose }: CaseOpeningModalProps) {
  const [isSpinning, setIsSpinning] = useState(false);
  const [wonItem, setWonItem] = useState<NFTItem | null>(null);
  const [showResult, setShowResult] = useState(false);
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  const selectRandomItem = (): NFTItem => {
    const random = Math.random() * 100;
    let cumulative = 0;

    for (const item of nftItems) {
      cumulative += item.drop_chance;
      if (random <= cumulative) {
        return item;
      }
    }

    return nftItems[nftItems.length - 1];
  };

  const handleOpen = () => {
    if (isSpinning) return;

    setIsSpinning(true);
    setShowResult(false);

    const selected = selectRandomItem();
    const duplicatedItems = Array(50).fill(null).flatMap(() => [...nftItems]);
    const winningIndex = Math.floor(duplicatedItems.length * 0.7);
    duplicatedItems[winningIndex] = selected;

    if (scrollContainerRef.current) {
      const itemWidth = 200;
      const finalPosition = winningIndex * itemWidth - (scrollContainerRef.current.offsetWidth / 2) + (itemWidth / 2);

      scrollContainerRef.current.style.transition = 'none';
      scrollContainerRef.current.style.transform = 'translateX(0px)';

      setTimeout(() => {
        if (scrollContainerRef.current) {
          scrollContainerRef.current.style.transition = 'transform 5s cubic-bezier(0.17, 0.67, 0.12, 0.99)';
          scrollContainerRef.current.style.transform = `translateX(-${finalPosition}px)`;
        }
      }, 50);

      setTimeout(() => {
        setWonItem(selected);
        setIsSpinning(false);
        setShowResult(true);
      }, 5100);
    }

    return duplicatedItems;
  };

  useEffect(() => {
    const items = handleOpen();
    return () => {
      if (scrollContainerRef.current) {
        scrollContainerRef.current.style.transition = 'none';
      }
    };
  }, []);

  const duplicatedItems = Array(50).fill(null).flatMap(() => [...nftItems]);

  return (
    <div className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-4">
      <div className="bg-gradient-to-br from-gray-900 to-black rounded-2xl max-w-6xl w-full max-h-[90vh] overflow-y-auto border-2" style={{ borderColor: case_.color }}>
        <div className="p-6 border-b border-gray-800 flex items-center justify-between sticky top-0 bg-gray-900 z-10">
          <h2 className="text-3xl font-bold text-white">{case_.name}</h2>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-white transition-colors p-2 hover:bg-gray-800 rounded-lg"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {!showResult ? (
          <div className="p-6">
            <div className="relative mb-8">
              <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-1 h-full bg-gradient-to-b from-transparent via-red-500 to-transparent z-20 pointer-events-none"></div>

              <div className="overflow-hidden rounded-xl bg-gradient-to-r from-gray-800/50 via-gray-900 to-gray-800/50 border-2 border-gray-700 p-8">
                <div ref={scrollContainerRef} className="flex gap-4">
                  {duplicatedItems.map((item, index) => (
                    <div
                      key={index}
                      className="flex-shrink-0 w-[180px] h-[240px] rounded-xl overflow-hidden border-4 transition-all"
                      style={{
                        borderColor: rarityColors[item.rarity],
                        boxShadow: `0 0 20px ${rarityColors[item.rarity]}40`
                      }}
                    >
                      <img
                        src={item.image_url}
                        alt={item.name}
                        className="w-full h-full object-cover"
                      />
                      <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black to-transparent p-2">
                        <p className="text-white text-sm font-semibold text-center">{item.name}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {!isSpinning && (
              <div className="text-center">
                <button
                  onClick={handleOpen}
                  className="px-8 py-4 rounded-xl font-bold text-xl text-white transition-all hover:scale-105 shadow-lg"
                  style={{ backgroundColor: case_.color }}
                >
                  Крутити знову
                </button>
              </div>
            )}
          </div>
        ) : (
          <div className="p-12 flex flex-col items-center">
            <div className="mb-6 flex items-center gap-2">
              <Sparkles className="w-8 h-8 text-yellow-400 animate-pulse" />
              <h3 className="text-4xl font-bold text-white">Вітаємо!</h3>
              <Sparkles className="w-8 h-8 text-yellow-400 animate-pulse" />
            </div>

            <div
              className="rounded-2xl overflow-hidden border-4 mb-6 transform hover:scale-105 transition-transform"
              style={{
                borderColor: rarityColors[wonItem!.rarity],
                boxShadow: `0 0 40px ${rarityColors[wonItem!.rarity]}60`
              }}
            >
              <img
                src={wonItem!.image_url}
                alt={wonItem!.name}
                className="w-80 h-80 object-cover"
              />
            </div>

            <h4 className="text-3xl font-bold text-white mb-2">{wonItem!.name}</h4>
            <div className="flex items-center gap-4 mb-6">
              <span
                className="px-4 py-2 rounded-lg font-semibold uppercase text-sm"
                style={{
                  backgroundColor: rarityColors[wonItem!.rarity] + '20',
                  color: rarityColors[wonItem!.rarity]
                }}
              >
                {wonItem!.rarity}
              </span>
              <span className="text-2xl font-bold" style={{ color: case_.color }}>
                {wonItem!.value} TON
              </span>
            </div>

            <div className="flex gap-4">
              <button
                onClick={handleOpen}
                className="px-6 py-3 rounded-xl font-semibold text-white transition-all hover:scale-105"
                style={{ backgroundColor: case_.color }}
              >
                Відкрити ще раз
              </button>
              <button
                onClick={onClose}
                className="px-6 py-3 rounded-xl font-semibold bg-gray-700 text-white hover:bg-gray-600 transition-all"
              >
                Закрити
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
