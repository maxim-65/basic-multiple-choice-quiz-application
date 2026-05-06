function SummaryView({ submission, onRestart, darkMode, onToggleDarkMode }) {
  return (
    <div className="container">
      <div className="summary-card">
        <div className="start-header">
          <div>
            <h1>Quiz Results</h1>
            <p>{submission.performanceMessage}</p>
          </div>
          <button className="mode-toggle" onClick={onToggleDarkMode}>
            {darkMode ? 'Light Mode' : 'Dark Mode'}
          </button>
        </div>

        <div className="score-block">
          <p>
            Score: <strong>{submission.score}</strong> / <strong>{submission.total}</strong>
          </p>
          <p>Attempts: {submission.attempts}</p>
        </div>

        <div className="results-list">
          {submission.results.map((item) => (
            <div key={item.questionId} className={`result-item ${item.isCorrect ? 'correct' : 'incorrect'}`}>
              <p className="question-text">{item.question}</p>
              <p>
                Your answer: <strong>{item.selectedAnswer || 'No answer'}</strong>
              </p>
              <p>
                Correct answer: <strong>{item.correctAnswer}</strong>
              </p>
            </div>
          ))}
        </div>

        <button className="primary-button restart-button" onClick={onRestart}>
          Restart Quiz
        </button>
      </div>
    </div>
  );
}

export default SummaryView;
