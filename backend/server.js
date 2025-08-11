const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const validUrl = require('valid-url');
const shortid = require('shortid');

const app = express();
app.use(cors());
app.use(express.json());

const PORT = process.env.PORT || 5000;
const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/urlshortener';

mongoose.connect(MONGODB_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true,
}).then(() => console.log('MongoDB connected'))
  .catch(err => console.log(err));

const urlSchema = new mongoose.Schema({
  original_url: String,
  short_code: String,
  visit_count: { type: Number, default: 0 },
  created_at: { type: Date, default: Date.now }
});

const Url = mongoose.model('Url', urlSchema);

// POST /api/shorten - create short code for long URL
app.post('/api/shorten', async (req, res) => {
  const { originalUrl } = req.body;

  if (!validUrl.isUri(originalUrl)) {
    return res.status(400).json({ error: 'Invalid URL' });
  }

  try {
    let url = await Url.findOne({ original_url: originalUrl });
    if (url) {
      return res.json({ shortCode: url.short_code });
    } else {
      const shortCode = shortid.generate();
      url = new Url({ original_url: originalUrl, short_code: shortCode });
      await url.save();
      return res.json({ shortCode: shortCode });
    }
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Server error' });
  }
});

// GET /:shortcode - redirect to original URL
app.get('/:shortcode', async (req, res) => {
  const shortCode = req.params.shortcode;

  try {
    const url = await Url.findOne({ short_code: shortCode });
    if (url) {
      url.visit_count += 1;
      await url.save();
      return res.redirect(url.original_url);
    } else {
      return res.status(404).json({ error: 'Short URL not found' });
    }
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Server error' });
  }
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});