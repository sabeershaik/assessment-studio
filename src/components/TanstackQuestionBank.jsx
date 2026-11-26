import React, { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { getQuestions, createQuestion, deleteQuestion } from '../api/assessmentApi';

export default function TanstackQuestionBank({ onBack }) {
  const [difficultyFilter, setDifficultyFilter] = useState('All');
  const [title, setTitle] = useState('');
  const [answer, setAnswer] = useState('');
  const [difficulty, setDifficulty] = useState('Easy');
  const [topic, setTopic] = useState('Computers');

  const queryClient = useQueryClient();

  // 1. READ & FILTER: Fetches ['questions'] and filters via 'select'
  const { data: questions = [], isPending, isFetching } = useQuery({
    queryKey: ['questions'],
    queryFn: getQuestions,
    select: (all) =>
      difficultyFilter === 'All'
        ? all
        : all.filter((q) => q.difficulty === difficultyFilter),
  });

  // 2. WRITE & SYNC: Saves a new question and invalidates ['questions']
  const addQuestionMutation = useMutation({
    mutationFn: createQuestion,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['questions'] });
      setTitle('');
      setAnswer('');
    },
  });

  // 3. DELETE & SYNC: Removes a question and invalidates ['questions']
  const deleteQuestionMutation = useMutation({
    mutationFn: deleteQuestion,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['questions'] });
    },
  });

  const handleAdd = (e) => {
    e.preventDefault();
    if (!title.trim() || !answer.trim()) return;
    addQuestionMutation.mutate({
      title: title.trim(),
      answer: answer.trim(),
      difficulty,
      topic,
    });
  };

  return (
    <div className="card" style={{ padding: '24px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
        <div>
          <h2 style={{ margin: 0 }}>TanStack Query — Question Bank</h2>
          <p style={{ margin: '4px 0 0', fontSize: '14px', color: '#6b7280' }}>
            Powered by useQuery, select filtering, and useMutation cache invalidation.
          </p>
        </div>
        <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
          {isFetching && <span style={{ fontSize: '13px', color: '#4f46e5' }}>Syncing...</span>}
          {onBack && <button type="button" onClick={onBack}>← Back to Builder</button>}
        </div>
      </div>

      {/* Add Question Form */}
      <form onSubmit={handleAdd} style={{ display: 'grid', gridTemplateColumns: '2fr 1.5fr 1fr 1fr auto', gap: '8px', marginBottom: '16px' }}>
        <input
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Question prompt..."
        />
        <input
          value={answer}
          onChange={(e) => setAnswer(e.target.value)}
          placeholder="Correct answer..."
        />
        <select value={difficulty} onChange={(e) => setDifficulty(e.target.value)}>
          <option value="Easy">Easy</option>
          <option value="Medium">Medium</option>
          <option value="Hard">Hard</option>
        </select>
        <input
          value={topic}
          onChange={(e) => setTopic(e.target.value)}
          placeholder="Topic"
        />
        <button className="primary" type="submit" disabled={addQuestionMutation.isPending}>
          {addQuestionMutation.isPending ? 'Saving...' : 'Add'}
        </button>
      </form>

      {/* Difficulty Filter Tabs */}
      <div style={{ display: 'flex', gap: '8px', marginBottom: '16px' }}>
        {['All', 'Easy', 'Medium', 'Hard'].map((level) => (
          <button
            key={level}
            type="button"
            onClick={() => setDifficultyFilter(level)}
            style={{
              padding: '6px 12px',
              borderRadius: '6px',
              border: '1px solid #d1d5db',
              background: difficultyFilter === level ? '#4f46e5' : '#fff',
              color: difficultyFilter === level ? '#fff' : '#111827',
              cursor: 'pointer',
            }}
          >
            {level}
          </button>
        ))}
      </div>

      {/* Questions Table */}
      {isPending ? (
        <p>Loading questions from cache...</p>
      ) : (
        <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
          <thead>
            <tr style={{ borderBottom: '1px solid #e5e7eb' }}>
              <th style={{ padding: '8px' }}>Question</th>
              <th style={{ padding: '8px' }}>Answer</th>
              <th style={{ padding: '8px' }}>Topic</th>
              <th style={{ padding: '8px' }}>Difficulty</th>
              <th style={{ padding: '8px' }}>Action</th>
            </tr>
          </thead>
          <tbody>
            {questions.map((q) => (
              <tr key={q.id} style={{ borderBottom: '1px solid #f3f4f6' }}>
                <td style={{ padding: '8px' }}>{q.title}</td>
                <td style={{ padding: '8px', color: '#4b5563' }}>{q.answer}</td>
                <td style={{ padding: '8px' }}>{q.topic}</td>
                <td style={{ padding: '8px' }}>{q.difficulty}</td>
                <td style={{ padding: '8px' }}>
                  <button
                    type="button"
                    onClick={() => deleteQuestionMutation.mutate(q.id)}
                    disabled={deleteQuestionMutation.isPending}
                    style={{ color: '#dc2626', background: 'none', border: 'none', cursor: 'pointer' }}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}