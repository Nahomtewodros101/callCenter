# CallFlow - Modern AI Call Center Platform

CallFlow is a high-performance, AI-powered communication platform designed to humanize customer service. It provides businesses with tools for intelligent call routing, virtual assistants, and outbound campaign management.

## 🚀 Features

- **AI Virtual Assistants**: 24/7 automated support using advanced Natural Language Understanding (NLU).
- **Outbound Campaigns**: Predictive and power dialers to maximize sales team productivity.
- **Intelligent Routing**: Route calls based on time, location, IVR selections, or agent skills.
- **Analytics Dashboard**: Real-time insights into call quality, conversion rates, and agent performance.
- **Marketing Suite**: Fully responsive marketing pages including Blog, Pricing, Solutions, and Help Center.
- **Authentication**: Secure login and signup flows with password visibility toggles and error handling.
- **Modern UI/UX**: Built with a "mobile-first" approach, featuring smooth animations and a professional design system.

## 🛠️ Tech Stack

- **Framework**: [Next.js 14+](https://nextjs.org/) (App Router)
- **Language**: [TypeScript](https://www.typescriptlang.org/)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/)
- **Animations**: [Framer Motion](https://www.framer.com/motion/)
- **UI Components**: [Shadcn UI](https://ui.shadcn.com/) (Radix UI primitives)
- **Icons**: [Lucide React](https://lucide.dev/)
- **State Management**: React Context API (for Authentication)

## 📂 Project Structure

```text
app/
├── (auth)/           # Authentication routes (Login, Signup)
├── (marketing)/      # Public facing pages (About, Blog, Pricing, Solutions)
├── layout.tsx        # Global layout configuration
├── page.tsx          # Homepage
components/
├── ui/               # Reusable UI primitives (Buttons, Inputs, etc.)
├── sidebar.tsx       # Complex navigation component
└── ...               # Feature-specific sections (Testimonials, etc.)
hooks/                # Custom React hooks (use-toast, use-mobile)
lib/                  # Utility functions and shared logic (auth-context, utils)
```

## 🏁 Getting Started

### Prerequisites

- Node.js 18.17 or later
- npm, yarn, or pnpm

### Installation

1.  **Clone the repository**:

    ```bash
    git clone <your-repository-url>
    cd call
    ```

2.  **Install dependencies**:

    ```bash
    npm install
    # or
    pnpm install
    ```

3.  **Run the development server**:

    ```bash
    npm run dev
    ```

4.  **Open the application**:
    Navigate to [http://localhost:3000](http://localhost:3000) in your browser.

## 🏗️ Build and Deployment

To create an optimized production build:

```bash
npm run build
npm run start
```

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

---

Built with ❤️ for better human connections.
