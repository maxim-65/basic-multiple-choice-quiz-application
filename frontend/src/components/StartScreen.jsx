function StartScreen({ settings, categories, difficulties, onChange, onStart, darkMode, onToggleDarkMode, error, onRetry }) {
  return (
    <div className="container start-screen">
      <div className="start-card">
        <div className="start-header">
          <div>
            <h1>Welcome to the Quiz</h1>
            <p>Select a category and difficulty to begin.</p>
          </div>
          <button className="mode-toggle" onClick={onToggleDarkMode}>
            {darkMode ? 'Light Mode' : 'Dark Mode'}
          </button>
        </div>

        <div className="field-group">
          <label htmlFor="category">Category</label>
          <select id="category" value={settings.category} onChange={(event) => onChange('category', event.target.value)}>
            {categories.map((category) => (
              <option key={category} value={category}>
                {category}
              </option>
            ))}
          </select>
        </div>

        <div className="field-group">
          <label htmlFor="difficulty">Difficulty</label>
          <select id="difficulty" value={settings.difficulty} onChange={(event) => onChange('difficulty', event.target.value)}>
            {difficulties.map((difficulty) => (
              <option key={difficulty} value={difficulty}>
                {difficulty.charAt(0).toUpperCase() + difficulty.slice(1)}
              </option>
            ))}
          </select>
        </div>

        <button className="primary-button start-button" onClick={onStart}>
          Start Quiz
        </button>

        {error && (
          <div className="error-message">
            <p>{error}</p>
            <button className="secondary-button" onClick={onRetry}>
              Retry
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

export default StartScreen;
