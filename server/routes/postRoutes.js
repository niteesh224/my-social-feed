const express = require('express');
const multer = require('multer');
const Post = require('../models/Post');
const router = express.Router();

const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, 'uploads/'),
  filename: (req, file, cb) => cb(null, Date.now() + '-' + file.originalname)
});

const upload = multer({ storage });

router.get('/', async (req, res) => {
  const posts = await Post.find().sort({ createdAt: -1 });
  res.json(posts);
});

router.post('/', upload.single('media'), async (req, res) => {
  const newPost = new Post({
    text: req.body.text,
    mediaUrl: req.file ? `uploads/${req.file.filename}` : null,
    mediaType: req.file ? (req.file.mimetype.startsWith('video') ? 'video' : 'image') : null
  });
  await newPost.save();
  res.json(newPost);
});

router.put('/:id', async (req, res) => {
  const updated = await Post.findByIdAndUpdate(
    req.params.id,
    { text: req.body.text, updatedAt: new Date() },
    { new: true }
  );
  res.json(updated);
});

router.delete('/:id', async (req, res) => {
  await Post.findByIdAndDelete(req.params.id);
  res.json({ message: 'Deleted successfully' });
});

module.exports = router;
