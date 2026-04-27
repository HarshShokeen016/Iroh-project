import React, { useState, useEffect, useRef } from 'react';
import { v4 as uuidv4 } from 'uuid';
import { Play, Pause, RotateCcw, Sunrise, Zap, Shield, Check, CheckCircle } from 'lucide-react';
import { getRoutineCompletions, saveRoutineCompletion } from '../store/localStorage';
import type { RoutineCompletion } from '../types';
import './DisciplineForge.css';

const ROUTINES = {
  morning: [
    "Hydrate (16oz water)",
    "Sunlight exposure (10 mins)",
    "Stillness / Meditation (5 mins)",
    "Review daily identity & goals"
  ],
  detox: [
    "No social media scrolling",
    "No refined sugar",
    "Phone in another room during deep work",
    "No digital consumption 1hr before bed"
  ]
};

const DisciplineForge: React.FC = () => {
  const [morningChecks, setMorningChecks] = useState<boolean[]>(Array(ROUTINES.morning.length).fill(false));
  const [detoxChecks, setDetoxChecks] = useState<boolean[]>(Array(ROUTINES.detox.length).fill(false));
  
  // Timer State
  const [timeLeft, setTimeLeft] = useState(25 * 60);
  const [isRunning, setIsRunning] = useState(false);
  const timerRef = useRef<number | null>(null);

  const [showSuccess, setShowSuccess] = useState<string | null>(null);

  useEffect(() => {
    if (isRunning) {
      timerRef.current = setInterval(() => {
        setTimeLeft((prev) => {
          if (prev <= 1) {
            clearInterval(timerRef.current!);
            setIsRunning(false);
            handleCompleteRoutine('Focus Sprint (25m)');
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    } else if (timerRef.current) {
      clearInterval(timerRef.current);
    }
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [isRunning]);

  const formatTime = (seconds: number) => {
    const m = Math.floor(seconds / 60).toString().padStart(2, '0');
    const s = (seconds % 60).toString().padStart(2, '0');
    return `${m}:${s}`;
  };

  const handleCompleteRoutine = (name: string) => {
    const completion: RoutineCompletion = {
      id: uuidv4(),
      routineName: name,
      date: new Date().toISOString()
    };
    saveRoutineCompletion(completion);
    setShowSuccess(`Completed: ${name}`);
    setTimeout(() => setShowSuccess(null), 3000);
  };

  const toggleMorning = (index: number) => {
    const newChecks = [...morningChecks];
    newChecks[index] = !newChecks[index];
    setMorningChecks(newChecks);
    if (newChecks.every(Boolean)) handleCompleteRoutine('Morning Reset');
  };

  const toggleDetox = (index: number) => {
    const newChecks = [...detoxChecks];
    newChecks[index] = !newChecks[index];
    setDetoxChecks(newChecks);
    if (newChecks.every(Boolean)) handleCompleteRoutine('Dopamine Detox Day');
  };

  return (
    <div className="forge-container">
      <header className="forge-header">
        <h1 className="forge-title serif-heading">Discipline Forge</h1>
        <p className="forge-subtitle">Motivation is a feeling. Discipline is an action.</p>
      </header>

      {showSuccess && (
        <div className="success-message" style={{ backgroundColor: 'var(--color-accent-primary)' }}>
          <CheckCircle size={20} style={{ display: 'inline', marginRight: '8px', verticalAlign: 'middle' }} />
          {showSuccess}
        </div>
      )}

      <div className="routines-grid">
        {/* Morning Reset */}
        <div className="card routine-card">
          <div className="routine-header">
            <div className="routine-icon"><Sunrise size={24} /></div>
            <h3 className="routine-title">Morning Reset</h3>
          </div>
          <div className="routine-items">
            {ROUTINES.morning.map((item, idx) => (
              <div 
                key={idx} 
                className={`routine-item ${morningChecks[idx] ? 'checked' : ''}`}
                onClick={() => toggleMorning(idx)}
              >
                <div className="routine-checkbox">{morningChecks[idx] && <Check size={14} />}</div>
                <span className="routine-text">{item}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Focus Sprint */}
        <div className="card routine-card">
          <div className="routine-header">
            <div className="routine-icon"><Zap size={24} /></div>
            <h3 className="routine-title">Focus Sprint</h3>
          </div>
          <div className="timer-container">
            <div className="timer-display">{formatTime(timeLeft)}</div>
            <div className="timer-controls">
              <button 
                className="btn btn-primary" 
                onClick={() => setIsRunning(!isRunning)}
              >
                {isRunning ? <Pause size={18} /> : <Play size={18} />}
                {isRunning ? 'Pause' : 'Start'}
              </button>
              <button 
                className="btn btn-secondary" 
                onClick={() => { setIsRunning(false); setTimeLeft(25 * 60); }}
              >
                <RotateCcw size={18} />
              </button>
            </div>
          </div>
          <p style={{ fontSize: '0.875rem', color: 'var(--color-text-secondary)', textAlign: 'center' }}>
            25 minutes of deep, uninterrupted work.
          </p>
        </div>

        {/* Dopamine Detox */}
        <div className="card routine-card">
          <div className="routine-header">
            <div className="routine-icon"><Shield size={24} /></div>
            <h3 className="routine-title">Dopamine Detox</h3>
          </div>
          <div className="routine-items">
            {ROUTINES.detox.map((item, idx) => (
              <div 
                key={idx} 
                className={`routine-item ${detoxChecks[idx] ? 'checked' : ''}`}
                onClick={() => toggleDetox(idx)}
              >
                <div className="routine-checkbox">{detoxChecks[idx] && <Check size={14} />}</div>
                <span className="routine-text">{item}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default DisciplineForge;
