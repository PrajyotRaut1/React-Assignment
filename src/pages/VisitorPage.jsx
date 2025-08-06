import React, { useState, useRef, useEffect, useContext } from 'react';
import { Link } from 'react-router-dom';
import { EventContext } from '../context/EventContext';
import InputBar from '../components/InputBar';

function VisitorPage() {
  const [name, setName] = useState('');
  const [visitors, setVisitors] = useState([]);
  const [welcome, setWelcome] = useState('');
  const inputRef = useRef(null);
  const totalVisitors = useRef(0);

  const { eventName, organizer } = useContext(EventContext);

  useEffect(() => {
    inputRef.current.focus();
  }, []);

  useEffect(() => {
    if (visitors.length > 0) {
      setWelcome(`Welcome, ${visitors[visitors.length - 1]}!`);
    }
  }, [visitors]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (name.trim() !== '') {
      setVisitors([...visitors, name]);
      totalVisitors.current += 1;
      setName('');
      inputRef.current.focus();
    }
  };

  return (
    <div className="container">
      <h2>Visitor Check-In</h2>
      <p><strong>Event:</strong> {eventName || 'N/A'} | <strong>Organizer:</strong> {organizer || 'N/A'}</p>

      <form onSubmit={handleSubmit}>
        <InputBar
          placeholder="Enter your name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          inputRef={inputRef}
        />
        <button type="submit">Check In</button>
      </form>

      {welcome && <h3>{welcome}</h3>}
      <p>Total Visitors: {totalVisitors.current}</p>

      <ul>
        {visitors.map((v, i) => <li key={i}>{v}</li>)}
      </ul>

      <Link to="/event">Go to Event Info</Link>
    </div>
  );
}

export default VisitorPage;
