    // src/components/CaseDetailsModal.tsx

import type { Case } from '../lib/supabase';
import { X } from 'lucide-react';

interface Props {
  case_: Case;
  onClose: () => void;
  onConfirmOpen: () => void;
}

export default function CaseDetailsModal({ case_, onClose, onConfirmOpen }: Props) {
  return (
    <div
      className="fixed inset-0 bg-black bg-opacity-70 flex items-center justify-center z-50"
      onClick={onClose}
    >
      <div
        className="bg-gray-800 rounded-2xl shadow-lg border border-gray-700 p-8 max-w-md w-full relative transform transition-all duration-300 scale-100"
        onClick={(e) => e.stopPropagation()} // Зупиняємо закриття при кліку на модалку
      >
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-400 hover:text-white"
        >
          <X size={24} />
        </button>

        <img
          src={case_.image_url}
          alt={case_.name}
          className="w-48 h-48 mx-auto mb-6 object-cover rounded-lg"
        />

        <h2 className="text-3xl font-bold text-center text-white mb-2">{case_.name}</h2>
        <p className="text-center text-gray-400 mb-6">Ви готові випробувати свою удачу?</p>

        <div className="flex flex-col gap-4">
          <button
            onClick={onConfirmOpen}
            className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-4 rounded-lg text-lg transition-transform transform hover:scale-105"
          >
            Відкрити за {case_.price} 💎
          </button>
          <button
            onClick={onClose}
            className="w-full bg-gray-600 hover:bg-gray-700 text-gray-200 font-bold py-2 px-4 rounded-lg"
          >
            Скасувати
          </button>
        </div>
      </div>
    </div>
  );
}