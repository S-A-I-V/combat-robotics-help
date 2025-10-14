import React, { useState, useEffect } from 'react';
import { Outlet } from 'react-router-dom';
import Header from '../components/layout/Header';
import BotSidebar from '../components/dashboard/BotSidebar';

function MainLayout() {
  // --- State is now managed here in the layout ---
  const [bots, setBots] = useState(() => {
    try {
      const savedBots = sessionStorage.getItem('bots');
      return savedBots ? JSON.parse(savedBots) : [];
    } catch (error) {
      console.error("Failed to parse bots from sessionStorage", error);
      return [];
    }
  });

  const [selectedBotId, setSelectedBotId] = useState(() => {
    return sessionStorage.getItem('selectedBotId') || null;
  });

  // --- Effects to save data to sessionStorage ---
  useEffect(() => {
    sessionStorage.setItem('bots', JSON.stringify(bots));
  }, [bots]);

  useEffect(() => {
    if (selectedBotId) {
      sessionStorage.setItem('selectedBotId', selectedBotId);
    } else {
      sessionStorage.removeItem('selectedBotId');
    }
  }, [selectedBotId]);

  return (
    <div className="h-screen bg-gray-100 font-inter flex flex-col overflow-hidden">
      <Header />
      <div className="flex flex-1 overflow-hidden">
        {/* The sidebar is now part of the main layout, preventing duplication. */}
        <BotSidebar
          bots={bots}
          setBots={setBots}
          selectedBotId={selectedBotId}
          setSelectedBotId={setSelectedBotId}
        />
        {/* The Outlet will render either HomePage or BotPage, passing the data they need. */}
        <Outlet context={{ bots, setBots, selectedBotId }} />
      </div>
    </div>
  );
}

export default MainLayout;

