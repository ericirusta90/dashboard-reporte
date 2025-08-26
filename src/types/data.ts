interface Timeframe {
  current: number,
  previous: number
}

export interface Data {
  title: string,
  timeframes: {
    daily: Timeframe,
    weekly: Timeframe,
    monthly: Timeframe
  }
}

export type Period = "daily" | "weekly" | "monthly"