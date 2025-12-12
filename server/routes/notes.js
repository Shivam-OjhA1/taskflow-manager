const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const Note = require('../models/Note');
const { Parser } = require('json2csv'); // npm install json2csv

// Create note
router.post('/', auth, async (req, res) => {
  const { title, content, category, status } = req.body;
  try {
    const note = new Note({ user: req.user.id, title, content, category, status });
    await note.save();
    res.json(note);
  } catch (err) {
    console.error(err); res.status(500).send('Server error');
  }
});

// Get all notes for user with optional search and pagination
router.get('/', auth, async (req, res) => {
  try {
    const { q, page = 1, limit = 50, category, status } = req.query;
    const filter = { user: req.user.id };
    if (q) {
      // simple text search on title/content
      filter.$or = [
        { title: new RegExp(q, 'i') },
        { content: new RegExp(q, 'i') }
      ];
    }
    if (category) filter.category = category;
    if (status) filter.status = status;

    const notes = await Note.find(filter)
      .sort({ createdAt: -1 })
      .skip((page - 1) * limit)
      .limit(parseInt(limit, 10));

    res.json(notes);
  } catch (err) {
    console.error(err); res.status(500).send('Server error');
  }
});

// Update note
router.put('/:id', auth, async (req, res) => {
  const { title, content, category, status } = req.body;
  try {
    let note = await Note.findById(req.params.id);
    if (!note) return res.status(404).json({ msg: 'Note not found' });
    if (note.user.toString() !== req.user.id) return res.status(401).json({ msg: 'Not authorized' });

    note.title = title ?? note.title;
    note.content = content ?? note.content;
    note.category = category ?? note.category;
    note.status = status ?? note.status;
    await note.save();
    res.json(note);
  } catch (err) {
    console.error(err); res.status(500).send('Server error');
  }
});

// Delete note
router.delete('/:id', auth, async (req, res) => {
  try {
    const note = await Note.findById(req.params.id);
    if (!note) return res.status(404).json({ msg: 'Note not found' });
    if (note.user.toString() !== req.user.id) return res.status(401).json({ msg: 'Not authorized' });
    await note.remove();
    res.json({ msg: 'Note removed' });
  } catch (err) {
    console.error(err); res.status(500).send('Server error');
  }
});

// Export notes to CSV (filtered by query)
router.get('/export/csv', auth, async (req, res) => {
  try {
    const { q, category, status } = req.query;
    const filter = { user: req.user.id };
    if (q) filter.$or = [{ title: new RegExp(q, 'i') }, { content: new RegExp(q, 'i') }];
    if (category) filter.category = category;
    if (status) filter.status = status;

    const notes = await Note.find(filter).sort({ createdAt: -1 }).lean();
    const fields = ['_id','title','content','category','status','createdAt','updatedAt'];
    const parser = new Parser({ fields });
    const csv = parser.parse(notes);

    res.header('Content-Type', 'text/csv');
    res.attachment('notes_export.csv');
    return res.send(csv);
  } catch (err) {
    console.error(err); res.status(500).send('Server error');
  }
});

module.exports = router;
