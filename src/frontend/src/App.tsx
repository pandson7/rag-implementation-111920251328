import React, { useState } from 'react';
import './App.css';

interface QueryResponse {
  answer: string;
  sources: Array<{
    title: string;
    uri: string;
    excerpt: string;
  }>;
}

function App() {
  const [query, setQuery] = useState('');
  const [response, setResponse] = useState<QueryResponse | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const API_URL = 'https://7z9raveuma.execute-api.us-east-1.amazonaws.com/prod';

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!query.trim()) return;

    setLoading(true);
    setError(null);
    setResponse(null);

    try {
      const res = await fetch(`${API_URL}/api/query`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ query }),
      });

      if (!res.ok) {
        throw new Error(`HTTP error! status: ${res.status}`);
      }

      const data = await res.json();
      setResponse(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="App">
      <header className="App-header">
        <h1>RAG Document Query System</h1>
        <p>Ask questions about the uploaded documents</p>
      </header>
      
      <main className="App-main">
        <form onSubmit={handleSubmit} className="query-form">
          <div className="input-group">
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Enter your question about the documents..."
              className="query-input"
              disabled={loading}
            />
            <button 
              type="submit" 
              className="submit-button"
              disabled={loading || !query.trim()}
            >
              {loading ? 'Searching...' : 'Ask Question'}
            </button>
          </div>
        </form>

        {error && (
          <div className="error-message">
            <h3>Error:</h3>
            <p>{error}</p>
          </div>
        )}

        {response && (
          <div className="response-container">
            <div className="answer-section">
              <h3>Answer:</h3>
              <div className="answer-text">
                {response.answer}
              </div>
            </div>

            {response.sources && response.sources.length > 0 && (
              <div className="sources-section">
                <h3>Sources:</h3>
                <div className="sources-list">
                  {response.sources.map((source, index) => (
                    <div key={index} className="source-item">
                      <h4>{source.title}</h4>
                      <p className="source-excerpt">{source.excerpt}</p>
                      {source.uri && (
                        <p className="source-uri">URI: {source.uri}</p>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}
      </main>
    </div>
  );
}

export default App;
