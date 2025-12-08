"use client"

import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from "recharts"

interface LineChartComponentProps {
  data: Array<{ month: string; sales: number; revenue: number }>
  title?: string
}

export function LineChartComponent({ data, title }: LineChartComponentProps) {
  return (
    <div className="w-full h-96 p-4 bg-card rounded-lg border border-border">
      {title && <h3 className="text-lg font-semibold mb-4 text-card-foreground">{title}</h3>}
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={data} margin={{ top: 20, right: 30, left: 0, bottom: 0 }}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="month" />
          <YAxis />
          <Tooltip />
          <Legend />
          <Line type="monotone" dataKey="sales" stroke="var(--color-chart-1)" strokeWidth={2} />
          <Line type="monotone" dataKey="revenue" stroke="var(--color-chart-2)" strokeWidth={2} />
        </LineChart>
      </ResponsiveContainer>
    </div>
  )
}
