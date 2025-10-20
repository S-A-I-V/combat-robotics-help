import React, { useState, useEffect } from 'react';
import { Outlet } from 'react-router-dom';
import Header from '../components/layout/Header';
import BotSidebar from '../components/dashboard/BotSidebar';

function MainLayout() {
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

  // This function now creates a new bot with the stats template property
  const addBot = () => {
    const newBotId = Date.now().toString();
    const newBot = {
      id: newBotId,
      name: `New Bot ${bots.length + 1}`,
      electronics: [{ id: 'e1', name: '', link: '', qty: '', comments: '' }],
      mechanical: [{ id: 'm1', name: '', material: '', qty: '', weight: '' }],
      // Each new bot gets a default (or empty) URL for its sheet.
      // In the future, you could have a settings page to set a master template URL here.
      statsSheetUrl: "" 
    };
    setBots(currentBots => [...currentBots, newBot]);
    // Return the new ID so the sidebar knows which bot page to navigate to
    return newBotId;
  };

  return (
    <div className="h-screen bg-gray-100 font-inter flex flex-col overflow-hidden">
      <Header />
      <div className="flex flex-1 overflow-hidden">
        <BotSidebar
          bots={bots}
          setBots={setBots} // Passed for delete and rename operations
          addBot={addBot} // Pass the new creation function
          selectedBotId={selectedBotId}
          setSelectedBotId={setSelectedBotId}
        />
        <Outlet context={{ bots, setBots, selectedBotId }} />
      </div>
    </div>
  );
}

export default MainLayout;

