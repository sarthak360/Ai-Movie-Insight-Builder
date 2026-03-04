export interface MovieInsight {
  title: string;
  poster: string;
  cast: string;
  year: string;
  rating: string;
  plot: string;
  sentimentSummary: string;
  sentimentClassification: 'positive' | 'mixed' | 'negative';
}