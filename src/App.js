import React, { useState } from 'react';
import Header from './components/layout/Header';
import BotSidebar from './components/dashboard/BotSidebar';
import ElectronicsTable from './components/dashboard/ElectronicsTable';
import MechanicalTable from './components/dashboard/MechanicalTable';

function App() {
  const [bots, setBots] = useState([]);
  const [selectedBotId, setSelectedBotId] = useState(null);
  const [currentView, setCurrentView] = useState('electronics');

  const selectedBot = bots.find(bot => bot.id === selectedBotId);

  return (
    // Outermost container:
    // h-screen: Sets the height of the div to 100% of the viewport height.
    // bg-gray-100: Sets a light gray background.
    // font-inter: Applies the Inter font.
    // flex flex-col: Establishes a flex container with items stacked vertically.
    // overflow-hidden: Prevents any scrollbars from appearing on the entire page (main window).
    <div className="h-screen bg-gray-100 font-inter flex flex-col overflow-hidden">
      {/* Header Component */}
      <Header />

      {/* This flex container ensures sidebar and main content share available height:
          flex: Establishes a flex container.
          flex-1: Allows this container to grow and shrink to fill available space.
          overflow-hidden: Essential to contain the sidebar and main content, preventing them from overflowing this container.
      */}
      <div className="flex flex-1 overflow-hidden">
        {/* BotSidebar Component: Manages bot selection and creation */}
        <BotSidebar
          bots={bots}
          setBots={setBots}
          selectedBotId={selectedBotId}
          setSelectedBotId={setSelectedBotId}
          setCurrentView={setCurrentView}
        />

        {/* Main content display area (right side):
            flex-1: Allows this section to grow and shrink, taking up the remaining horizontal space.
            p-8: Adds padding all around.
            flex flex-col: Establishes a flex container with items stacked vertically.
            overflow-hidden: Prevents this 'main' area itself from scrolling. Scrolling will be managed deeper within.
            rounded-tl-lg: Rounds the top-left corner.
        */}
        <main className="flex-1 p-8 flex flex-col overflow-hidden bg-gray-200 rounded-tl-lg">
          {selectedBot ? (
            // Inner content wrapper when a bot is selected:
            // bg-white bg-opacity-90: White background with 90% opacity.
            // p-6 pb-16: Padding all around, with extra padding at the bottom.
            // rounded-xl shadow-2xl: Rounded corners and a strong shadow.
            // flex-1: Allows this div to fill the available space within its parent 'main'.
            // flex flex-col: Establishes a flex container with items stacked vertically.
            // overflow-hidden: Prevents content within this white box from overflowing it,
            //                allowing child components (tables) to manage their own scrolls internally.
            <div className="bg-white bg-opacity-95 p-6 pb-16 rounded-xl shadow-2xl flex-1 flex flex-col overflow-hidden">
              {/* Bot Name Heading */}
              <h2 className="text-3xl font-bold mb-6 text-gray-900">{selectedBot.name}</h2>

              {/* Tab buttons for switching between Electronics and Mechanical views */}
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

              {/* Container for the table components:
                  flex-1: Ensures this div takes up the remaining vertical space.
                  flex flex-col: Stacks table components vertically (though only one is visible at a time).
                  overflow-hidden: Prevents the table components from overflowing this container,
                                  allowing them to manage their internal scrolls.
              */}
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
          ) : (
            // When no bot is selected, embed the specified URL in an iframe
            <div className="flex-1 bg-white rounded-xl shadow-inner overflow-hidden">
              <iframe
                src="http://runamok.tech/AskAaron/tools.html"
                title="Combat Robotics Tools"
                className="w-full h-full border-0"
              />
            </div>
          )}
        </main>
      </div>
    </div>
  );
}

export default App;

