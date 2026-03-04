# Cinematic Intelligence (AI Movie Insight Builder)

## Setup Instructions
1. Clone the repository and install dependencies using `npm install`.
2. Create a `.env.local` file in the root directory and add your API keys:
   ```env
   OMDB_API_KEY=your_omdb_api_key
   GROQ_API_KEY=your_groq_api_key
Start the development server using npm run dev and navigate to http://localhost:3000.

Tech Stack Rationale
Next.js (App Router) & React: Chosen for seamless full-stack capabilities, allowing secure API routes to scrape data and communicate with AI providers without exposing sensitive API keys to the client.

Tailwind CSS & Framer Motion: Selected to deliver a highly responsive, premium, and cinematic user interface with performant animations, avoiding the bundle-bloat of heavy 3D libraries while maintaining a modern aesthetic.

Groq SDK (Llama 3.1) & Cheerio: Groq provides ultra-fast LLM inference for generating refined plots and audience sentiment summaries, while Cheerio offers a lightweight, fast solution for scraping IMDb user reviews directly within the Node.js backend.

Assumptions
Users will input valid IMDb IDs formatted correctly (e.g., starting with "tt" like tt0133093).

The OMDB API remains available and the IMDb user reviews page maintains its current DOM structure for successful scraping.

The application will be deployed on a Next.js-optimized hosting platform (like Vercel) that natively supports serverless API routes and environment variables.