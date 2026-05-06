// Main App component for the Quiz Application
// Manages quiz state, navigation, and API interactions

import { useEffect, useRef, useState } from 'react';
import StartScreen from './components/StartScreen';
import QuestionCard from './components/QuestionCard';
import SummaryView from './components/SummaryView';
import { fetchQuestions, submitQuiz } from './api';
import { getPerformanceMessage, shuffleArray } from './utils';
import './index.css';

// Quiz configuration constants
const CATEGORIES = ['Science', 'Math', 'GK', 'Tech'];
const DIFFICULTIES = ['easy', 'medium', 'hard'];
const LOCAL_STORAGE_KEY = 'quiz-app-state';
const INITIAL_TIMER = 15;
const DEFAULT_SETTINGS = { category: 'Science', difficulty: 'easy' };

function App() {
  const [stage, setStage] = useState('start');
  const [settings, setSettings] = useState(DEFAULT_SETTINGS);
  const [questions, setQuestions] = useState([]);
  const [answers, setAnswers] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [sessionId, setSessionId] = useState('');
  const [timer, setTimer] = useState(INITIAL_TIMER);
  const [submission, setSubmission] = useState(null);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [darkMode, setDarkMode] = useState(false);
  const [restored, setRestored] = useState(false);
  const timerRef = useRef(null);

  useEffect(() => {
    const savedState = localStorage.getItem(LOCAL_STORAGE_KEY);
    if (savedState) {
      const parsed = JSON.parse(savedState);
      setStage(parsed.stage || 'start');
      setSettings(parsed.settings || DEFAULT_SETTINGS);
      setSessionId(parsed.sessionId || '');
      setAnswers(parsed.answers || []);
      setCurrentIndex(parsed.currentIndex || 0);
      setSubmission(parsed.submission || null);
      setDarkMode(parsed.darkMode || false);
    }
    setRestored(true);
  }, []);

  useEffect(() => {
    document.body.classList.toggle('dark-mode', darkMode);
  }, [darkMode]);

  useEffect(() => {
    if (!restored) return;

    localStorage.setItem(
      LOCAL_STORAGE_KEY,
      JSON.stringify({ stage, settings, sessionId, answers, currentIndex, submission, darkMode })
    );
  }, [stage, settings, sessionId, answers, currentIndex, submission, darkMode, restored]);

  useEffect(() => {
    if (!restored || stage !== 'quiz' || !sessionId) return;
    if (questions.length === 0) {
      restoreSession();
    }
  }, [restored, stage, sessionId, questions.length]);

  useEffect(() => {
    if (stage !== 'quiz' || questions.length === 0) return;

    if (timerRef.current) {
      clearInterval(timerRef.current);
    }

    timerRef.current = setInterval(() => {
      setTimer((prev) => prev - 1);
    }, 1000);

    return () => clearInterval(timerRef.current);
  }, [stage, currentIndex, questions.length]);

  useEffect(() => {
    if (stage !== 'quiz' || timer > 0) return;
    handleTimerExpire();
  }, [timer, stage]);

  async function restoreSession() {
    try {
      setLoading(true);
      const restoredData = await fetchQuestions({ sessionId });
      const loadedQuestions = restoredData.questions.map((question) => ({
        ...question,
        options: shuffleArray(question.options)
      }));
      setQuestions(loadedQuestions);

      if (answers.length !== loadedQuestions.length) {
        setAnswers(loadedQuestions.map((question) => ({ questionId: question.id, answer: '' })));
      }
    } catch (err) {
      console.error('Failed to restore session:', err);
      setError(err.message);
      setStage('start');
      setSessionId('');
      setAnswers([]);
      setQuestions([]);
    } finally {
      setLoading(false);
    }
  }

  async function handleStartQuiz() {
    setError('');
    setLoading(true);

    try {
      const quizData = await fetchQuestions(settings);
      const loadedQuestions = quizData.questions.map((question) => ({
        ...question,
        options: shuffleArray(question.options)
      }));

      setSessionId(quizData.sessionId);
      setQuestions(loadedQuestions);
      setAnswers(loadedQuestions.map((question) => ({ questionId: question.id, answer: '' })));
      setCurrentIndex(0);
      setTimer(INITIAL_TIMER);
      setStage('quiz');
    } catch (err) {
      console.error('Failed to start quiz:', err);
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  function handleSettingChange(key, value) {
    setSettings((prev) => ({ ...prev, [key]: value }));
  }

  function handleOptionSelect(option) {
    if (!questions[currentIndex]) return;

    setAnswers((prev) => {
      const currentQuestionId = questions[currentIndex].id;
      const updatedAnswers = prev.map((entry) =>
        entry.questionId === currentQuestionId ? { ...entry, answer: option } : entry
      );

      if (!updatedAnswers.some((entry) => entry.questionId === currentQuestionId)) {
        updatedAnswers.push({ questionId: currentQuestionId, answer: option });
      }

      return updatedAnswers;
    });

    setError('');
  }

  function handlePrevious() {
    setError('');
    setCurrentIndex((prev) => Math.max(prev - 1, 0));
    setTimer(INITIAL_TIMER);
  }

  function handleNext() {
    const currentQuestionId = questions[currentIndex]?.id;
    const currentAnswer = answers.find((entry) => entry.questionId === currentQuestionId)?.answer;

    if (!currentAnswer) {
      setError('Please select an answer before moving to the next question.');
      return;
    }

    setError('');
    setCurrentIndex((prev) => Math.min(prev + 1, questions.length - 1));
    setTimer(INITIAL_TIMER);
  }

  async function handleSubmit() {
    if (!sessionId) {
      setError('Session ID is missing. Restart the quiz to create a new session.');
      return;
    }

    const allAnswered = answers.length === questions.length && answers.every((entry) => entry.answer);
    if (!allAnswered) {
      setError('Please answer all questions before submitting.');
      return;
    }

    setError('');
    if (timerRef.current) {
      clearInterval(timerRef.current);
    }
    setLoading(true);

    try {
      const result = await submitQuiz(sessionId, answers);
      setSubmission({ ...result, performanceMessage: getPerformanceMessage(result.score, result.total) });
      setStage('summary');
    } catch (err) {
      console.error('Submit error:', err);
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  function handleTimerExpire() {
    if (questions.length === 0) return;

    if (currentIndex === questions.length - 1) {
      setError('Time is up on the last question. Answer it to submit.');
      setTimer(INITIAL_TIMER);
      return;
    }

    setCurrentIndex((prev) => Math.min(prev + 1, questions.length - 1));
    setTimer(INITIAL_TIMER);
  }

  function handleRestart() {
    localStorage.removeItem(LOCAL_STORAGE_KEY);
    setStage('start');
    setSettings(DEFAULT_SETTINGS);
    setQuestions([]);
    setAnswers([]);
    setCurrentIndex(0);
    setSessionId('');
    setTimer(INITIAL_TIMER);
    setSubmission(null);
    setError('');
  }

  function handleRetry() {
    setError('');
    handleStartQuiz();
  }

  function toggleDarkMode() {
    setDarkMode((prev) => !prev);
  }

  if (loading) {
    return <div className="container loading-screen">Loading quiz...</div>;
  }

  if (stage === 'start') {
    return (
      <StartScreen
        settings={settings}
        categories={CATEGORIES}
        difficulties={DIFFICULTIES}
        onChange={handleSettingChange}
        onStart={handleStartQuiz}
        darkMode={darkMode}
        onToggleDarkMode={toggleDarkMode}
        error={error}
        onRetry={handleRetry}
      />
    );
  }

  if (stage === 'quiz') {
    const currentQuestion = questions[currentIndex];
    const selectedAnswer = currentQuestion
      ? answers.find((entry) => entry.questionId === currentQuestion.id)?.answer || ''
      : '';

    return (
      <div className="container">
        <QuestionCard
          question={currentQuestion}
          selectedAnswer={selectedAnswer}
          onSelect={handleOptionSelect}
          currentIndex={currentIndex}
          total={questions.length}
          timer={timer}
          onPrevious={handlePrevious}
          onNext={handleNext}
          onSubmit={handleSubmit}
          isLast={currentIndex === questions.length - 1}
          error={error}
        />
      </div>
    );
  }

  if (stage === 'summary' && submission) {
    return <SummaryView submission={submission} onRestart={handleRestart} darkMode={darkMode} onToggleDarkMode={toggleDarkMode} />;
  }

  return null;
}

export default App;
