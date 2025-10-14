import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

// A self-contained confirmation modal component
const ConfirmationModal = ({ isOpen, onClose, onConfirm }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex justify-center items-center" aria-modal="true" role="dialog">
      <div className="bg-white p-8 rounded-lg shadow-xl max-w-sm w-full">
        <h3 className="text-xl font-bold text-gray-900 mb-4">Confirm Deletion</h3>
        <p className="text-gray-600 mb-6">Are you sure you want to delete all bots? This action cannot be undone.</p>
        <div className="flex justify-end space-x-4">
          <button
            onClick={onClose}
            className="px-4 py-2 rounded-md text-gray-700 bg-gray-200 hover:bg-gray-300 transition focus:outline-none focus:ring-2 focus:ring-gray-400"
          >
            Cancel
          </button>
          <button
            onClick={onConfirm}
            className="px-4 py-2 rounded-md text-white bg-red-600 hover:bg-red-700 transition focus:outline-none focus:ring-2 focus:ring-red-500"
          >
            Delete All
          </button>
        </div>
      </div>
    </div>
  );
};


// It now receives setSelectedBotId and selectedBotId from the MainLayout
function BotSidebar({ bots, setBots, selectedBotId, setSelectedBotId }) {
  const [editingBotId, setEditingBotId] = useState(null);
  const [isConfirmModalOpen, setIsConfirmModalOpen] = useState(false);
  const navigate = useNavigate();

  const handleSelectBot = (botId) => {
    setSelectedBotId(botId);
    navigate('/bot'); // Navigate to the generic /bot page
  };

  const addBot = () => {
    const newBotId = Date.now().toString();
    const newBot = {
      id: newBotId,
      name: `New Bot ${bots.length + 1}`,
      electronics: [{ id: 'e1', name: '', link: '', qty: '', comments: '' }],
      mechanical: [{ id: 'm1', name: '', material: '', qty: '', weight: '' }],
    };
    setBots([...bots, newBot]);
    handleSelectBot(newBotId); // Select the new bot and navigate
  };

  const handleBotNameChange = (e, botId) => {
    const updatedBots = bots.map(bot =>
      bot.id === botId ? { ...bot, name: e.target.value } : bot
    );
    setBots(updatedBots);
  };

  const handleDeleteBot = (e, botIdToDelete) => {
    e.stopPropagation(); // Prevent the parent button's onClick from firing

    setBots(currentBots => currentBots.filter(bot => bot.id !== botIdToDelete));

    // If the currently viewed bot is the one being deleted, navigate home
    if (selectedBotId === botIdToDelete) {
      setSelectedBotId(null);
      navigate('/');
    }
  };
  
  const handleConfirmDeleteAll = () => {
    setBots([]);
    setSelectedBotId(null);
    setIsConfirmModalOpen(false);
    navigate('/');
  };

  return (
    <>
      <ConfirmationModal
        isOpen={isConfirmModalOpen}
        onClose={() => setIsConfirmModalOpen(false)}
        onConfirm={handleConfirmDeleteAll}
      />
      <aside className="w-64 bg-white p-6 border-r border-gray-200 shadow-md flex flex-col rounded-tr-lg">
        <h2 className="text-xl font-semibold mb-4 text-gray-800">Your Bots</h2>
        <div className="flex-1 overflow-y-auto pr-2">
          {bots.length === 0 ? (
            <div className="text-gray-500 text-center py-8">
              <p className="mb-2">Looks empty... start building!</p>
              <button
                onClick={addBot}
                className="mt-4 p-3 bg-blue-500 text-white rounded-full shadow-lg hover:bg-blue-600 transition duration-300 transform hover:scale-105 focus:outline-none focus:ring-2 focus:ring-blue-400"
                aria-label="Add new bot"
              >
                 <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 6v6m0 0v6m0-6h6m-6 0H6"></path></svg>
              </button>
            </div>
          ) : (
            <ul className="space-y-3">
              {bots.map(bot => (
                <li key={bot.id}>
                   {editingBotId === bot.id ? (
                     <input
                      type="text"
                      value={bot.name}
                      onChange={(e) => handleBotNameChange(e, bot.id)}
                      onBlur={() => setEditingBotId(null)}
                      onKeyDown={(e) => e.key === 'Enter' && e.target.blur()}
                      className="w-full p-2 border border-blue-400 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-300"
                      autoFocus
                    />
                   ) : (
                    <button
                      onClick={() => handleSelectBot(bot.id)}
                      onDoubleClick={() => setEditingBotId(bot.id)}
                      className="w-full text-left p-3 rounded-lg flex items-center justify-between transition duration-200 bg-gray-50 text-gray-700 hover:bg-gray-100 group"
                    >
                      <span>{bot.name}</span>
                      <button
                        onClick={(e) => handleDeleteBot(e, bot.id)}
                        className="p-1 rounded-full text-gray-400 hover:bg-red-100 hover:text-red-600 opacity-0 group-hover:opacity-100 transition-opacity duration-200"
                        aria-label={`Delete ${bot.name}`}
                      >
                        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg"><path fillRule="evenodd" d="M9 2a1 1 0 00-.894.553L7.382 4H4a1 1 0 000 2v10a2 2 0 002 2h8a2 2 0 002-2V6a1 1 0 100-2h-3.382l-.724-1.447A1 1 0 0011 2H9zM7 8a1 1 0 012 0v6a1 1 0 11-2 0V8zm6 0a1 1 0 012 0v6a1 1 0 11-2 0V8z" clipRule="evenodd"></path></svg>
                      </button>
                    </button>
                   )}
                </li>
              ))}
            </ul>
          )}
        </div>
         {/* This entire div will now only render if there is at least one bot */}
         {bots.length > 0 && (
            <div className="mt-6 flex justify-center items-center space-x-4">
                <button
                  onClick={() => setIsConfirmModalOpen(true)}
                  className="p-3 bg-red-500 text-white rounded-full shadow-lg hover:bg-red-600 transition duration-300 transform hover:scale-105 focus:outline-none focus:ring-2 focus:ring-red-400"
                  aria-label="Delete all bots"
                >
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"></path></svg>
                </button>
                <button
                  onClick={addBot}
                  className="p-3 bg-blue-500 text-white rounded-full shadow-lg hover:bg-blue-600 transition duration-300 transform hover:scale-105 focus:outline-none focus:ring-2 focus:ring-blue-400"
                  aria-label="Add new bot"
                >
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 6v6m0 0v6m0-6h6m-6 0H6"></path></svg>
                </button>
            </div>
         )}
      </aside>
    </>
  );
}

export default BotSidebar;

