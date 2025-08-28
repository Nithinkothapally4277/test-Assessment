import React from 'react';

export default function QuestionCard({ question, selected, onSelect }) {
  return (
    <div className="card">
      <h3>{question.questionText}</h3>
      <div>
        {question.options.map((opt, idx) => (
          <div key={idx}
               className={'option ' + (selected === idx ? 'selected' : '')}
               onClick={() => onSelect(idx)}>
            {String.fromCharCode(65 + idx)}. {opt}
          </div>
        ))}
      </div>
    </div>
  );
}
