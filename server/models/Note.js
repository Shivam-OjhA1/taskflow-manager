const mongoose = require('mongoose');

const NoteSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  title: { type: String, required: true },
  content: { type: String, default: '' },
  category: { type: String, default: 'General' },
  status: { type: String, enum: ['open','in-progress','done'], default: 'open' }
}, { timestamps: true });

module.exports = mongoose.model('Note', NoteSchema);
