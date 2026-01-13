# 📊 Trading Journal - Professional Day Trader

A mobile-first web application built with **Next.js 14** that helps day traders track consistency, enforce strict risk management rules, and analyze their trading performance.

![Trading Journal Dashboard](https://img.shields.io/badge/Next.js-14-black?style=for-the-badge&logo=next.js)
![TypeScript](https://img.shields.io/badge/TypeScript-5-blue?style=for-the-badge&logo=typescript)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-4-38bdf8?style=for-the-badge&logo=tailwindcss)

## ✨ Features

### 🎯 Core Functionality
- **Daily P&L Tracking** - Real-time profit/loss calculation with color-coded displays
- **3-Loss Rule Enforcement** - Automatic trading pause after 3 consecutive losses
- **Monthly Consistency Meter** - Visual progress toward your monthly profit target
- **Fast Trade Logging** - Mobile-optimized form with pill selectors for quick entry
- **Strategy Analytics** - Win rate breakdown by trading strategy (Breakout, Momentum, Mean Reversion, Scalping)
- **Monthly P&L Curve** - Interactive chart showing your cumulative performance

### 📱 Mobile-First Design
- Dark theme optimized for traders (#0f172a background)
- High contrast colors (Green: #22c55e, Red: #ef4444)
- Bottom navigation for thumb-friendly access
- Responsive layout (320px - 768px)
- Fast input mechanisms (<10 seconds to log a trade)

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ 
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone https://github.com/yourusername/trading-journal.git
cd trading-journal
```

2. Install dependencies:
```bash
npm install
```

3. Run the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

### Build for Production

```bash
npm run build
npm start
```

## 📖 Usage

### Dashboard (`/`)
- View today's P&L
- Check your monthly consistency progress
- See recent trades at a glance
- Get alerted if you hit 3 consecutive losses

### Add Trade (`/add-trade`)
1. Enter the asset pair (e.g., BTC/USDT)
2. Select direction (LONG/SHORT)
3. Choose your strategy
4. Add confluence/reasoning (optional)
5. Mark as WIN or LOSS
6. Enter P&L amount in IDR
7. Select risk/reward ratio
8. Save!

### Analytics (`/analytics`)
- **Strategy Performance**: View win rate by strategy
- **Monthly Curve**: See your cumulative P&L trend

## 🏗️ Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS 4
- **UI Components**: Shadcn/ui
- **Icons**: Lucide React
- **Charts**: Recharts
- **Date Handling**: date-fns
- **Storage**: LocalStorage (MVP)

## 📁 Project Structure

```
trading-journal/
├── app/
│   ├── layout.tsx              # Root layout
│   ├── page.tsx                # Dashboard
│   ├── add-trade/              # Trade entry form
│   └── analytics/              # Analytics dashboard
├── components/
│   ├── dashboard/              # Dashboard components
│   ├── forms/                  # Form components
│   ├── layout/                 # Layout components
│   └── ui/                     # Shadcn components
├── lib/
│   ├── analytics.ts            # Business logic
│   ├── storage.ts              # LocalStorage wrapper
│   └── utils.ts                # Utilities
└── types/
    └── trade.ts                # TypeScript types
```

## 🎨 Design System

### Colors
- **Background**: `#0f172a` (Slate-900)
- **Profit**: `#22c55e` (Green-500)
- **Loss**: `#ef4444` (Red-500)
- **Cards**: `rgba(30, 41, 59, 0.5)` (Slate-800/50 with blur)

### Typography
- **Font**: Inter (Google Fonts)
- **Headings**: Bold, 2xl/xl
- **Body**: Base size, medium weight

## 💾 Data Storage

Currently uses **LocalStorage** for MVP simplicity:
- All trades stored locally in browser
- Settings (daily/monthly targets)
- Survives page refreshes
- ~5MB storage limit (thousands of trades)

### Migration to Cloud (Future)
```typescript
// Planned Supabase integration
// Will sync data across devices
// Backup and restore capabilities
```

## 🧪 Testing

The application has been tested for:
- ✅ 3-loss rule trigger accuracy
- ✅ Daily P&L calculations
- ✅ Monthly consistency meter
- ✅ Form validation
- ✅ LocalStorage persistence
- ✅ Mobile responsiveness
- ✅ Chart rendering

## 🔮 Future Enhancements

- [ ] Supabase integration for cloud sync
- [ ] Trade history page with filtering
- [ ] Edit/delete trade functionality
- [ ] Export to CSV
- [ ] Advanced analytics (drawdown, profit factor, etc.)
- [ ] Customizable targets in settings
- [ ] Multi-currency support
- [ ] Push notifications
- [ ] Dark/Light theme toggle

## 📄 License

MIT License - see [LICENSE](LICENSE) file for details

## 🙏 Acknowledgments

- Built with principles from "Professional Day Trader"
- Designed for discipline-focused traders
- Mobile-first approach for real-time logging

## 👤 Author

**Your Name**
- GitHub: [@yourusername](https://github.com/yourusername)
- Twitter: [@yourhandle](https://twitter.com/yourhandle)

---

**⚠️ Disclaimer**: This is a portfolio/educational project. Always practice proper risk management when trading. Past performance does not guarantee future results.
