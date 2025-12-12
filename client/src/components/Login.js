import React, { useState } from 'react';
import { TextField, Button, Paper, Typography, Stack } from '@mui/material';
import API from '../api';

export default function Login({ onLogin }) {
  const [form, setForm] = useState({ email: '', password: '' });
  const [err, setErr] = useState('');

  const handleChange = e => setForm({...form, [e.target.name]: e.target.value });

  const submit = async () => {
    setErr('');
    try {
      const res = await API.post('/auth/login', form);
      localStorage.setItem('token', res.data.token);
      localStorage.setItem('user', JSON.stringify(res.data.user));
      onLogin(res.data.user, res.data.token);
    } catch (e) {
      setErr(e.response?.data?.msg || 'Login failed');
    }
  };

  return (
    <Paper sx={{ p: 3, maxWidth: 520, mx: 'auto' }}>
      <Typography variant="h6" mb={2}>Login</Typography>
      <Stack spacing={2}>
        <TextField label="Email" name="email" value={form.email} onChange={handleChange} fullWidth />
        <TextField label="Password" name="password" value={form.password} onChange={handleChange} type="password" fullWidth />
        {err && <Typography color="error">{err}</Typography>}
        <Button variant="contained" onClick={submit}>Login</Button>
      </Stack>
    </Paper>
  );
}
