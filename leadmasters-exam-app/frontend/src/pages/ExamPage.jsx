import React, { useEffect, useMemo, useState } from 'react';
import api from '../api/axiosConfig';
import QuestionCard from '../components/QuestionCard.jsx';
import Timer from '../components/Timer.jsx';
import { useNavigate } from 'react-router-dom';

export default function ExamPage() {
  const [loading, setLoading] = useState(true);
  const [examId, setExamId] = useState(null);
  const [questions, setQuestions] = useState([]);
  const [answers, setAnswers] = useState({}); // { questionId: index }
  const [durationMs, setDurationMs] = useState(30 * 60 * 1000);
  const [current, setCurrent] = useState(0);
  const nav = useNavigate();

  useEffect(() => {
    const fetchQuestions = async () => {
      setLoading(true);
      const { data } = await api.get('/exam/start');
      setExamId(data.examId);
      setQuestions(data.questions);
      setDurationMs(data.durationMs);
      setLoading(false);
    };
    fetchQuestions();
  }, []);

  const currentQ = questions[current];
  const selected = currentQ ? answers[currentQ._id] : null;

  const onSelect = (idx) => {
    if (!currentQ) return;
    setAnswers(prev => ({ ...prev, [currentQ._id]: idx }));
  };

  const goNext = () => setCurrent(c => Math.min(c + 1, questions.length - 1));
  const goPrev = () => setCurrent(c => Math.max(c - 1, 0));

  const submit = async () => {
    const payload = {
      examId,
      answers: Object.entries(answers).map(([qid, sel]) => ({ questionId: qid, selectedOption: sel }))
    };
    const { data } = await api.post('/exam/submit', payload);
    nav(`/result/${data.examId}`, { state: { score: data.score, total: data.total } });
  };

  if (loading) return <div className="card">Loading exam…</div>;

  return (
    <div>
      <div className="card" style={{display:'flex', alignItems:'center', justifyContent:'space-between'}}>
        <div><strong>Exam</strong> ({questions.length} questions)</div>
        <Timer durationMs={durationMs} onExpire={submit} />
      </div>

      {currentQ && (
        <QuestionCard
          question={currentQ}
          selected={selected}
          onSelect={onSelect}
        />
      )}

      <div className="row">
        <button className="button secondary" onClick={goPrev} disabled={current === 0}>Previous</button>
        <button className="button secondary" onClick={goNext} disabled={current === questions.length - 1}>Next</button>
        <div style={{flex:1}} />
        <button className="button" onClick={submit}>Submit Exam</button>
      </div>

      <div className="space"></div>
      <div className="card">
        <div style={{display:'flex', flexWrap:'wrap', gap:'8px'}}>
          {questions.map((q, idx) => (
            <button key={q._id}
              className="button secondary"
              style={{ opacity: answers[q._id] !== undefined ? 1 : 0.6 }}
              onClick={() => setCurrent(idx)}>
              {idx + 1}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
