import React, { useEffect, useState } from 'react';
import { useLocation, useParams } from 'react-router-dom';
import api from '../api/axiosConfig';
import '../styles.css';

export default function ResultPage() {
  const { id } = useParams();
  const location = useLocation();
  const [result, setResult] = useState(location.state || null);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!result) {
      const fetchResult = async () => {
        try {
          const { data } = await api.get(`/exam/result/${id}`);
          setResult(data.result ?? data);
        } catch (err) {
          setError(err.message || "Failed to fetch result");
        }
      };
      fetchResult();
    }
  }, [id]);

  if (error) return <div className="card">Error: {error}</div>;
  if (!result) return <div className="card">Loading result…</div>;

  const score = result.score;
  const total = result.total;

  return (
    <div className="card">
      <h2>Exam Result</h2>
      <p><strong>Score:</strong> {score} / {total}</p>
      {result.startedAt && (
        <p><strong>Started:</strong> {new Date(result.startedAt).toLocaleString()}</p>
      )}
      {result.submittedAt && (
        <p><strong>Submitted:</strong> {new Date(result.submittedAt).toLocaleString()}</p>
      )}

      {/* ✅ Correct / Wrong Answer Panel */}
      {result.answers && (
        <div className="answers-panel">
          <h3>Answer Review</h3>
          <ul>
            {result.answers.map((ans, idx) => {
              const isCorrect = ans.userAnswer === ans.correctAnswer;
              return (
                <li key={idx} className={isCorrect ? "correct" : "wrong"}>
                  <p><strong>Q{idx + 1}:</strong> {ans.question}</p>
                  <p><strong>Your Answer:</strong> {ans.userAnswer}</p>
                  <p><strong>Correct Answer:</strong> {ans.correctAnswer}</p>
                  <p style={{ color: isCorrect ? "green" : "red" }}>
                    {isCorrect ? "✔ Correct" : "✘ Wrong"}
                  </p>
                </li>
              );
            })}
          </ul>
        </div>
      )}
    </div>
  );
}

