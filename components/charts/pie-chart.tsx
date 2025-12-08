"use client"

import { PieChart, Pie, Cell, ResponsiveContainer, Legend, Tooltip } from "recharts"

interface PieChartComponentProps {
  data: Array<{ month: string; sales: number; revenue: number }>
  title?: string
}

export function PieChartComponent({ data, title }: PieChartComponentProps) {
  // Transform data for pie chart - sum by sales metric
  const pieData = [
    {
      name: "Total Sales",
      value: data.reduce((sum, item) => sum + item.sales, 0),
    },
    {
      name: "Total Revenue",
      value: data.reduce((sum, item) => sum + item.revenue, 0),
    },
  ]

  const COLORS = ["var(--color-chart-1)", "var(--color-chart-2)"]

  return (
    <div className="w-full h-96 p-4 bg-card rounded-lg border border-border">
      {title && <h3 className="text-lg font-semibold mb-4 text-card-foreground">{title}</h3>}
      <ResponsiveContainer width="100%" height="100%">
        <PieChart>
          <Pie
            data={pieData}
            cx="50%"
            cy="50%"
            labelLine={false}
            label={({ name, value }) => `${name}: $${(value / 1000).toFixed(0)}K`}
            outerRadius={80}
            fill="#8884d8"
            dataKey="value"
          >
            {pieData.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
            ))}
          </Pie>
          <Tooltip formatter={(value) => `$${(value / 1000).toFixed(0)}K`} />
          <Legend />
        </PieChart>
      </ResponsiveContainer>
    </div>
  )
}
