# Flowra - Your Calm Productivity Hub

A modern, AI-powered productivity application designed to help you stay calm, focused, and motivated while managing your tasks and well-being.

## Features

- **Task Management Dashboard** - Organize and track your daily tasks with an intuitive interface
- **Mood Tracking** - Monitor your emotional state throughout the day
- **Daily Summary** - Review your accomplishments and productivity metrics
- **AI Assistant** - Get intelligent suggestions and support for your productivity goals
- **Rewards System** - Earn badges and celebrate your achievements
- **Responsive Design** - Works seamlessly on desktop and mobile devices
- **Beautiful UI** - Built with Shadcn/ui and Tailwind CSS for a modern, polished experience

## Tech Stack

- **Frontend Framework:** React 18+ with TypeScript
- **Build Tool:** Vite
- **Styling:** Tailwind CSS
- **UI Components:** Shadcn/ui (Radix UI)
- **State Management:** React Query
- **Forms:** React Hook Form
- **Testing:** Vitest & Playwright
- **Package Manager:** Bun

## Prerequisites

- Node.js 18+ or Bun
- npm, yarn, pnpm, or bun package manager

## Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd flowra
```

2. Install dependencies:
```bash
bun install
# or
npm install
```

3. Start the development server:
```bash
bun run dev
# or
npm run dev
```

The application will open at `http://localhost:5173` (or another available port)

## Available Scripts

- `bun run dev` - Start development server
- `bun run build` - Build for production
- `bun run preview` - Preview production build
- `bun run lint` - Run ESLint
- `bun run test` - Run tests once
- `bun run test:watch` - Run tests in watch mode

## Project Structure

```
src/
├── components/           # React components
│   ├── AIAssistant      # AI-powered assistance component
│   ├── TaskDashboard    # Main task management interface
│   ├── MoodSelector     # Emotion tracking component
│   ├── DailySummary     # Daily accomplishments summary
│   ├── Rewards          # Achievement and badge system
│   ├── Navbar           # Navigation component
│   └── ui/              # Shadcn/ui components
├── pages/               # Page components
│   ├── Dashboard        # Main dashboard page
│   ├── Landing          # Landing/welcome page
│   ├── Index            # Home page
│   └── NotFound         # 404 page
├── hooks/               # Custom React hooks
├── lib/                 # Utility functions and helpers
│   ├── ai-responses.ts  # AI response utilities
│   ├── storage.ts       # Local storage utilities
│   └── utils.ts         # Common utilities
├── test/                # Test files
├── App.tsx              # Main app component
├── main.tsx             # Entry point
└── index.css            # Global styles
```

## Development

### Creating Components

Use Shadcn/ui components for consistent styling:
```bash
npx shadcn-ui@latest add <component-name>
```

### Environment Variables

Create a `.env` or `.env.local` file for environment-specific configuration if needed.

### Code Quality

- ESLint is configured for code linting
- TypeScript ensures type safety
- Tests run with Vitest
- E2E tests available with Playwright

## Testing

Run tests with:
```bash
bun run test
```

For watch mode during development:
```bash
bun run test:watch
```

E2E tests can be run with:
```bash
bunx playwright test
```

## Build for Production

```bash
bun run build
```

This creates an optimized production build in the `dist` directory.

## Contributing

Contributions are welcome! Please:
1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

This project is licensed under the MIT License - see the LICENSE file for details.

## Support

For issues, questions, or suggestions, please open an issue on the repository.
