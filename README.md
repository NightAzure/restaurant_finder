# Restaurant Finder

A simple web app that uses the Yelp Fusion API to find top-rated restaurants in any city.

## Prerequisites

- [Node.js](https://nodejs.org/) v14 or higher
- A [Yelp Fusion API key](https://www.yelp.com/developers/documentation/v3/authentication)

## Installation

1. **Clone or download** this repository, then navigate into the folder:
   ```bash
   cd restaurant_finder
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Create a `.env` file** in the project root and add your Yelp API key:
   ```
   YELP_API_KEY=your_yelp_api_key_here
   ```

## Running the App

```bash
npm start
```

Then open your browser and go to:
```
http://localhost:3000
```

Type a city name (e.g. `Chicago`, `Tokyo`, `Paris`) and click **Search**.

## What It Shows

- Restaurant name and ranking
- Star rating
- Address
- GPS coordinates

## Notes

- Results are limited to 20 restaurants per search, sorted by rating.
- The search radius is 8 km (~5 miles) from the city center.