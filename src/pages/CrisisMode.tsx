import React, { useState } from 'react';
import { v4 as uuidv4 } from 'uuid';
import { AlertTriangle, CheckCircle, Save } from 'lucide-react';
import type { CrisisLog } from '../types';
import { saveCrisisLog } from '../store/localStorage';
import './CrisisMode.css';

const CrisisMode: React.FC = () => {
  const [log, setLog] = useState<Partial<CrisisLog>>({
    happened: '',
    feeling: '',
    story: '',
    truth: '',
    nextMove: ''
  });

  const [showSuccess, setShowSuccess] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setLog(prev => ({ ...prev, [name]: value }));
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!log.nextMove?.trim()) return;

    const newLog: CrisisLog = {
      ...log,
      id: uuidv4(),
      timestamp: new Date().toISOString(),
    } as CrisisLog;

    saveCrisisLog(newLog);
    
    setShowSuccess(true);
    setTimeout(() => {
      setShowSuccess(false);
      setLog({ happened: '', feeling: '', story: '', truth: '', nextMove: '' });
    }, 3000);
  };

  return (
    <div className="crisis-container">
      <header className="crisis-header">
        <h1 className="crisis-title serif-heading">
          <AlertTriangle size={32} />
          Crisis to Clarity
        </h1>
        <p className="crisis-subtitle">Breathe. Break the loop. Separate fact from fiction.</p>
      </header>

      {showSuccess && (
        <div className="success-message" style={{ backgroundColor: 'var(--color-bg-surface-elevated)', borderLeft: '4px solid var(--color-accent-secondary)' }}>
          <CheckCircle size={20} style={{ display: 'inline', marginRight: '8px', verticalAlign: 'middle', color: 'var(--color-accent-secondary)' }} />
          Crisis log saved. Focus on your next small move.
        </div>
      )}

      <form className="crisis-form" onSubmit={handleSave}>
        <div className="card crisis-step">
          <h2 className="crisis-step-title">1. What happened?</h2>
          <textarea 
            className="textarea crisis-textarea" 
            name="happened" 
            value={log.happened} 
            onChange={handleChange} 
            placeholder="Describe the trigger event without emotion..." 
            required
          />
        </div>

        <div className="card crisis-step">
          <h2 className="crisis-step-title">2. What are you feeling physically and emotionally?</h2>
          <textarea 
            className="textarea crisis-textarea" 
            name="feeling" 
            value={log.feeling} 
            onChange={handleChange} 
            placeholder="e.g., Tight chest, overwhelmed, angry..." 
            required
          />
        </div>

        <div className="card crisis-step">
          <h2 className="crisis-step-title">3. What story are you telling yourself right now?</h2>
          <textarea 
            className="textarea crisis-textarea" 
            name="story" 
            value={log.story} 
            onChange={handleChange} 
            placeholder="e.g., 'I will never figure this out', 'Everything is falling apart'..." 
            required
          />
        </div>

        <div className="card crisis-step" style={{ borderLeftColor: 'var(--color-accent-primary)' }}>
          <h2 className="crisis-step-title">4. What is objectively true?</h2>
          <textarea 
            className="textarea crisis-textarea" 
            name="truth" 
            value={log.truth} 
            onChange={handleChange} 
            placeholder="Strip away the narrative. What are the undeniable facts?" 
            required
          />
        </div>

        <div className="card crisis-step" style={{ borderLeftColor: 'var(--color-accent-secondary)' }}>
          <h2 className="crisis-step-title">5. What is the very next small, correct action?</h2>
          <textarea 
            className="textarea crisis-textarea" 
            name="nextMove" 
            value={log.nextMove} 
            onChange={handleChange} 
            placeholder="e.g., Drink a glass of water, reply to one email, step outside for 5 minutes." 
            required
          />
        </div>

        <div className="crisis-footer" style={{ marginBottom: '4rem' }}>
          <button type="submit" className="btn btn-crisis">
            <Save size={20} />
            Commit to the Next Move
          </button>
        </div>
      </form>
    </div>
  );
};

export default CrisisMode;
