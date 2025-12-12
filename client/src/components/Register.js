import React, { useState } from 'react';
import { TextField, Button, Paper, Typography, Stack } from '@mui/material';
import API from '../api';

export default function Register({ onRegister }) {
  const [form, setForm] = useState({ name: '', email: '', password: '' });
  const [err, setErr] = useState('');

  const handleChange = e => setForm({...form, [e.target.name]: e.target.value });

  const submit = async () => {
    setErr('');
    try {
      const res = await API.post('/auth/register', form);
      localStorage.setItem('token', res.data.token);
      localStorage.setItem('user', JSON.stringify(res.data.user));
      onRegister(res.data.user, res.data.token);
    } catch (e) {
      setErr(e.response?.data?.msg || 'Registration failed');
    }
  };

  return (
    <Paper sx={{ p: 3, maxWidth: 520, mx: 'auto' }}>
      <Typography variant="h6" mb={2}>Create Account</Typography>
      <Stack spacing={2}>
        <TextField label="Name" name="name" value={form.name} onChange={handleChange} fullWidth />
        <TextField label="Email" name="email" value={form.email} onChange={handleChange} fullWidth />
        <TextField label="Password" name="password" value={form.password} onChange={handleChange} type="password" fullWidth />
        {err && <Typography color="error">{err}</Typography>}
        <Button variant="contained" onClick={submit}>Register</Button>
      </Stack>
    </Paper>
  );
}
