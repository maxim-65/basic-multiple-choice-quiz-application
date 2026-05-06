function QuestionCard({
  question,
  selectedAnswer,
  onSelect,
  currentIndex,
  total,
  timer,
  onPrevious,
  onNext,
  onSubmit,
  isLast,
  error
}) {
  const progress = Math.round(((currentIndex + 1) / total) * 100);

  return (
    <div className="card quiz-card">
      <div className="card-header">
        <div className="progress-label">Question {currentIndex + 1} of {total}</div>
        <div className="timer">Time left: {timer}s</div>
      </div>

      <div className="progress-bar-container">
        <div className="progress-bar" style={{ width: `${progress}%` }} />
      </div>

      <div className="question-section">
        <p className="question-text">{question.question}</p>
      </div>

      <div className="options-list">
        {question.options.map((option) => (
          <button
            key={option}
            type="button"
            className={`option-button ${selectedAnswer === option ? 'selected' : ''}`}
            onClick={() => onSelect(option)}
          >
            {option}
          </button>
        ))}
      </div>

      {error && <div className="error">{error}</div>}

      <div className="actions">
        <button className="secondary-button" onClick={onPrevious} disabled={currentIndex === 0}>
          Previous
        </button>
        {isLast ? (
          <button className="primary-button" onClick={onSubmit}>
            Submit Quiz
          </button>
        ) : (
          <button className="primary-button" onClick={onNext}>
            Next
          </button>
        )}
      </div>
    </div>
  );
}

export default QuestionCard;
