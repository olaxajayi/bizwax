export type StatusColor = 'red' | 'yellow' | 'green'

export interface Target {
  id: string
  company_name: string
  industry: string
  location: string
  rating: number
  buyout_score: number
  status_color: StatusColor
  last_updated: string
  latitude: number
  longitude: number
}

export interface SentimentAnalysis {
  id: string
  target_id: string
  overall_score: number
  bull_signals: string[]
  bear_signals: string[]
  created_at: string
}

export interface ReviewMetric {
  id: string
  target_id: string
  month_year: string
  new_reviews_count: number
}

export interface TargetWithSentiment extends Target {
  sentiment_analysis: SentimentAnalysis | null
  review_metrics: ReviewMetric[]
}