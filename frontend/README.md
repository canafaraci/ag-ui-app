# StudyBuddy

An AI-powered study assistant that helps students learn more effectively through intelligent course management and interactive learning.

## Features

- 📚 Course Management - Create and organize multiple courses
- 📄 PDF Upload - Upload course materials and slides
- 🎥 Video Integration - Add lecture recordings with timestamps
- 💬 AI Chat Assistant - Ask questions and get instant answers
- 🌓 Dark/Light Mode - Comfortable viewing in any environment
- 📱 Responsive Design - Works on desktop and mobile

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/en/) (v16 or higher)
- npm or yarn

### Frontend Setup

1. Install dependencies:
```bash
npm install
```

2. Create a `.env` file based on `.env.example`:
```bash
cp .env.example .env
```

3. Start the development server:
```bash
npm run dev
```

The app will be available at [http://localhost:5173/](http://localhost:5173/)

### Backend Setup

1. Navigate to the server directory:
```bash
cd server
```

2. Install dependencies:
```bash
npm install
```

3. Create uploads directory:
```bash
mkdir uploads
```

4. Start the server:
```bash
npm run dev
```

The API will be available at [http://localhost:3001/](http://localhost:3001/)

## Project Structure

```
├── src/
│   ├── components/      # Reusable UI components
│   ├── screens/         # Main application screens
│   ├── hooks/           # Custom React hooks
│   ├── services/        # API services
│   ├── constants/       # App constants
│   └── types/           # TypeScript types
├── server/              # Backend API
└── public/              # Static assets
```

## API Endpoints

- `POST /api/chat` - Send messages to AI assistant
- `POST /api/materials/upload` - Upload course materials
- `POST /api/courses/generate-content` - Generate course structure from materials

## Building for Production

```bash
npm run build
```

## License

MIT
