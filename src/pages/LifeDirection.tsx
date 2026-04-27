import React, { useState, useEffect } from 'react';
import { v4 as uuidv4 } from 'uuid';
import { Save, CheckCircle, Target, Shield, Heart, Zap, Eye, Compass, Activity } from 'lucide-react';
import type { ChakraAssessment, ChakraName } from '../types';
import { getLatestChakraAssessment, saveChakraAssessment } from '../store/localStorage';
import './LifeDirection.css';

const CHAKRA_META: Record<ChakraName, { icon: React.ReactNode, theme: string, question: string, class: string }> = {
  'Root': { icon: <Shield size={20} />, theme: 'Stability, Safety, Fear', question: 'Where do you feel insecure or governed by fear?', class: 'root' },
  'Sacral': { icon: <Activity size={20} />, theme: 'Emotion, Flow, Guilt', question: 'What emotions or pleasures are you suppressing?', class: 'sacral' },
  'Solar Plexus': { icon: <Zap size={20} />, theme: 'Willpower, Discipline, Shame', question: 'Where are you giving away your power or feeling inadequate?', class: 'solar-plexus' },
  'Heart': { icon: <Heart size={20} />, theme: 'Connection, Compassion, Grief', question: 'Where are you closing your heart or holding onto grief?', class: 'heart' },
  'Throat': { icon: <Target size={20} />, theme: 'Expression, Truth, Lies', question: 'What truth are you failing to speak to yourself or others?', class: 'throat' },
  'Third Eye': { icon: <Eye size={20} />, theme: 'Vision, Intuition, Illusion', question: 'What illusions are blinding you from your actual reality?', class: 'third-eye' },
  'Crown': { icon: <Compass size={20} />, theme: 'Purpose, Meaning, Attachment', question: 'What earthly attachments are keeping you from your higher purpose?', class: 'crown' },
};

const CHAKRA_NAMES: ChakraName[] = ['Root', 'Sacral', 'Solar Plexus', 'Heart', 'Throat', 'Third Eye', 'Crown'];

const LifeDirection: React.FC = () => {
  const [assessment, setAssessment] = useState<Partial<ChakraAssessment>>({
    scores: {
      'Root': 5, 'Sacral': 5, 'Solar Plexus': 5, 'Heart': 5, 'Throat': 5, 'Third Eye': 5, 'Crown': 5
    },
    reflections: {
      'Root': '', 'Sacral': '', 'Solar Plexus': '', 'Heart': '', 'Throat': '', 'Third Eye': '', 'Crown': ''
    }
  });
  
  const [showSuccess, setShowSuccess] = useState(false);

  useEffect(() => {
    const latest = getLatestChakraAssessment();
    if (latest) {
      setAssessment(latest);
    }
  }, []);

  const handleScoreChange = (chakra: ChakraName, value: number) => {
    setAssessment(prev => ({
      ...prev,
      scores: { ...prev.scores, [chakra]: value } as Record<ChakraName, number>
    }));
  };

  const handleReflectionChange = (chakra: ChakraName, value: string) => {
    setAssessment(prev => ({
      ...prev,
      reflections: { ...prev.reflections, [chakra]: value } as Record<ChakraName, string>
    }));
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    const newAssessment: ChakraAssessment = {
      id: assessment.id || uuidv4(),
      date: new Date().toISOString(),
      scores: assessment.scores as Record<ChakraName, number>,
      reflections: assessment.reflections as Record<ChakraName, string>
    };
    
    saveChakraAssessment(newAssessment);
    
    setShowSuccess(true);
    setTimeout(() => setShowSuccess(false), 3000);
  };

  return (
    <div className="chakra-container">
      <header className="chakra-header">
        <h1 className="chakra-title serif-heading">Chakra Alignment</h1>
        <p className="chakra-subtitle">Assess the 7 energy centers of your identity.</p>
      </header>

      {showSuccess && (
        <div className="success-message">
          <CheckCircle size={20} style={{ display: 'inline', marginRight: '8px', verticalAlign: 'middle' }} />
          Your alignment has been recorded.
        </div>
      )}

      <form className="chakra-grid" onSubmit={handleSave}>
        {CHAKRA_NAMES.map(chakra => (
          <div key={chakra} className={`card chakra-card ${CHAKRA_META[chakra].class}`}>
            <div className="chakra-info">
              <span className="chakra-name">
                <span style={{ color: `var(--color-border)` }}>{CHAKRA_META[chakra].icon}</span>
                {chakra}
              </span>
              <span className="chakra-theme">{CHAKRA_META[chakra].theme}</span>
            </div>
            
            <div className="chakra-body">
              <div className="chakra-slider-area">
                <div className="slider-container">
                  <div className="slider-header">
                    <label className="label">Balance Score</label>
                    <span className="slider-value">{assessment.scores?.[chakra]} / 10</span>
                  </div>
                  <input 
                    type="range" 
                    min="1" 
                    max="10" 
                    value={assessment.scores?.[chakra]} 
                    onChange={(e) => handleScoreChange(chakra, parseInt(e.target.value))} 
                  />
                </div>
              </div>
              
              <div>
                <label className="label">{CHAKRA_META[chakra].question}</label>
                <textarea 
                  className="textarea" 
                  value={assessment.reflections?.[chakra]} 
                  onChange={(e) => handleReflectionChange(chakra, e.target.value)} 
                  placeholder="Reflect here..." 
                />
              </div>
            </div>
          </div>
        ))}

        <div className="form-actions" style={{ marginBottom: '4rem' }}>
          <button type="submit" className="btn btn-primary" style={{ padding: '0.75rem 2rem', fontSize: '1rem' }}>
            <Save size={20} />
            Save Alignment
          </button>
        </div>
      </form>
    </div>
  );
};

export default LifeDirection;
