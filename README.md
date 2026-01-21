# Chess Champs - Youth Chess Assessment Platform

A fun, engaging chess assessment application designed for 3rd grade students learning chess. Built with Next.js, TypeScript, and interactive chess components.

## Features

### For Teachers
- **Classroom Management**: Create and manage multiple classrooms with students
- **Assessment Builder**: Create custom assessments with up to 10 questions
- **Question Bank**: Pre-loaded with 20+ chess questions across three difficulty levels (Easy, Medium, Hard)
- **Question Generator**: Generate additional questions or create custom ones
- **Flexible Scoring**: Configure automatic vs. teacher scoring ratios
- **Analytics Dashboard**: Visual charts showing score distribution and student performance
- **Teacher Override**: Manually adjust student scores with weighted final calculations
- **Multi-language Support**: Full English and Hebrew translations with RTL support

### For Students
- **Fun Interface**: Colorful, non-intimidating design with encouraging messages
- **Interactive Chess Board**: Click-and-move interface for answering chess move questions
- **Multiple Choice Questions**: Easy-to-answer format for knowledge checks
- **Real-time Feedback**: Immediate visual confirmation of answer selection
- **Progress Tracking**: Visual progress bar showing question completion

### Question Types
1. **Multiple Choice**: Standard questions about chess rules, pieces, and concepts
2. **Interactive Chess Moves**: Questions requiring students to make actual moves on an interactive board

### Difficulty Levels
- **Easy (10 pts)**: Basic chess knowledge (piece names, board setup, simple moves)
- **Medium (15 pts)**: Intermediate concepts (captures, special moves, tactics)
- **Hard (20 pts)**: Advanced concepts (checkmate patterns, forks, strategy)

## Tech Stack

- **Framework**: Next.js 14
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Chess Logic**: chess.js
- **Chess Board**: react-chessboard
- **State Management**: Zustand with persistence
- **Charts**: Recharts
- **i18n**: next-i18next
- **Icons**: Lucide React

## Getting Started

### Prerequisites
- Node.js 18+ installed
- npm or yarn package manager

### Installation

1. Install dependencies:
```bash
npm install
```

2. Run the development server:
```bash
npm run dev
```

3. Open [http://localhost:3000](http://localhost:3000) in your browser

### Building for Production

```bash
npm run build
npm start
```

## Project Structure

```
chess-champs/
├── components/          # React components
│   ├── ChessBoard.tsx  # Interactive chess board
│   └── QuestionCard.tsx # Question display component
├── data/               # Sample data
│   └── sampleQuestions.ts
├── pages/              # Next.js pages
│   ├── index.tsx       # Landing page
│   ├── assessment/     # Student assessment pages
│   └── teacher/        # Teacher dashboard pages
├── public/
│   └── locales/        # i18n translations
│       ├── en/         # English
│       └── he/         # Hebrew
├── store/              # State management
│   └── appStore.ts
├── styles/             # Global styles
├── types/              # TypeScript types
└── next-i18next.config.js
```

## Usage Guide

### For Teachers

1. **Create a Classroom**
   - Go to "Manage Classrooms"
   - Click "Create Classroom"
   - Add students to your classroom

2. **Create an Assessment**
   - Go to "Create Assessment"
   - Set title and select classroom
   - Choose questions from the question bank
   - Adjust automatic/teacher scoring ratio
   - Save the assessment

3. **Share Assessment**
   - Get the assessment link (e.g., `/assessment/[id]`)
   - Share with students

4. **Review Results**
   - Go to "View Results"
   - Filter by assessment
   - Add teacher scores if needed
   - View analytics and charts

### For Students

1. Visit the assessment link provided by teacher
2. Enter your name
3. Answer questions at your own pace
4. Submit when complete
5. View your score and encouragement message

## Scoring System

The app uses a flexible scoring system:
- **Automatic Score**: Calculated based on correct answers
- **Teacher Score**: Optional manual score from teacher
- **Final Score**: Weighted average based on configured ratio

Example: If ratio is 70% automatic / 30% teacher:
- Student gets 80% automatic score
- Teacher gives 90% manual score
- Final score = (80 × 0.7) + (90 × 0.3) = 56 + 27 = 83%

## Language Support

The app fully supports:
- **English** (LTR - Left to Right)
- **Hebrew** (RTL - Right to Left)

Switch languages using the globe icon in the header.

## Sample Questions

The app comes pre-loaded with 20 diverse questions covering:
- Chess board basics (squares, pieces, setup)
- Piece movements (pawns, rooks, knights, bishops, queens, kings)
- Special moves (castling, en passant, promotion)
- Chess concepts (check, checkmate, forks, pins)
- Strategy and tactics

## Customization

### Adding Questions
1. Go to "Question Bank"
2. Click "Generate Questions"
3. Select difficulty and type
4. Fill in question details
5. Save to question bank

### Modifying Scoring
1. When creating an assessment
2. Adjust the "Scoring Ratio" slider
3. Balance between automatic and teacher scoring

## Future Enhancements

Potential features for future versions:
- User authentication and accounts
- Database persistence (currently uses local storage)
- More question types (drag-and-drop, matching)
- Timed assessments
- Student progress tracking over time
- Export results to PDF/CSV
- AI-powered question generation
- Multiplayer chess challenges
- Video tutorials integration

## Contributing

This is an educational project. Feel free to fork and customize for your needs!

## License

MIT License - feel free to use for educational purposes.

## Support

For questions or issues, please open an issue on the repository.

---

Made with ♟️ for young chess champions!
