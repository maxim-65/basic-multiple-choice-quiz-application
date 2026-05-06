# Quiz Application

A polished full-stack quiz application with 40 diverse questions across Science, Math, GK, and Tech categories, featuring category/difficulty selection, timed questions, session tracking, and review mode.

## Project Structure

- `/backend` - Express server and quiz API
- `/frontend` - React application powered by Vite

## New Features

- **40 Diverse Questions**: 10 per category (Science, Math, GK, Tech), with easy/medium/hard difficulties
- Category and difficulty filtering
- Question shuffling and answer option shuffling
- Timed quiz experience with 10-15 second timer per question
- Session tracking with unique session IDs
- LocalStorage persistence to prevent refresh data loss
- Dark mode toggle
- Detailed review after submission with correct/incorrect highlighting
- Performance feedback: "Needs Improvement" (0-15), "Good Job" (16-30), "Excellent" (31-40)
- Progress bar and smooth UI transitions

## Setup Instructions

### Backend

1. Open a terminal in the `/backend` folder:
   ```bash
   cd backend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the backend server:
   ```bash
   npm start
   ```
   The backend will automatically find an available port starting from 4000 and log the running URL (e.g., `http://localhost:4000` or `http://localhost:4001` if 4000 is in use).

### Frontend

1. Open a separate terminal in the `/frontend` folder:
   ```bash
   cd frontend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the frontend development server:
   ```bash
   npm run dev
   ```
4. Open the displayed Vite URL in your browser (typically `http://localhost:5173`).

If the backend is running on a non-default port, set the frontend API base URL before launching:
```bash
export VITE_API_BASE=http://localhost:4002
npm run dev
```
On Windows PowerShell use `setx VITE_API_BASE "http://localhost:4002"` or set it in `.env`.
## API Endpoints

- `GET /questions` - Returns all questions (shuffled)
- `GET /questions?category=Science&difficulty=easy&limit=5` - Filtered and limited questions
- `GET /questions?sessionId=<id>` - Restores an existing quiz session
- `POST /submit` - Validates answers and returns score, results, and performance message

### Query Parameters for GET /questions

- `category`: Science | Math | GK | Tech
- `difficulty`: easy | medium | hard
- `limit`: Number of questions to return (optional)
- `sessionId`: Restore existing session

### Example API Usage

```bash
# Get 5 easy Science questions
GET /questions?category=Science&difficulty=easy&limit=5

# Restore session
GET /questions?sessionId=abc123

# Submit answers
POST /submit
{
  "sessionId": "abc123",
  "answers": [
    { "questionId": 1, "answer": "H2O" }
  ]
}
```

## Dependencies

- Backend: `express`, `cors`
- Frontend: `react`, `react-dom`, `vite`, `@vitejs/plugin-react`

## Troubleshooting

### Port Already in Use
If the backend fails to start with "EADDRINUSE", it means the default port (4000) is busy. The server will automatically try the next available port (4001, 4002, etc.) and log the actual running URL. Update your frontend API base URL accordingly if needed.

### Backend Not Starting
- Ensure Node.js is installed.
- Run `npm install` in the backend folder.
- Check for any syntax errors in `server.js`.

### Frontend Not Connecting to Backend
- Verify the backend is running and note the logged port.
- The frontend automatically tries ports 4000-4009 to find the backend.
- If issues persist, set the `VITE_API_BASE` environment variable to the correct backend URL.

### Questions Not Loading
- Check browser console for API errors.
- Ensure the backend is running and accessible.
- Verify the dataset has exactly 40 questions.

### Timer Issues
- Timers reset on question navigation.
- Timer stops on quiz submission.
- Refreshing the page may lose timer state due to localStorage limitations.

## Screenshots

- `start-screen.png` - Category and difficulty selection
- `quiz-screen.png` - Timed question with progress bar
- `summary-screen.png` - Results with review mode

> Add actual screenshots after testing the app.
