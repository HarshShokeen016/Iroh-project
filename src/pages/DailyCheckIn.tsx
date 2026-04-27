import React, { useState, useEffect } from 'react';
import { v4 as uuidv4 } from 'uuid';
import { Save, CheckCircle } from 'lucide-react';
import type { DailyLog } from '../types';
import { saveDailyLog, getDailyLogByDate } from '../store/localStorage';
import './DailyCheckIn.css';

const DailyCheckIn: React.FC = () => {
  const [log, setLog] = useState<Partial<DailyLog>>({
    mood: 5,
    energy: 5,
    discipline: 5,
    focus: 5,
    notes: '',
    wins: '',
    failures: '',
    urges: ''
  });
  
  const [showSuccess, setShowSuccess] = useState(false);
  const today = new Date().toISOString().split('T')[0];

  useEffect(() => {
    // Check if we already have a log for today
    const existingLog = getDailyLogByDate(today);
    if (existingLog) {
      setLog(existingLog);
    }
  }, [today]);

  const handleSliderChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setLog(prev => ({ ...prev, [name]: parseInt(value) }));
  };

  const handleTextChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setLog(prev => ({ ...prev, [name]: value }));
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    const newLog: DailyLog = {
      ...log,
      id: log.id || uuidv4(),
      date: log.date || today,
    } as DailyLog;
    
    saveDailyLog(newLog);
    
    setShowSuccess(true);
    setTimeout(() => setShowSuccess(false), 3000);
  };

  return (
    <div className="checkin-container">
      <header className="checkin-header">
        <h1 className="checkin-title serif-heading">Daily Alignment</h1>
        <p className="checkin-subtitle">Honesty is the foundation of growth. ({new Date().toLocaleDateString()})</p>
      </header>

      {showSuccess && (
        <div className="success-message">
          <CheckCircle size={20} style={{ display: 'inline', marginRight: '8px', verticalAlign: 'middle' }} />
          Your daily reflection has been recorded.
        </div>
      )}

      <form className="checkin-form" onSubmit={handleSave}>
        <div className="card form-section">
          <h2 className="form-section-title serif-heading">Core Metrics (1-10)</h2>
          <div className="sliders-grid">
            <div className="slider-container">
              <div className="slider-header">
                <label className="label">Mood</label>
                <span className="slider-value">{log.mood}</span>
              </div>
              <input type="range" name="mood" min="1" max="10" value={log.mood} onChange={handleSliderChange} />
            </div>
            
            <div className="slider-container">
              <div className="slider-header">
                <label className="label">Energy</label>
                <span className="slider-value">{log.energy}</span>
              </div>
              <input type="range" name="energy" min="1" max="10" value={log.energy} onChange={handleSliderChange} />
            </div>

            <div className="slider-container">
              <div className="slider-header">
                <label className="label">Discipline</label>
                <span className="slider-value">{log.discipline}</span>
              </div>
              <input type="range" name="discipline" min="1" max="10" value={log.discipline} onChange={handleSliderChange} />
            </div>

            <div className="slider-container">
              <div className="slider-header">
                <label className="label">Focus</label>
                <span className="slider-value">{log.focus}</span>
              </div>
              <input type="range" name="focus" min="1" max="10" value={log.focus} onChange={handleSliderChange} />
            </div>
          </div>
        </div>

        <div className="card form-section">
          <h2 className="form-section-title serif-heading">Reflection</h2>
          <div className="textareas-grid">
            <div>
              <label className="label">Wins (What did you do right today?)</label>
              <textarea 
                className="textarea" 
                name="wins" 
                value={log.wins} 
                onChange={handleTextChange} 
                placeholder="I completed my deep work session without distractions..." 
              />
            </div>
            
            <div>
              <label className="label">Failures / Frictions (Where did you fall short?)</label>
              <textarea 
                className="textarea" 
                name="failures" 
                value={log.failures} 
                onChange={handleTextChange} 
                placeholder="I hit snooze twice and rushed my morning routine..." 
              />
            </div>

            <div>
              <label className="label">Urges & Distractions (What pulled you away from your path?)</label>
              <textarea 
                className="textarea" 
                name="urges" 
                value={log.urges} 
                onChange={handleTextChange} 
                placeholder="Felt the urge to scroll social media when bored..." 
              />
            </div>

            <div>
              <label className="label">General Notes (Mind dump)</label>
              <textarea 
                className="textarea" 
                name="notes" 
                value={log.notes} 
                onChange={handleTextChange} 
                placeholder="Feeling slightly overwhelmed about the upcoming project, need to break it down tomorrow." 
              />
            </div>
          </div>
        </div>

        <div className="form-actions">
          <button type="submit" className="btn btn-primary" style={{ padding: '0.75rem 2rem', fontSize: '1rem' }}>
            <Save size={20} />
            Record Day
          </button>
        </div>
      </form>
    </div>
  );
};

export default DailyCheckIn;
