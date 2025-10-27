import { useState, useEffect } from 'react';
import { Box, Sparkles } from 'lucide-react';
import { supabase, type Case, type NFTItem } from './lib/supabase';
import CaseCard from './components/CaseCard';
import CaseDetailsModal from './components/CaseDetailsModal';
import CaseOpeningModal from './components/CaseOpeningModal';

// 1. Отримуємо об'єкт Telegram Web App
// @ts-ignore - Повідомляємо TypeScript, що window.Telegram буде доступний
const tg = window.Telegram.WebApp;

export default function App() {
  const [cases, setCases] = useState<Case[]>([]);
  const [nftItems, setNftItems] = useState<Record<string, NFTItem[]>>({});
  
  const [viewingCase, setViewingCase] = useState<Case | null>(null); // Для вікна з деталями
  const [openingCase, setOpeningCase] = useState<Case | null>(null); // Для вікна анімації
  
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // 2. Ініціалізуємо Telegram App
    if (tg) {
      tg.ready(); // Повідомляємо, що додаток готовий
      // Встановлюємо колір хедера під колірну схему Telegram
      tg.setHeaderColor('secondary_bg_color'); 
    }

    loadCases();
  }, []);

  const loadCases = async () => {
    try {
      const { data: casesData, error: casesError } = await supabase
        .from('cases')
        .select('*')
        .order('price', { ascending: true });

      if (casesError) throw casesError;
      setCases(casesData || []);

      const { data: nftData, error: nftError } = await supabase.from('nft_items').select('*');
      if (nftError) throw nftError;

      const itemsByCase: Record<string, NFTItem[]> = {};
      nftData?.forEach((item) => {
        if (!itemsByCase[item.case_id]) {
          itemsByCase[item.case_id] = [];
        }
        itemsByCase[item.case_id].push(item);
      });
      setNftItems(itemsByCase);
    } catch (error) {
      console.error('Error loading cases:', error);
    } finally {
      setLoading(false);
    }
  };

  // Ця функція тепер відкриває вікно з деталями
  const handleSelectCase = (case_: Case) => {
    setViewingCase(case_);
    // Додамо легку вібрацію при виборі
    tg?.HapticFeedback.impactOccurred('light');
  };
  
  // Ця функція запускається після натискання кнопки "Відкрити"
  const handleConfirmOpen = () => {
    if (viewingCase) {
      setOpeningCase(viewingCase); // Запускаємо анімацію
      setViewingCase(null);       // Закриваємо вікно з деталями
      // Потужна вібрація при підтвердженні
      tg?.HapticFeedback.impactOccurred('medium');
    }
  };

  // Функція для закриття вікна анімації
  const handleCloseOpeningModal = () => {
    setOpeningCase(null);
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-900 via-black to-gray-900 flex items-center justify-center">
        <div className="text-center">
          <Box className="w-16 h-16 text-blue-500 animate-spin mx-auto mb-4" />
          <p className="text-white text-xl">Завантаження...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-black to-gray-900">
      <div className="container mx-auto px-4 py-12">
        <header className="text-center mb-16">
          
          {/* 3. Додаємо привітання для користувача Telegram */}
          {tg?.initDataUnsafe?.user?.first_name && (
            <p className="text-xl text-gray-300 mb-4">
              Вітаємо, {tg.initDataUnsafe.user.first_name}!
            </p>
          )}

          <div className="flex items-center justify-center gap-3 mb-4">
            <Sparkles className="w-12 h-12 text-blue-500" />
            <h1 className="text-5xl md:text-6xl font-bold bg-gradient-to-r from-blue-400 via-purple-500 to-pink-500 bg-clip-text text-transparent">
              NFT Mystery Boxes
            </h1>
            <Sparkles className="w-12 h-12 text-pink-500" />
          </div>
          <p className="text-gray-400 text-lg md:text-xl max-w-2xl mx-auto">
            Відкривай кейси та отримуй унікальні Telegram NFT. Кожен кейс містить рідкісні колекційні предмети!
          </p>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
          {cases.map((case_) => (
            <CaseCard
              key={case_.id}
              case_={case_}
              onOpen={() => handleSelectCase(case_)} // Тепер викликаємо handleSelectCase
            />
          ))}
        </div>

        {/* ОСЬ ТУТ БУЛА ПОМИЛКА:
          Раніше тут був зайвий </div> перед дужкою `)`. Я його прибрав.
        */}
        {cases.length === 0 && (
          <div className="text-center py-20">
            <Box className="w-16 h-16 text-gray-600 mx-auto mb-4" />
            <p className="text-gray-500 text-xl">Кейси не знайдено</p>
          </div>
        )}

        <footer className="mt-20 text-center text-gray-500">
          <p>Всі NFT зберігаються у блокчейні Telegram</p>
        </footer>
      </div>

      {/* Модальне вікно з деталями */}
      {viewingCase && (
        <CaseDetailsModal
          case_={viewingCase}
          onClose={() => setViewingCase(null)}
          onConfirmOpen={handleConfirmOpen}
        />
      )}

      {/* Модальне вікно анімації відкриття */}
      {openingCase && nftItems[openingCase.id] && (
        <CaseOpeningModal
          case_={openingCase}
          nftItems={nftItems[openingCase.id]}
          onClose={handleCloseOpeningModal}
        />
      )}
    </div>
  );
}

