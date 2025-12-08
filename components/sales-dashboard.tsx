"use client"

import { useState } from "react"
import { BarChartComponent } from "./charts/bar-chart"
import { LineChartComponent } from "./charts/line-chart"
import { PieChartComponent } from "./charts/pie-chart"
import { getSalesDataByYear } from "@/lib/sales-data"
import { Button } from "@/components/ui/button"

type ChartType = "bar" | "line" | "pie"

export function SalesDashboard() {
  const [year, setYear] = useState(2024)
  const [chartType, setChartType] = useState<ChartType>("bar")
  const [threshold, setThreshold] = useState(0)

  const salesData = getSalesDataByYear(year)
  const filteredData = salesData.filter((item) => item.sales >= threshold)

  const renderChart = () => {
    const commonProps = { data: filteredData, title: `Sales Data - ${year}` }

    switch (chartType) {
      case "line":
        return <LineChartComponent {...commonProps} />
      case "pie":
        return <PieChartComponent {...commonProps} />
      default:
        return <BarChartComponent {...commonProps} />
    }
  }

  return (
    <div className="w-full space-y-6">
      {/* Header */}
      <div className="space-y-2">
        <h1 className="text-3xl font-bold text-foreground">Sales Dashboard</h1>
        <p className="text-muted-foreground">View and analyze sales performance across multiple years</p>
      </div>

      {/* Controls */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 bg-card p-6 rounded-lg border border-border">
        {/* Year Selection */}
        <div className="space-y-2">
          <label className="text-sm font-medium text-card-foreground">Select Year</label>
          <div className="flex gap-2">
            {[2022, 2023, 2024].map((y) => (
              <Button
                key={y}
                onClick={() => setYear(y)}
                variant={year === y ? "default" : "outline"}
                className="flex-1"
              >
                {y}
              </Button>
            ))}
          </div>
        </div>

        {/* Chart Type Selection */}
        <div className="space-y-2">
          <label className="text-sm font-medium text-card-foreground">Chart Type</label>
          <div className="flex gap-2">
            {(["bar", "line", "pie"] as ChartType[]).map((type) => (
              <Button
                key={type}
                onClick={() => setChartType(type)}
                variant={chartType === type ? "default" : "outline"}
                className="flex-1 capitalize"
              >
                {type}
              </Button>
            ))}
          </div>
        </div>

        {/* Sales Threshold Filter */}
        <div className="space-y-2 md:col-span-2">
          <label className="text-sm font-medium text-card-foreground">
            Sales Threshold: ${threshold.toLocaleString()}
          </label>
          <input
            type="range"
            min="0"
            max="15000"
            step="1000"
            value={threshold}
            onChange={(e) => setThreshold(Number(e.target.value))}
            className="w-full"
          />
          <div className="text-xs text-muted-foreground">
            Showing {filteredData.length} of {salesData.length} months
          </div>
        </div>
      </div>

      {/* Chart */}
      <div>{renderChart()}</div>

      {/* Summary Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-card p-6 rounded-lg border border-border">
          <p className="text-sm text-muted-foreground">Total Sales</p>
          <p className="text-2xl font-bold text-foreground">
            ${filteredData.reduce((sum, item) => sum + item.sales, 0).toLocaleString()}
          </p>
        </div>
        <div className="bg-card p-6 rounded-lg border border-border">
          <p className="text-sm text-muted-foreground">Total Revenue</p>
          <p className="text-2xl font-bold text-foreground">
            ${filteredData.reduce((sum, item) => sum + item.revenue, 0).toLocaleString()}
          </p>
        </div>
        <div className="bg-card p-6 rounded-lg border border-border">
          <p className="text-sm text-muted-foreground">Average Sales</p>
          <p className="text-2xl font-bold text-foreground">
            $
            {(filteredData.reduce((sum, item) => sum + item.sales, 0) / (filteredData.length || 1)).toLocaleString(
              undefined,
              { maximumFractionDigits: 0 },
            )}
          </p>
        </div>
      </div>
    </div>
  )
}
