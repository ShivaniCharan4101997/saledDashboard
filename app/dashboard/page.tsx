import { SalesDashboard } from "@/components/sales-dashboard"

export const metadata = {
  title: "Sales Dashboard | Analytics",
  description: "View and analyze sales performance with interactive charts",
}

export default function DashboardPage() {
  return (
    <main className="min-h-screen bg-background p-6 md:p-8">
      <div className="max-w-7xl mx-auto">
        <SalesDashboard />
      </div>
    </main>
  )
}
