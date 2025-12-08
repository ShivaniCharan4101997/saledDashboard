import Link from "next/link"
import { Button } from "@/components/ui/button"

export default function Home() {
  return (
    <main className="min-h-screen bg-background flex flex-col items-center justify-center p-6">
      <div className="text-center space-y-6 max-w-2xl">
        <h1 className="text-5xl font-bold text-foreground">Sales Analytics</h1>
        <p className="text-xl text-muted-foreground">
          Visualize and analyze sales data with interactive charts. Filter by threshold, compare years, and explore
          multiple chart types.
        </p>
        <Link href="/dashboard">
          <Button size="lg" className="px-8">
            View Dashboard
          </Button>
        </Link>
      </div>
    </main>
  )
}
