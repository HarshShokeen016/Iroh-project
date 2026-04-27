import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { Activity, Battery, Target, Zap, PlusCircle, Lightbulb } from 'lucide-react';
import { getDailyLogs } from '../store/localStorage';
import type { DailyLog } from '../types';
import { detectPatterns } from '../utils/patternDetection';
import './Dashboard.css';

const Dashboard: React.FC = () => {
  const [logs, setLogs] = useState<DailyLog[]>([]);
  const [insights, setInsights] = useState<string[]>([]);

  useEffect(() => {
    // Get logs, sort chronologically for the chart
    const data = getDailyLogs();
    const sorted = [...data].sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());
    setLogs(sorted);
    setInsights(detectPatterns(data));
  }, []);

  const latestLog = logs.length > 0 ? logs[logs.length - 1] : null;

  // Format date for chart
  const chartData = logs.map(log => ({
    ...log,
    dateShort: new Date(log.date).toLocaleDateString(undefined, { month: 'short', day: 'numeric' })
  })).slice(-14); // Last 14 days

  return (
    <div className="dashboard-container">
      <header className="dashboard-header">
        <h1 className="dashboard-title serif-heading">Welcome Back.</h1>
        <p className="dashboard-subtitle">Here is a reflection of your recent journey.</p>
      </header>

      {logs.length === 0 ? (
        <div className="card empty-state">
          <Activity size={48} className="empty-state-icon" />
          <h3 className="serif-heading" style={{ fontSize: '1.5rem', marginBottom: '1rem' }}>No data yet</h3>
          <p style={{ marginBottom: '1.5rem' }}>Your journey begins with the first step. Record your first check-in to see insights.</p>
          <Link to="/checkin" className="btn btn-primary">
            <PlusCircle size={18} />
            Daily Check-in
          </Link>
        </div>
      ) : (
        <>
          <div className="dashboard-grid">
            <div className="card stat-card">
              <div className="stat-icon">
                <Activity size={24} />
              </div>
              <div className="stat-info">
                <span className="stat-label">Latest Mood</span>
                <span className="stat-value">{latestLog?.mood} / 10</span>
              </div>
            </div>
            
            <div className="card stat-card">
              <div className="stat-icon">
                <Battery size={24} />
              </div>
              <div className="stat-info">
                <span className="stat-label">Latest Energy</span>
                <span className="stat-value">{latestLog?.energy} / 10</span>
              </div>
            </div>

            <div className="card stat-card">
              <div className="stat-icon">
                <Target size={24} />
              </div>
              <div className="stat-info">
                <span className="stat-label">Latest Discipline</span>
                <span className="stat-value">{latestLog?.discipline} / 10</span>
              </div>
            </div>

            <div className="card stat-card">
              <div className="stat-icon">
                <Zap size={24} />
              </div>
              <div className="stat-info">
                <span className="stat-label">Latest Focus</span>
                <span className="stat-value">{latestLog?.focus} / 10</span>
              </div>
            </div>
          </div>

          <div className="card chart-card">
            <h3 className="chart-title serif-heading">Energy & Discipline Trends (Last 14 Days)</h3>
            <div className="chart-container">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={chartData} margin={{ top: 5, right: 20, bottom: 5, left: -20 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" vertical={false} />
                  <XAxis 
                    dataKey="dateShort" 
                    stroke="var(--color-text-secondary)" 
                    tick={{ fill: 'var(--color-text-secondary)' }}
                    tickLine={{ stroke: 'var(--color-border)' }}
                  />
                  <YAxis 
                    domain={[0, 10]} 
                    stroke="var(--color-text-secondary)"
                    tick={{ fill: 'var(--color-text-secondary)' }}
                    tickLine={{ stroke: 'var(--color-border)' }}
                  />
                  <Tooltip 
                    contentStyle={{ backgroundColor: 'var(--color-bg-surface)', borderColor: 'var(--color-border)', borderRadius: 'var(--radius-md)' }}
                    itemStyle={{ color: 'var(--color-text-primary)' }}
                  />
                  <Line type="monotone" dataKey="discipline" name="Discipline" stroke="var(--color-accent-primary)" strokeWidth={3} dot={{ r: 4, fill: 'var(--color-accent-primary)' }} activeDot={{ r: 6 }} />
                  <Line type="monotone" dataKey="energy" name="Energy" stroke="var(--color-accent-secondary)" strokeWidth={3} dot={{ r: 4, fill: 'var(--color-accent-secondary)' }} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="card" style={{ marginTop: '1.5rem', marginBottom: '2rem' }}>
            <h3 className="chart-title serif-heading" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <Lightbulb size={20} color="var(--color-accent-primary)" />
              Detected Patterns
            </h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              {insights.map((insight, idx) => (
                <div key={idx} style={{ padding: '1rem', backgroundColor: 'var(--color-bg-surface-elevated)', borderRadius: 'var(--radius-md)', borderLeft: '3px solid var(--color-accent-primary)' }}>
                  {insight}
                </div>
              ))}
            </div>
          </div>
        </>
      )}
    </div>
  );
};

export default Dashboard;
