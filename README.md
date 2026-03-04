# 🎬 Cinematic Intelligence (AI Movie Insight Builder)

Welcome to my submission for the AI Movie Insight Builder assignment! I designed this application to transform a simple IMDb ID into a visually stunning, AI-powered dashboard of movie insights. 

## ✨ Core Features
- **Instant Data Retrieval:** Fetches real-time movie metadata (poster, year, cast, rating) using the OMDB API.
- **Live Review Scraping:** Extracts raw audience reviews directly from IMDb.
- **AI-Powered Analysis:** Uses Llama 3.1 to process reviews and generate a concise sentiment summary, classify the overall verdict, and refine the plot.
- **Premium UI/UX:** Features a responsive, cinematic glassmorphism design with pseudo-3D hover effects.

---

## 🛠️ Tech Stack & Rationale

When planning this project, my goal was to strike a balance between a premium user experience and clean, maintainable engineering. Here is why I chose this specific stack:

- **Next.js (App Router) & React:** I chose Next.js for its seamless full-stack capabilities. It allowed me to build secure server-side API routes to handle the web scraping and AI processing without ever exposing my secret API keys to the frontend.
- **Tailwind CSS & Framer Motion:** I wanted the UI to feel modern and immersive. Instead of over-engineering with heavy 3D libraries, I used Tailwind for rapid styling and Framer Motion for highly performant, reactive animations and perspective shifts.
- **Groq SDK (Llama 3.1) & Cheerio:** I utilized Groq for its blazing-fast LLM inference, ensuring the user isn't kept waiting for their AI analysis. I paired this with Cheerio on the backend, which is incredibly lightweight and fast for parsing the IMDb HTML DOM.

---

## 🚀 Setup Instructions

To run this project locally on your machine, follow these steps:

1. **Clone the repository** and install the necessary dependencies:
   ```bash
   npm install
Configure Environment Variables: Create a .env.local file in the root directory and add your API keys:

Code snippet
OMDB_API_KEY=your_omdb_api_key
GROQ_API_KEY=your_groq_api_key
Start the development server:


npm run dev
Open your browser and navigate to http://localhost:3000.

🧠 Assumptions Made
During development, I operated under the following assumptions:

Users will input a valid IMDb ID format (e.g., starting with "tt" like tt0133093).

The OMDB API remains stable and accessible for fetching core metadata.

The structural HTML DOM of the IMDb user reviews page (/reviews) remains consistent enough for Cheerio to successfully target and scrape the review text.

The application will be deployed in a serverless environment (like Vercel) that natively supports Node.js backend routes and secure environment variable management.
