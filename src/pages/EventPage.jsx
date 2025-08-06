import React, { useState, useContext } from 'react';
import { Link } from 'react-router-dom';
import { EventContext } from '../context/EventContext';
import InputBar from '../components/InputBar';

function EventPage() {
  const { setEventName, setOrganizer, eventName, organizer } = useContext(EventContext);
  const [newEvent, setNewEvent] = useState('');
  const [newOrg, setNewOrg] = useState('');

  const handleSave = () => {
    setEventName(newEvent);
    setOrganizer(newOrg);
  };

  return (
    <div className="container">
      <h2>Event Info Manager</h2>

      <InputBar
        placeholder="Event Name"
        value={newEvent}
        onChange={(e) => setNewEvent(e.target.value)}
      />
      <br />
      <InputBar
        placeholder="Organizer Name"
        value={newOrg}
        onChange={(e) => setNewOrg(e.target.value)}
      />
      <br />
      <button onClick={handleSave}>Save Info</button>

      <h4>Current Info:</h4>
      <p><strong>Event:</strong> {eventName || 'N/A'}<br />
         <strong>Organizer:</strong> {organizer || 'N/A'}</p>

      <Link to="/">← Back to Check-In</Link>
    </div>
  );
}

export default EventPage;
