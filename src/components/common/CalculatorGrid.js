import React from 'react';

const calculatorLinks = [
  { 
    name: 'Drive Train Calculator', 
    url: 'http://runamok.tech/squid/newtorquecalc.htm',
    description: 'Calculates motor torque, speed, and other drive stats.' 
  },
  { 
    name: 'Weapon Spin-Up Calculator', 
    url: 'http://runamok.tech/RunAmok/spincalc.html',
    description: 'Analyze weapon spin-up time and stored energy.'
  },
  { 
    name: 'Radio Transmitter Guide', 
    url: 'http://runamok.tech/RunAmok/flysky_i6.html', 
    description: 'A brief description of this tool will go here.'
  },
  { 
    name: 'Placeholder Calc 4', 
    url: '', // Add your URL here
    description: 'A brief description of this tool will go here.'
  },
  { 
    name: 'Placeholder Calc 5', 
    url: '', // Add your URL here
    description: 'A brief description of this tool will go here.'
  },
];
// -------------------------------------------------------------

function CalculatorGrid() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {calculatorLinks.map((calc) => (
        <div 
          key={calc.name} 
          className="bg-white p-6 rounded-xl shadow-lg flex flex-col justify-between transition-transform transform hover:scale-105"
        >
          {/* Card Content */}
          <div>
            <h4 className="font-semibold text-lg text-gray-800 mb-2">{calc.name}</h4>
            <p className="text-sm text-gray-600 mb-4">{calc.description}</p>
          </div>
          
          {/* Card Button/Link */}
          <a
            href={calc.url ? calc.url : '#'}
            target="_blank"
            rel="noopener noreferrer"
            // Disables the button if no URL is provided
            className={`inline-block text-center px-4 py-2 font-medium rounded-lg ${
              calc.url
                ? 'bg-blue-600 text-white hover:bg-blue-700'
                : 'bg-gray-200 text-gray-500 cursor-not-allowed'
            }`}
            // Prevents clicking if disabled
            onClick={(e) => !calc.url && e.preventDefault()}
          >
            Open Calculator
          </a>
        </div>
      ))}
    </div>
  );
}

export default CalculatorGrid;