// lib/models/Team.js
import mongoose from 'mongoose';

const teamSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    trim: true,
  },
  members: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
  }],
  permissions: {
    type: Map,
    of: String, // e.g., { userId: 'read', userId: 'write' }
  },
}, { timestamps: true });

export default mongoose.models.Team || mongoose.model('Team', teamSchema);