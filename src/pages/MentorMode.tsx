import React, { useState, useEffect, useRef } from 'react';
import { v4 as uuidv4 } from 'uuid';
import { Send, User, Flame, Trash2 } from 'lucide-react';
import type { MentorMessage } from '../types';
import { getMentorMessages, saveMentorMessage, clearMentorMessages } from '../store/localStorage';
import './MentorMode.css';

const MENTOR_RESPONSES = [
  "What version of you benefits from staying stuck right now?",
  "Pause. Are you acting out of intention, or out of habit?",
  "Your frustration might just be a signal that your standards have risen.",
  "Consider what you are avoiding. The obstacle is often the exact path forward.",
  "Let go of the timeline. Focus on the very next small, correct action."
];

const getMentorReply = (input: string): string => {
  const lowerInput = input.toLowerCase();
  if (lowerInput.includes('tired') || lowerInput.includes('exhausted') || lowerInput.includes('sleep')) {
    return "Are you physically exhausted, or are you tired of the narrative you are repeating? Rest if you must, but do not quit.";
  }
  if (lowerInput.includes('angry') || lowerInput.includes('mad') || lowerInput.includes('frustrated')) {
    return "Anger is often masked grief or unmet expectations. What expectation did reality fail to meet today?";
  }
  if (lowerInput.includes('fail') || lowerInput.includes('give up') || lowerInput.includes('lost')) {
    return "Failure is just data. You are not a static entity; you are a system. How can we recalibrate the system based on this new data?";
  }
  if (lowerInput.includes('procrastinat') || lowerInput.includes('distract') || lowerInput.includes('focus')) {
    return "You keep abandoning plans when perfection fails. Action creates momentum, not the other way around. What is the smallest step you can take right now?";
  }
  
  // Return a random generic response
  return MENTOR_RESPONSES[Math.floor(Math.random() * MENTOR_RESPONSES.length)];
};

const MentorMode: React.FC = () => {
  const [messages, setMessages] = useState<MentorMessage[]>([]);
  const [inputValue, setInputValue] = useState('');
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const loaded = getMentorMessages();
    if (loaded.length === 0) {
      // Add initial greeting
      const initialMsg: MentorMessage = {
        id: uuidv4(),
        role: 'mentor',
        content: "I am here. Speak honestly. What is on your mind?",
        timestamp: new Date().toISOString()
      };
      saveMentorMessage(initialMsg);
      setMessages([initialMsg]);
    } else {
      setMessages(loaded);
    }
  }, []);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputValue.trim()) return;

    const userMsg: MentorMessage = {
      id: uuidv4(),
      role: 'user',
      content: inputValue.trim(),
      timestamp: new Date().toISOString()
    };

    saveMentorMessage(userMsg);
    setMessages(prev => [...prev, userMsg]);
    setInputValue('');

    // Simulate thinking delay
    setTimeout(() => {
      const replyContent = getMentorReply(userMsg.content);
      const mentorMsg: MentorMessage = {
        id: uuidv4(),
        role: 'mentor',
        content: replyContent,
        timestamp: new Date().toISOString()
      };
      saveMentorMessage(mentorMsg);
      setMessages(prev => [...prev, mentorMsg]);
    }, 1000);
  };

  const handleClear = () => {
    if (window.confirm("Clear all conversation history?")) {
      clearMentorMessages();
      const initialMsg: MentorMessage = {
        id: uuidv4(),
        role: 'mentor',
        content: "We begin again. What is your current reality?",
        timestamp: new Date().toISOString()
      };
      saveMentorMessage(initialMsg);
      setMessages([initialMsg]);
    }
  };

  return (
    <div className="mentor-container">
      <header className="mentor-header">
        <h1 className="mentor-title serif-heading">The Wise Guide</h1>
        <p className="mentor-subtitle">A mirror for your thoughts. Speak plainly.</p>
      </header>

      <div className="chat-container">
        <div className="chat-messages">
          {messages.map((msg) => (
            <div key={msg.id} className={`message ${msg.role}`}>
              <div className="message-avatar">
                {msg.role === 'user' ? <User size={20} /> : <Flame size={20} />}
              </div>
              <div className="message-bubble">
                {msg.content}
              </div>
            </div>
          ))}
          <div ref={messagesEndRef} />
        </div>
        
        <form className="chat-input-container" onSubmit={handleSend}>
          <input 
            type="text" 
            className="chat-input" 
            placeholder="What is happening right now?" 
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
          />
          <button type="submit" className="send-btn" disabled={!inputValue.trim()}>
            <Send size={18} />
          </button>
        </form>
      </div>

      <button className="btn btn-ghost clear-btn" onClick={handleClear}>
        <Trash2 size={14} style={{ marginRight: '4px' }} />
        Clear History
      </button>
    </div>
  );
};

export default MentorMode;
