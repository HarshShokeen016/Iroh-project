import React, { useState, useEffect } from 'react';
import { v4 as uuidv4 } from 'uuid';
import { Shield, Zap, Target, Heart, Eye, Compass, Activity, Plus, Trash2, CheckSquare } from 'lucide-react';
import type { IdentityStatement, ChakraName, ProofAction } from '../types';
import { getIdentityStatements, saveIdentityStatement, deleteIdentityStatement } from '../store/localStorage';
import './IdentityEngine.css';

const CHAKRA_NAMES: ChakraName[] = ['Root', 'Sacral', 'Solar Plexus', 'Heart', 'Throat', 'Third Eye', 'Crown'];

const getChakraIcon = (chakra: ChakraName) => {
  switch (chakra) {
    case 'Root': return <Shield size={14} />;
    case 'Sacral': return <Activity size={14} />;
    case 'Solar Plexus': return <Zap size={14} />;
    case 'Heart': return <Heart size={14} />;
    case 'Throat': return <Target size={14} />;
    case 'Third Eye': return <Eye size={14} />;
    case 'Crown': return <Compass size={14} />;
  }
};

const IdentityEngine: React.FC = () => {
  const [identities, setIdentities] = useState<IdentityStatement[]>([]);
  const [newStatement, setNewStatement] = useState('');
  const [newChakra, setNewChakra] = useState<ChakraName>('Solar Plexus');
  const [proofInputs, setProofInputs] = useState<Record<string, string>>({});

  useEffect(() => {
    setIdentities(getIdentityStatements());
  }, []);

  const handleAddIdentity = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newStatement.trim()) return;

    const identity: IdentityStatement = {
      id: uuidv4(),
      statement: newStatement.trim(),
      chakra: newChakra,
      createdAt: new Date().toISOString(),
      proofActions: []
    };

    saveIdentityStatement(identity);
    setIdentities(getIdentityStatements());
    setNewStatement('');
  };

  const handleDeleteIdentity = (id: string) => {
    if (window.confirm("Are you sure you want to discard this identity statement?")) {
      deleteIdentityStatement(id);
      setIdentities(getIdentityStatements());
    }
  };

  const handleAddProof = (identityId: string, e: React.FormEvent) => {
    e.preventDefault();
    const actionText = proofInputs[identityId]?.trim();
    if (!actionText) return;

    const identity = identities.find(i => i.id === identityId);
    if (!identity) return;

    const newProof: ProofAction = {
      id: uuidv4(),
      action: actionText,
      completedAt: new Date().toISOString()
    };

    const updatedIdentity = {
      ...identity,
      proofActions: [newProof, ...identity.proofActions]
    };

    saveIdentityStatement(updatedIdentity);
    setIdentities(getIdentityStatements());
    setProofInputs(prev => ({ ...prev, [identityId]: '' }));
  };

  return (
    <div className="identity-container">
      <header className="identity-header">
        <h1 className="identity-title serif-heading">Identity Forge</h1>
        <p className="identity-subtitle">Goals are temporary. Identity is permanent. Who are you becoming?</p>
      </header>

      <div className="card identity-form-card">
        <form onSubmit={handleAddIdentity} className="form-row">
          <div className="form-group" style={{ flex: 2 }}>
            <label className="label">Identity Statement</label>
            <input 
              type="text" 
              className="input" 
              placeholder="e.g., I am someone who trains consistently regardless of motivation."
              value={newStatement}
              onChange={(e) => setNewStatement(e.target.value)}
            />
          </div>
          <div className="form-group" style={{ flex: 1 }}>
            <label className="label">Governing Center</label>
            <select 
              className="select" 
              value={newChakra}
              onChange={(e) => setNewChakra(e.target.value as ChakraName)}
            >
              {CHAKRA_NAMES.map(c => <option key={c} value={c}>{c}</option>)}
            </select>
          </div>
          <button type="submit" className="btn btn-primary" disabled={!newStatement.trim()} style={{ height: '45px' }}>
            <Plus size={18} />
            Forge
          </button>
        </form>
      </div>

      <div className="identities-grid">
        {identities.map((identity) => {
          const chakraClass = identity.chakra.toLowerCase().replace(' ', '-');
          
          return (
            <div key={identity.id} className={`card identity-card ${chakraClass}`}>
              <div className="identity-card-header">
                <span className="identity-chakra-badge">
                  {getChakraIcon(identity.chakra)}
                  {identity.chakra}
                </span>
                <button className="delete-identity-btn" onClick={() => handleDeleteIdentity(identity.id)}>
                  <Trash2 size={16} />
                </button>
              </div>
              
              <div className="identity-statement">
                "{identity.statement}"
              </div>

              <div className="proof-actions-section">
                <div className="proof-header">
                  <span>Proof Actions</span>
                  <span>{identity.proofActions.length} recorded</span>
                </div>
                
                <form onSubmit={(e) => handleAddProof(identity.id, e)} className="proof-input-row">
                  <input 
                    type="text" 
                    className="proof-input" 
                    placeholder="Log a proof action..."
                    value={proofInputs[identity.id] || ''}
                    onChange={(e) => setProofInputs(prev => ({ ...prev, [identity.id]: e.target.value }))}
                  />
                  <button type="submit" className="proof-btn" disabled={!(proofInputs[identity.id] || '').trim()}>
                    <Plus size={16} />
                  </button>
                </form>

                <div className="proof-list">
                  {identity.proofActions.map(proof => (
                    <div key={proof.id} className="proof-item">
                      <CheckSquare size={14} className="proof-item-icon" />
                      <span>{proof.action}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          );
        })}
        {identities.length === 0 && (
          <div className="empty-state" style={{ gridColumn: '1 / -1' }}>
            <Target size={48} className="empty-state-icon" />
            <p>Your forge is empty. Define your new identity above.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default IdentityEngine;
