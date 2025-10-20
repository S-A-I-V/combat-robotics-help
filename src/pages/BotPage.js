import React, { useState } from 'react';
import { useOutletContext, Navigate } from 'react-router-dom';
import ElectronicsTable from '../components/dashboard/ElectronicsTable';
import MechanicalTable from '../components/dashboard/MechanicalTable';
import BotStatsSheet from '../components/dashboard/BotStatsSheet'; // Import the new component

function BotPage() {
  // Get shared state from the MainLayout using the context
  const { bots, setBots, selectedBotId } = useOutletContext();
  const [currentView, setCurrentView] = useState('electronics');

  // Find the bot to display based on the selectedBotId from the shared state
  const selectedBot = bots.find(bot => bot.id === selectedBotId);

  // If no bot is selected (e.g., user reloads on /bot), redirect them home.
  if (!selectedBot) {
    return <Navigate to="/" />;
  }

  return (
    <main className="flex-1 p-8 flex flex-col overflow-hidden bg-gray-200 rounded-tl-lg">
      <div className="bg-white bg-opacity-95 p-4 rounded-xl shadow-2xl flex-1 flex flex-col overflow-hidden">
        <h2 className="text-3xl font-bold mb-6 text-gray-900">{selectedBot.name}</h2>
        <div className="mb-6 flex space-x-4 border-b border-gray-200">
          <button
            onClick={() => setCurrentView('electronics')}
            className={`py-2 px-4 font-medium transition duration-300 ${
              currentView === 'electronics'
                ? 'border-b-2 border-blue-600 text-blue-700'
                : 'text-gray-500 hover:text-gray-700'
            }`}
          >
            Electronics
          </button>
          <button
            onClick={() => setCurrentView('mechanical')}
            className={`py-2 px-4 font-medium transition duration-300 ${
              currentView === 'mechanical'
                ? 'border-b-2 border-blue-600 text-blue-700'
                : 'text-gray-500 hover:text-gray-700'
            }`}
          >
            Mechanical
          </button>
          {/* New Button for Bot Stats */}
          <button
            onClick={() => setCurrentView('stats')}
            className={`py-2 px-4 font-medium transition duration-300 ${
              currentView === 'stats'
                ? 'border-b-2 border-blue-600 text-blue-700'
                : 'text-gray-500 hover:text-gray-700'
            }`}
          >
            Bot Stats
          </button>
        </div>
        <div className="flex-1 flex flex-col overflow-hidden">
          {currentView === 'electronics' && (
            <ElectronicsTable
              bot={selectedBot}
              setBots={setBots}
              bots={bots}
            />
          )}
          {currentView === 'mechanical' && (
            <MechanicalTable
              bot={selectedBot}
              setBots={setBots}
              bots={bots}
            />
          )}
          {/* Conditionally render the new stats sheet */}
          {currentView === 'stats' && (
            <BotStatsSheet sheetUrl={selectedBot.statsSheetUrl} />
          )}
        </div>
      </div>
    </main>
  );
}

export default BotPage;

