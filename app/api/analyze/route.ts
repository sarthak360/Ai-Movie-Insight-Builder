import { NextResponse } from 'next/server';
import Groq from 'groq-sdk';
import * as cheerio from 'cheerio';
import { MovieInsight } from '@/types/movies';

const groq = new Groq({ apiKey: process.env.GROQ_API_KEY });

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const id = searchParams.get('id');

  if (!id) return NextResponse.json({ error: 'IMDb ID is required' }, { status: 400 });

  try {
    const omdbRes = await fetch(`https://www.omdbapi.com/?i=${id}&apikey=${process.env.OMDB_API_KEY}`);
    const omdbData = await omdbRes.json();
    
    if (omdbData.Response === 'False') throw new Error(omdbData.Error);

    const reviewsRes = await fetch(`https://www.imdb.com/title/${id}/reviews`);
    const reviewsHtml = await reviewsRes.text();
    const $ = cheerio.load(reviewsHtml);
    const reviews: string[] = [];
    $('.text.show-more__control').each((i, el) => {
      if (i < 8) reviews.push($(el).text());
    });

    const aiResponse = await groq.chat.completions.create({
      model: 'llama-3.1-8b-instant',
      messages: [
        {
          role: 'system',
          content: 'You are an elite film analyst. Analyze the provided plot and user reviews for the specific movie. Return a JSON object strictly with these keys: "sentimentSummary" (a concise 2-3 sentence audience sentiment summary about THIS specific movie based ONLY on the provided reviews, do not invent names or facts), "sentimentClassification" ("positive", "mixed", or "negative"), and "refinedPlot" (a captivating, spoiler-free 2-sentence summary of the provided plot).'
        },
        {
          role: 'user',
          content: `Movie Title: ${omdbData.Title}\nRaw Plot: ${omdbData.Plot}\nReviews:\n${reviews.join('\n\n')}`
        }
      ],
      response_format: { type: "json_object" },
      temperature: 0.2
    });

    const aiData = JSON.parse(aiResponse.choices[0]?.message?.content || '{}');

    const finalData: MovieInsight = {
      title: omdbData.Title,
      poster: omdbData.Poster !== 'N/A' ? omdbData.Poster : 'https://via.placeholder.com/300x450?text=No+Poster',
      cast: omdbData.Actors, 
      year: omdbData.Year,
      rating: omdbData.imdbRating,
      plot: aiData.refinedPlot || omdbData.Plot,
      sentimentSummary: aiData.sentimentSummary || "Insufficient data to formulate a comprehensive sentiment summary.",
      sentimentClassification: aiData.sentimentClassification || "mixed"
    };

    return NextResponse.json(finalData);
  } catch (error: any) {
    return NextResponse.json({ error: error.message || 'Failed to fetch insights' }, { status: 500 });
  }
}