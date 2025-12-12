import React, { useState, useEffect } from 'react';
import Container from '@mui/material/Container';
import AppBar from '@mui/material/AppBar';
import Toolbar from '@mui/material/Toolbar';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import Register from './components/Register';
import Login from './components/Login';
import Notes from './components/Notes';
import Home from './components/Home';
import { setAuthToken } from './api';

function App() {
  const [user, setUser] = useState(null);
  const [view, setView] = useState('home'); // default to home

  useEffect(() => {
    const token = localStorage.getItem('token');
    const userStr = localStorage.getItem('user');
    if (token) {
      setAuthToken(token);
      try {
        const parsed = userStr && userStr !== 'undefined' ? JSON.parse(userStr) : null;
        setUser(parsed);
      } catch (e) {
        setUser(null);
      }
    }
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    setAuthToken(null);
    setUser(null);
    setView('login');
  };

  const goToStart = () => {
    if (user) setView('notes');
    else setView('register');
  };

  return (
    <div>
      <AppBar position="static">
        <Toolbar>
          <Typography variant="h6" sx={{ flexGrow: 1, cursor: 'pointer' }} onClick={() => setView('home')}>TaskFlow Manager</Typography>
          <Button color="inherit" onClick={() => setView('home')}>Home</Button>
          {!user && <Button color="inherit" onClick={() => setView('register')}>Register</Button>}
          {!user && <Button color="inherit" onClick={() => setView('login')}>Login</Button>}
          {user && <Typography sx={{ mr:2 }}>{user.name}</Typography>}
          {user && <Button color="inherit" onClick={handleLogout}>Logout</Button>}
        </Toolbar>
      </AppBar>

      <Container sx={{ mt: 4 }}>
        {view === 'home' && <Home onGetStarted={goToStart} />}
        {!user && view === 'register' && <Register onRegister={(u, token) => { setUser(u); setAuthToken(token); setView('notes'); }} />}
        {!user && view === 'login' && <Login onLogin={(u, token) => { setUser(u); setAuthToken(token); setView('notes'); }} />}
        {user && view === 'notes' && <Notes user={user} />}
        {!user && view === 'notes' && <Typography>Please login to see notes.</Typography>}
      </Container>
    </div>
  );
}

export default App;
