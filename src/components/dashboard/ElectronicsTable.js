import React from 'react';
import TableActions from '../common/TableActions'; // Import the new component

function ElectronicsTable({ bot, setBots, bots }) {
  const handleCellChange = (e, rowId, field) => {
    const updatedElectronics = bot.electronics.map(item =>
      item.id === rowId ? { ...item, [field]: e.target.value } : item
    );
    updateBotData(updatedElectronics, 'electronics');
  };

  const handleAddRow = () => {
    // Add weight to the new row object
    const newRow = { id: Date.now().toString(), name: '', link: '', qty: '', comments: '', weight: '' };
    const updatedElectronics = [...bot.electronics, newRow];
    updateBotData(updatedElectronics, 'electronics');
  };

  const handleDeleteRow = (rowId) => {
    const updatedElectronics = bot.electronics.filter(item => item.id !== rowId);
    updateBotData(updatedElectronics, 'electronics');
  };

  const handleClearRows = () => {
    updateBotData([], 'electronics');
  };

  const updateBotData = (updatedData, type) => {
    setBots(bots.map(b =>
      b.id === bot.id ? { ...b, [type]: updatedData } : b
    ));
  };

  // Calculate the total weight for all electronic components
  const totalWeight = bot.electronics.reduce((sum, item) => {
    const weight = parseFloat(item.weight) || 0;
    const qty = parseInt(item.qty) || 0;
    return sum + (weight * qty);
  }, 0);

  return (
    <div className="flex-1 flex flex-col h-full overflow-hidden">
      <div className="flex-1 flex flex-col lg:flex-row gap-6 h-full overflow-hidden">
        {/* Main Table Container */}
        <div className="flex-1 overflow-x-auto overflow-y-auto rounded-lg shadow-lg border border-gray-200">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50 sticky top-0 z-10">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider rounded-tl-lg"></th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Name</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Link/Specs</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Qty</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Weight (g)</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider rounded-tr-lg">Comments</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {bot.electronics.length === 0 ? (
                <tr>
                  <td colSpan="7" className="px-6 py-4 text-center text-gray-500">No electronics components added yet.</td>
                </tr>
              ) : (
                bot.electronics.map((item) => (
                  <tr key={item.id}>
                    <td className="px-4 py-2 whitespace-nowrap text-center">
                      <button
                        onClick={() => handleDeleteRow(item.id)}
                        className="text-red-500 hover:text-red-700 transition duration-150"
                        aria-label="Delete row"
                      >
                        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg"><path fillRule="evenodd" d="M9 2a1 1 0 00-.894.553L7.382 4H4a1 1 0 000 2v10a2 2 0 002 2h8a2 2 0 002-2V6a1 1 0 100-2h-3.382l-.724-1.447A1 1 0 0011 2H9zM7 8a1 1 0 012 0v6a1 1 0 11-2 0V8zm6 0a1 1 0 012 0v6a1 1 0 11-2 0V8z" clipRule="evenodd"></path></svg>
                      </button>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap"><input type="text" value={item.name} onChange={(e) => handleCellChange(e, item.id, 'name')} className="w-full p-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400" placeholder="Component Name"/></td>
                    <td className="px-6 py-4 whitespace-nowrap"><input type="text" value={item.link} onChange={(e) => handleCellChange(e, item.id, 'link')} className="w-full p-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400" placeholder="Link/Specs"/></td>
                    <td className="px-6 py-4 whitespace-nowrap"><input type="number" value={item.qty} onChange={(e) => handleCellChange(e, item.id, 'qty')} className="w-full p-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400" placeholder="Quantity"/></td>
                    <td className="px-6 py-4 whitespace-nowrap"><input type="number" value={item.weight} onChange={(e) => handleCellChange(e, item.id, 'weight')} className="w-full p-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400" placeholder="Weight (g)"/></td>
                    <td className="px-6 py-4 whitespace-nowrap"><input type="text" value={item.comments} onChange={(e) => handleCellChange(e, item.id, 'comments')} className="w-full p-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400" placeholder="Comments"/></td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        {/* Electronics Metrics Panel */}
        <div className="w-full lg:w-1/3 p-4 bg-white rounded-xl shadow-lg border border-gray-200 flex flex-col justify-center">
          <h4 className="text-xl font-semibold mb-4 text-gray-800 text-center">Electronics Metrics</h4>
          <div className="text-center">
            <p className="text-lg text-gray-700">Total Weight:</p>
            <p className="text-4xl font-bold text-blue-600">{totalWeight.toFixed(2)} g</p>
          </div>
        </div>
      </div>
      <TableActions onClear={handleClearRows} onAdd={handleAddRow} />
    </div>
  );
}

export default ElectronicsTable;

