import React from 'react';
import AppRouter from './routes/AppRouter';
import './styles/global.css'; // Make sure global styles are imported

function App() {
  // This is the new, correct App.js. Its only job is to render the router.
  // The router then decides which page (HomePage or DashboardPage) to show.
  return (
    <AppRouter />
  );
}

export default App;

