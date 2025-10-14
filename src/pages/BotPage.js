import React, { useState } from 'react';
import { useOutletContext, Navigate } from 'react-router-dom';
import ElectronicsTable from '../components/dashboard/ElectronicsTable';
import MechanicalTable from '../components/dashboard/MechanicalTable';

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
        <div className="mb-6 flex space-x-4">
          <button
            onClick={() => setCurrentView('electronics')}
            className={`py-2 px-5 rounded-full text-lg font-medium transition duration-300 ${
              currentView === 'electronics'
                ? 'bg-blue-600 text-white shadow-md'
                : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
            }`}
          >
            Electronics Components
          </button>
          <button
            onClick={() => setCurrentView('mechanical')}
            className={`py-2 px-5 rounded-full text-lg font-medium transition duration-300 ${
              currentView === 'mechanical'
                ? 'bg-blue-600 text-white shadow-md'
                : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
            }`}
          >
            Mechanical Components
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
        </div>
      </div>
    </main>
  );
}

export default BotPage;

