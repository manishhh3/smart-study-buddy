# Smart Study Buddy

A full-stack web application that provides AI-powered tutoring through conversational explanations and automated study material generation. Built with React and Python, it leverages language models and image recognition to deliver contextual learning assistance for students.

<p align="center">
  <img src="screenshots/app-interface.png" width="700" alt="Smart Study Buddy Interface"/>
</p>

## Demo

Run the application locally using the installation instructions below. The app runs on `http://localhost:3000` in development mode.

## Overview

Smart Study Buddy addresses a fundamental problem in education: students lack personalized, adaptive learning resources. This application provides an intelligent tutor that understands individual learning patterns and delivers step-by-step explanations powered by large language models. Students can ask questions in text or upload images of problems—the AI analyzes the input and generates contextually appropriate solutions, supplemented by real-time web search when needed.

## Key Features

- **AI-Powered Explanations**: Generates clear, context-aware answers using advanced language models
- **Image Recognition**: Upload photos of problems and receive detailed step-by-step breakdowns
- **Real-Time Web Search**: Integrates current information beyond model training data
- **Multi-Language Support**: Assists learners in their preferred languages
- **Adaptive Learning**: Responses adjust based on student questions and learning context
- **Study Material Generation**: Automatically creates summaries, flashcards, and practice quizzes
- **Progress Tracking**: Monitors learning progress and identifies knowledge gaps
- **Interactive Dashboard**: User-friendly interface for managing study sessions

## Example Output

**Student Input:**
```
How do I solve this quadratic equation: 2x² + 5x - 3 = 0
```

**AI Response:**
```
To solve this quadratic equation, I'll use the quadratic formula:

Step 1: Identify coefficients
a = 2, b = 5, c = -3

Step 2: Apply the quadratic formula: x = [-b ± √(b² - 4ac)] / 2a

Step 3: Calculate the discriminant
b² - 4ac = 25 - 4(2)(-3) = 25 + 24 = 49

Step 4: Solve
x = [-5 ± √49] / 4
x = [-5 ± 7] / 4

Results:
x₁ = (-5 + 7) / 4 = 0.5
x₂ = (-5 - 7) / 4 = -3

Check your answer by substituting back into the original equation.
```

## Why I Built This

During my studies, I noticed a consistent challenge among peers: access to immediate, personalized explanations for difficult concepts. Tutors are expensive, generic study apps lack context-awareness, and traditional textbooks don't adapt to individual learning styles. I built Smart Study Buddy to bridge this gap—combining the accessibility of software with the intelligence of modern AI to provide affordable, on-demand tutoring.

This project also served as a practical exploration of full-stack development, integrating modern frontend technologies with AI APIs, NLP processing, and scalable backend architecture.

## Tech Stack

**Frontend:**
- React.js 18.2+ with TypeScript
- Tailwind CSS for responsive design
- Zustand for efficient state management
- Vite for optimized build tooling

**Backend:**
- Python with FastAPI framework
- SQLAlchemy ORM for database operations
- OpenAI and Claude API integrations

**Advanced Technologies:**
- Natural Language Processing (NLP) for input parsing
- Computer Vision for image analysis
- PDF processing with pdfjs-dist
- Axios for API communication

## Architecture

The application follows a modular, scalable architecture with clear separation of concerns:

```
User Input (Text/Image)
    ↓
Frontend UI (React + TypeScript)
    ↓
REST API Layer (Python Backend)
    ↓
Input Processing (NLP & Vision)
    ↓
LLM Processing (OpenAI/Claude)
    ↓
Optional Web Search
    ↓
Response Formatting
    ↓
Interactive UI Display
```

## Project Structure

```
smart-study-buddy/
├── src/
│   ├── components/        # Reusable React components
│   ├── pages/             # Page-level components
│   ├── api.ts             # Centralized API service
│   ├── types.ts           # TypeScript type definitions
│   ├── App.tsx            # Main application
│   └── main.tsx           # Entry point
├── screenshots/           # Project screenshots
├── package.json           # Frontend dependencies
├── tsconfig.json          # TypeScript config
├── tailwind.config.js     # Tailwind configuration
├── vite.config.ts         # Vite configuration
└── README.md
```

## Getting Started

### Prerequisites
- Node.js v16 or higher
- npm or yarn
- Python 3.8+
- API keys for LLM services (OpenAI and/or Claude)

### Installation

```bash
# Clone the repository
git clone https://github.com/manishhh3/smart-study-buddy.git
cd smart-study-buddy

# Install dependencies
npm install

# Setup environment variables
cp .env.example .env
# Update .env with your API keys
```

### Running the Application

```bash
# Development server
npm run dev

# Production build
npm run build

# Preview production build
npm run preview
```

The application runs at `http://localhost:3000`

## Development Commands

```bash
npm run dev          # Start development server with hot reload
npm run build        # Create optimized production build
npm run type-check   # TypeScript type validation
npm run lint         # ESLint code quality check
npm run test         # Execute test suite
```

## Challenges Faced

**Challenge 1: LLM Response Formatting**
Different language models produce varying output formats. I implemented a response parser that normalizes outputs into consistent, step-by-step structures visible to users. This required careful prompt engineering and fallback handling.

**Challenge 2: Image Processing Accuracy**
Accurately extracting mathematical equations and diagrams from photos proved challenging. I solved this by combining multiple vision APIs and implementing confidence scoring to flag ambiguous inputs for clarification.

**Challenge 3: Real-Time Web Search Integration**
Efficiently embedding web search without significant latency required implementing parallel API calls and intelligent caching. I optimized this by determining when web search is necessary through keyword analysis.

**Challenge 4: State Management at Scale**
Managing complex UI state across multiple study modes led me to implement Zustand for centralized, efficient state handling instead of prop drilling.

## What I Learned

- **LLM Integration**: Prompt engineering, token management, and handling different model APIs
- **Full-Stack Development**: End-to-end system design from database to UI
- **Type Safety**: Leveraging TypeScript for robust frontend architecture
- **API Design**: Building scalable REST endpoints handling multiple request types
- **User Experience**: Importance of clear, step-by-step responses for educational applications
- **Performance Optimization**: Implementing caching, lazy loading, and efficient API calls
- **Error Handling**: Gracefully managing API failures and providing user-friendly feedback

## Future Improvements

- Voice input and audio explanations for accessibility
- Personalized learning path recommendations based on student progress
- Integration with educational platforms (Canvas, Blackboard)
- Mobile application for iOS and Android
- Offline mode with cached explanations
- Advanced analytics dashboard for educators
- Collaborative study features for group learning
- Support for advanced mathematics and scientific notation rendering

## Contributing

Contributions are welcome. To contribute:

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/improvement`
3. Commit changes: `git commit -m 'Add improvement'`
4. Push to branch: `git push origin feature/improvement`
5. Open a Pull Request

Please include a clear description of changes and any relevant testing.

## Production Considerations

This project demonstrates professional development practices:

- Type-safe code throughout with TypeScript
- Component-based architecture for maintainability and reusability
- Clean API layer abstraction for data management
- Centralized state management for complex interactions
- Environment configuration for flexible deployments
- Error handling and user feedback mechanisms
- Performance optimization for responsive UI

## License

This project is licensed under the MIT License. See [LICENSE](LICENSE) for details.

## Contact

For questions about this project, technical discussions, or opportunities:
- Open an issue on GitHub
- Reach out through direct contact

---

This project demonstrates a complete full-stack architecture suitable for portfolio and internship applications, showcasing proficiency in modern web development, API integration, and system design.
