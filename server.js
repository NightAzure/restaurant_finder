require('dotenv').config();
const express = require('express');
const fetch = require('node-fetch');

const app = express();
const PORT = process.env.PORT || 3000;
const YELP_API_KEY = process.env.YELP_API_KEY;

if (!YELP_API_KEY) {
  console.warn('WARNING: YELP_API_KEY is not set. Create a .env file with YELP_API_KEY=your_key');
}

app.use(express.static('.'));

app.get('/api/restaurants', async (req, res) => {
  const city = req.query.city && req.query.city.trim();
  if (!city) {
    return res.status(400).json({ error: 'city parameter is required' });
  }
  if (!YELP_API_KEY) {
    return res.status(500).json({ error: 'YELP_API_KEY is not configured on the server' });
  }

  const url = new URL('https://api.yelp.com/v3/businesses/search');
  url.searchParams.set('location', city);
  url.searchParams.set('categories', 'restaurants');
  url.searchParams.set('radius', '8000');
  url.searchParams.set('limit', '20');
  url.searchParams.set('sort_by', 'best_match');

  try {
    const yelpRes = await fetch(url.toString(), {
      headers: { Authorization: `Bearer ${YELP_API_KEY}` }
    });
    const data = await yelpRes.json();

    if (!yelpRes.ok) {
      const code = (data.error && data.error.code) || '';
      const msg  = (data.error && data.error.description) || 'Yelp API error';
      const status = yelpRes.status === 400 || yelpRes.status === 404 ? 400 : 502;
      return res.status(status).json({ code, error: msg });
    }

    const results = (data.businesses || [])
      .filter(b => b.coordinates && b.coordinates.latitude != null && b.coordinates.longitude != null)
      .map(b => ({
        id: b.id,
        name: b.name,
        rating: b.rating,
        address: b.location.display_address.join(', '),
        lat: b.coordinates.latitude,
        lng: b.coordinates.longitude
      }));

    res.json({ results });
  } catch (err) {
    res.status(500).json({ error: 'Failed to reach Yelp API: ' + err.message });
  }
});

app.listen(PORT, '0.0.0.0', () => {
  console.log(`Restaurant Finder running at http://localhost:${PORT}`);
});
