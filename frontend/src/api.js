const API_BASE = import.meta.env.VITE_API_BASE || 'http://localhost:4000';
const PORT_START = 4000;
const PORT_END = 4009;

function buildQuery(params) {
  const query = new URLSearchParams();
  Object.entries(params).forEach(([key, value]) => {
    if (value) {
      query.append(key, value);
    }
  });
  return query.toString();
}

async function tryFetch(url, options = {}) {
  const originalUrl = new URL(url);
  for (let port = PORT_START; port <= PORT_END; port += 1) {
    const testUrl = new URL(originalUrl.toString());
    testUrl.port = port;

    try {
      const response = await fetch(testUrl.toString(), options);
      return response;
    } catch (err) {
      console.warn(`Backend connection failed on port ${port}:`, err.message);
    }
  }

  throw new Error('Unable to connect to backend server. Please make sure the backend is running.');
}

export async function fetchQuestions({ category, difficulty, sessionId }) {
  const queryString = buildQuery({ category, difficulty, sessionId });
  const url = `${API_BASE}/questions?${queryString}`;
  console.log('Fetching questions:', url);

  const response = await tryFetch(url);
  if (!response.ok) {
    const body = await response.json();
    console.error('Failed to fetch questions:', body);
    throw new Error(body.message || 'Failed to load questions.');
  }

  const data = await response.json();
  if (!data.questions || !Array.isArray(data.questions)) {
    throw new Error('Invalid response from backend.');
  }

  console.log('Fetched questions count:', data.questions.length);
  return data;
}

export async function submitQuiz(sessionId, answers) {
  const url = `${API_BASE}/submit`;
  console.log('Submitting quiz:', { sessionId, answerCount: answers.length });

  const response = await tryFetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ sessionId, answers })
  });

  if (!response.ok) {
    const body = await response.json();
    console.error('Failed to submit quiz:', body);
    throw new Error(body.message || 'Failed to submit quiz.');
  }

  const data = await response.json();
  console.log('Submission response:', data);
  return data;
}
