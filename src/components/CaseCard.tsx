import { Package } from 'lucide-react';
import type { Case } from '../lib/supabase';

interface CaseCardProps {
  case_: Case;
  onOpen: () => void;
}

export default function CaseCard({ case_, onOpen }: CaseCardProps) {
  return (
    <div
      className="group relative overflow-hidden rounded-2xl bg-gradient-to-br from-gray-800 to-gray-900 border-2 border-gray-700 hover:border-opacity-100 transition-all duration-300 hover:scale-105 hover:shadow-2xl cursor-pointer"
      style={{
        borderColor: case_.color + '40',
        boxShadow: `0 0 20px ${case_.color}20`
      }}
      onClick={onOpen}
    >
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent z-10"></div>

      <img
        src={case_.image_url}
        alt={case_.name}
        className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-500"
      />

      <div className="absolute bottom-0 left-0 right-0 p-6 z-20">
        <div className="flex items-center gap-2 mb-2">
          <Package
            className="w-6 h-6"
            style={{ color: case_.color }}
          />
          <h3 className="text-2xl font-bold text-white">{case_.name}</h3>
        </div>

        <p className="text-gray-300 text-sm mb-4">{case_.description}</p>

        <div className="flex items-center justify-between">
          <div
            className="px-4 py-2 rounded-lg font-bold text-lg"
            style={{
              backgroundColor: case_.color + '20',
              color: case_.color
            }}
          >
            {case_.price} TON
          </div>

          <button
            className="px-6 py-2 rounded-lg font-semibold transition-all duration-200 hover:scale-105"
            style={{
              backgroundColor: case_.color,
              color: '#ffffff'
            }}
          >
            Відкрити
          </button>
        </div>
      </div>
    </div>
  );
}
