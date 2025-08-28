import React, { useState } from 'react';

export default function AuthForm({ onSubmit, submitText = 'Submit', fields }) {
  const [form, setForm] = useState(() => {
    const obj = {};
    fields.forEach(f => obj[f.name] = '');
    return obj;
  });

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });
  const handleSubmit = (e) => { e.preventDefault(); onSubmit(form); };

  return (
    <form className="card" onSubmit={handleSubmit}>
      {fields.map(f => (
        <input key={f.name} className="input" name={f.name} type={f.type || 'text'} placeholder={f.placeholder} value={form[f.name]} onChange={handleChange} required />
      ))}
      <button className="button" type="submit">{submitText}</button>
    </form>
  );
}
