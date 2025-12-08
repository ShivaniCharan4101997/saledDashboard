# Sales Dashboard Application

A modern sales analytics dashboard built with Next.js 15, TypeScript, and Tailwind CSS. Visualize sales performance across multiple years with interactive charts and real-time filtering.

## Features

- **Multiple Chart Types**: Switch between Bar, Line, and Pie charts to analyze data
- **Year Selection**: Compare sales data across 2022, 2023, and 2024
- **Dynamic Filtering**: Set custom sales thresholds to filter data in real-time
- **Summary Statistics**: View total sales, revenue, and averages at a glance
- **Responsive Design**: Fully responsive layout optimized for all screen sizes
- **Atomic Components**: Built with reusable, atomic components for maintainability

## Tech Stack

- **Next.js 15** - React framework with App Router
- **TypeScript** - Type-safe development
- **Tailwind CSS v4** - Utility-first CSS framework
- **Recharts** - React charting library
- **shadcn/ui** - High-quality UI components

## Project Structure

\`\`\`
├── app/
│   ├── layout.tsx           # Root layout with metadata
│   ├── page.tsx             # Home/landing page
│   ├── dashboard/
│   │   └── page.tsx         # Dashboard page
│   └── globals.css          # Global styles and theme tokens
├── components/
│   ├── charts/
│   │   ├── bar-chart.tsx    # Bar chart component
│   │   ├── line-chart.tsx   # Line chart component
│   │   └── pie-chart.tsx    # Pie chart component
│   ├── ui/                  # shadcn/ui components
│   └── sales-dashboard.tsx  # Main dashboard component
├── lib/
│   ├── sales-data.ts        # Mock data generator
│   └── utils.ts             # Utility functions
└── package.json             # Dependencies
\`\`\`

## Getting Started

### Prerequisites

- Node.js 18+ 
- npm, yarn, or pnpm

### Installation

1. Clone the repository:
\`\`\`bash
git clone <your-repo-url>
cd sales-dashboard
\`\`\`

2. Install dependencies:
\`\`\`bash
npm install
# or
yarn install
# or
pnpm install
\`\`\`

3. Run the development server:
\`\`\`bash
npm run dev
# or
yarn dev
# or
pnpm dev
\`\`\`

4. Open [http://localhost:3000](http://localhost:3000) in your browser

## Usage

### Home Page
The home page provides an introduction to the application and a link to the dashboard.

### Dashboard
The dashboard offers the following features:

1. **Year Selection** - Choose between 2022, 2023, or 2024
2. **Chart Type Toggle** - Switch between Bar, Line, or Pie chart visualizations
3. **Sales Threshold Filter** - Drag the slider to filter data by minimum sales amount
4. **Summary Cards** - View key metrics including total sales, revenue, and averages

### Example Interactions

- **Compare years**: Click different year buttons to see sales trends
- **Change visualization**: Use chart type buttons to find the best view for your analysis
- **Filter data**: Adjust the sales threshold slider to focus on high-performing months

## Data

The application uses mock sales data stored in `lib/sales-data.ts`. The data includes:

- **12 months** of data for each year
- **Sales volume** (units sold)
- **Revenue** (total earnings)

### Using Real Data

To replace mock data with real data:

1. Create an API route in `app/api/sales/route.ts`
2. Update the data fetching logic in `components/sales-dashboard.tsx`
3. Replace mock data generation with API calls

Example API integration:
\`\`\`typescript
// components/sales-dashboard.tsx
const { data: salesData } = await fetch('/api/sales?year=2024').then(res => res.json());
\`\`\`

## Customization

### Adding New Chart Types

1. Create a new component in `components/charts/`
2. Import it in `sales-dashboard.tsx`
3. Add a new case to the chart type switcher

### Modifying Colors

Theme colors are defined in `app/globals.css` using design tokens:
- `--chart-1`, `--chart-2`, `--chart-3`, etc.

### Adjusting Threshold Range

In `components/sales-dashboard.tsx`, modify the range input:
\`\`\`tsx
<input
  type="range"
  min="0"
  max="20000"  // Change this value
  step="1000"
  value={threshold}
  onChange={(e) => setThreshold(Number(e.target.value))}
/>
\`\`\`

## Build and Deployment

### Build for Production

\`\`\`bash
npm run build
# or
yarn build
# or
pnpm build
\`\`\`

### Deploy to Vercel

1. Push your code to GitHub
2. Connect your GitHub repository to Vercel
3. Deploy automatically on each push

[Deploy with Vercel](https://vercel.com/new)

## Future Enhancements

- [ ] API Integration for real-time data
- [ ] Export functionality (CSV, PDF)
- [ ] Advanced filtering options
- [ ] Date range selection
- [ ] User authentication
- [ ] Data caching and optimization
- [ ] Performance analytics

## License

This project is open source and available under the MIT License.

## Support

For issues, questions, or suggestions, please create an issue in the repository.
