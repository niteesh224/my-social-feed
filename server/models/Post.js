const mongoose = require('mongoose');

const postSchema = new mongoose.Schema({
  text: String,
  mediaUrl: String,
  mediaType: String, // 'image' or 'video'
  createdAt: { type: Date, default: Date.now },
  updatedAt: Date
});

module.exports = mongoose.model('Post', postSchema);
