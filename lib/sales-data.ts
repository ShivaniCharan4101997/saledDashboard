// Mock sales data for 2022, 2023, 2024
export interface SalesDataPoint {
  month: string
  sales: number
  revenue: number
}

export interface YearlySalesData {
  year: number
  data: SalesDataPoint[]
}

const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"]

const generateMockData = (year: number, baseMultiplier: number): SalesDataPoint[] => {
  return months.map((month) => ({
    month,
    sales: Math.floor(Math.random() * 8000 * baseMultiplier + 2000 * baseMultiplier),
    revenue: Math.floor(Math.random() * 120000 * baseMultiplier + 50000 * baseMultiplier),
  }))
}

export const salesData: YearlySalesData[] = [
  {
    year: 2022,
    data: generateMockData(2022, 0.8),
  },
  {
    year: 2023,
    data: generateMockData(2023, 1.0),
  },
  {
    year: 2024,
    data: generateMockData(2024, 1.3),
  },
]

export const getSalesDataByYear = (year: number): SalesDataPoint[] => {
  return salesData.find((d) => d.year === year)?.data || []
}

export const getAllSalesData = (): SalesDataPoint[] => {
  return salesData.flatMap((d) =>
    d.data.map((point) => ({
      ...point,
      month: `${point.month} '${d.year.toString().slice(-2)}`,
    })),
  )
}
