import React, { useState } from 'react';
import axios from 'axios';
import './App.css';

const API_BASE = "http://127.0.0.1:8000"; // Use 127.0.0.1 if localhost fails
function App() {
  const [input, setInput] = useState('');
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleAction = async (endpoint, payload) => {
    setLoading(true);
    setResult(null);
    try {
      const response = await axios.post(`${API_BASE}${endpoint}`, payload);
      setResult(response.data);
    } catch (error) {
      console.error("Error calling API:", error);
      setResult({ error: "Could not connect to the backend server." });
    }
    setLoading(false);
  };

  return (
    <div className="container">
      <h1>🛡️ AI Content Guardian</h1>
      
      <textarea 
        placeholder="Paste your text or prompt here..."
        value={input}
        onChange={(e) => setInput(e.target.value)}
      />

      <div className="button-group">
        <button onClick={() => handleAction('/summarize', { text: input })}>Summarize</button>
        <button onClick={() => handleAction('/sentiment', { text: input })}>Sentiment</button>
        <button onClick={() => handleAction('/search', { query: input })}>Search FAISS</button>
        <button onClick={() => handleAction('/bias-check', { prompt: input })}>Bias Audit</button>
      </div>

      {loading && <p className="loading">AI is thinking...</p>}

      {result && (
        <div className="result-card">
          <h3>Result:</h3>
          {/* Display logic based on which API was called */}
          {result.summary && <p>{result.summary}</p>}
          {result.label && <p>Tone: <strong>{result.label}</strong> (Score: {result.score.toFixed(2)})</p>}
          {result.results && result.results.map((r, i) => <p key={i}>📍 {r.text} <small>(Dist: {r.distance.toFixed(2)})</small></p>)}
          {result.bias_report && result.bias_report.map((b, i) => (
            <p key={i}>👤 {b.identity}: <strong>{b.sentiment}</strong> ({b.score.toFixed(2)})</p>
          ))}
          {result.error && <p className="error">{result.error}</p>}
        </div>
      )}
    </div>
  );
}

export default App;