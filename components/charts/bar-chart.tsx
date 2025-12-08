"use client"

import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from "recharts"

interface BarChartComponentProps {
  data: Array<{ month: string; sales: number; revenue: number }>
  title?: string
}

export function BarChartComponent({ data, title }: BarChartComponentProps) {
  return (
    <div className="w-full h-96 p-4 bg-card rounded-lg border border-border">
      {title && <h3 className="text-lg font-semibold mb-4 text-card-foreground">{title}</h3>}
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data} margin={{ top: 20, right: 30, left: 0, bottom: 0 }}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="month" />
          <YAxis />
          <Tooltip />
          <Legend />
          <Bar dataKey="sales" fill="var(--color-chart-1)" />
          <Bar dataKey="revenue" fill="var(--color-chart-2)" />
        </BarChart>
      </ResponsiveContainer>
    </div>
  )
}
