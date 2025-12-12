import React, { useState, useEffect } from 'react';
import { Paper, Typography, TextField, Button, Stack, List, ListItem, ListItemText, IconButton, MenuItem, Select, FormControl, InputLabel, Box } from '@mui/material';
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';
import API from '../api';

export default function Notes() {
  const [notes, setNotes] = useState([]);
  const [form, setForm] = useState({ title: '', content: '', category: 'General', status: 'open' });
  const [editingId, setEditingId] = useState(null);
  const [err, setErr] = useState('');
  const [q, setQ] = useState('');

  const fetchNotes = async (query='') => {
    try {
      const res = await API.get('/notes', { params: { q: query } });
      setNotes(res.data);
    } catch (e) {
      console.error(e);
    }
  };

  useEffect(() => { fetchNotes(); }, []);

  const handleChange = e => {
    const { name, value } = e.target;
    setForm(prev => ({ ...prev, [name]: value }));
  };

  const submit = async () => {
    setErr('');
    try {
      if (editingId) {
        await API.put(`/notes/${editingId}`, form);
        setEditingId(null);
      } else {
        await API.post('/notes', form);
      }
      setForm({ title: '', content: '', category: 'General', status: 'open' });
      fetchNotes(q);
    } catch (e) {
      setErr('Operation failed');
    }
  };

  const edit = (n) => {
    setEditingId(n._id);
    setForm({ title: n.title, content: n.content, category: n.category || 'General', status: n.status || 'open' });
  };

  const remove = async (id) => {
    try {
      await API.delete(`/notes/${id}`);
      fetchNotes(q);
    } catch (e) { console.error(e); }
  };

  const handleSearch = async () => {
    fetchNotes(q);
  };

  const handleExport = async () => {
    try {
      const res = await API.get('/notes/export/csv', { params: { q }, responseType: 'blob' });
      const url = window.URL.createObjectURL(new Blob([res.data]));
      const link = document.createElement('a');
      link.href = url;
      link.setAttribute('download', 'notes_export.csv');
      document.body.appendChild(link);
      link.click();
      link.parentNode.removeChild(link);
    } catch (e) {
      console.error('Export failed', e);
    }
  };

  return (
    <Paper sx={{ p: 3 }}>
      <Typography variant="h6">Notes</Typography>

      <Box sx={{ display: 'flex', gap: 2, mt: 2 }}>
        <TextField label="Search" value={q} onChange={(e)=>setQ(e.target.value)} />
        <Button variant="outlined" onClick={handleSearch}>Search</Button>
        <Button variant="outlined" onClick={() => { setQ(''); fetchNotes(); }}>Clear</Button>
        <Button variant="contained" onClick={handleExport} sx={{ ml: 'auto' }}>Export CSV</Button>
      </Box>

      <Stack spacing={2} sx={{ mt: 2, mb: 2 }}>
        <TextField label="Title" name="title" value={form.title} onChange={handleChange} />
        <TextField label="Content" name="content" value={form.content} onChange={handleChange} multiline rows={3} />
        <FormControl fullWidth>
          <InputLabel id="category-label">Category</InputLabel>
          <Select labelId="category-label" label="Category" name="category" value={form.category} onChange={handleChange}>
            <MenuItem value="General">General</MenuItem>
            <MenuItem value="Work">Work</MenuItem>
            <MenuItem value="Personal">Personal</MenuItem>
            <MenuItem value="Construction">Construction</MenuItem>
          </Select>
        </FormControl>
        <FormControl fullWidth>
          <InputLabel id="status-label">Status</InputLabel>
          <Select labelId="status-label" label="Status" name="status" value={form.status} onChange={handleChange}>
            <MenuItem value="open">Open</MenuItem>
            <MenuItem value="in-progress">In Progress</MenuItem>
            <MenuItem value="done">Done</MenuItem>
          </Select>
        </FormControl>
        {err && <Typography color="error">{err}</Typography>}
        <Button variant="contained" onClick={submit}>{editingId ? 'Update' : 'Create'}</Button>
      </Stack>

      <List>
        {notes.map(n => (
          <ListItem key={n._id} secondaryAction={
            <>
              <IconButton edge="end" onClick={() => edit(n)}><EditIcon /></IconButton>
              <IconButton edge="end" onClick={() => remove(n._id)}><DeleteIcon /></IconButton>
            </>
          }>
            <ListItemText
              primary={`${n.title} — [${n.category}] — (${n.status})`}
              secondary={n.content}
            />
          </ListItem>
        ))}
        {notes.length === 0 && <Typography>No notes yet</Typography>}
      </List>
    </Paper>
  );
}
