import React from 'react';

function BotStatsSheet({ sheetUrl }) {
  // You can replace this placeholder with a direct link to your master template
  const defaultUrl = "https://docs.google.com/spreadsheets/d/1wXBDV88FoAdBcws05uMHrF4tgpQ1qXjxE6Vz6SOO7c8/edit?usp=sharing"; // A placeholder URL
  
  // Use the specific URL for the bot if it exists, otherwise fall back to the default
  const finalUrl = sheetUrl || defaultUrl;

  return (
    <div className="flex-1 flex flex-col h-full overflow-hidden">
      <div className="flex-1 rounded-lg shadow-lg border border-gray-200 overflow-hidden">
        <iframe
          src={finalUrl}
          title="Bot Statistics Sheet"
          className="w-full h-full border-0"
        ></iframe>
      </div>
       <div className="p-4 mt-4 bg-blue-50 border-l-4 border-blue-400 text-blue-700 rounded-r-md">
        <p className="font-bold">How to use your own template</p>
        <p className="text-sm">To link your own sheet, go to Google Sheets and click <strong>File &gt; Share &gt; Publish to web</strong>. Choose 'Embed', publish the sheet, then copy the `src` URL from the generated iframe code. In the future, you'll be able to save this URL for each bot.</p>
      </div>
    </div>
  );
}

export default BotStatsSheet;

