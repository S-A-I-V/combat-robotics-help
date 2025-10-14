import React from 'react';

function HomePage() {
  return (
    <main className="flex-1 p-8 flex flex-col overflow-hidden bg-gray-200 rounded-tl-lg">
      <div className="flex-1 bg-white rounded-xl shadow-inner overflow-hidden">
        <iframe
          src="http://runamok.tech/AskAaron/tools.html"
          title="Combat Robotics Tools"
          className="w-full h-full border-0"
          sandbox="allow-scripts allow-same-origin"
        />
      </div>
    </main>
  );
}

export default HomePage;