import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import VisitorPage from './pages/VisitorPage';
import EventPage from './pages/EventPage';
import { EventContext } from './context/EventContext';

function App() {
  const [eventName, setEventName] = useState('');
  const [organizer, setOrganizer] = useState('');

  return (
    <EventContext.Provider value={{ eventName, organizer, setEventName, setOrganizer }}>
      <Router>
        <Routes>
          <Route path="/" element={<VisitorPage />} />
          <Route path="/event" element={<EventPage />} />
        </Routes>
      </Router>
    </EventContext.Provider>
  );
}

export default App;
