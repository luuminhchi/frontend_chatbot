import { useState, useRef, useEffect } from 'react';
import {
  Send, Bot, Loader2, AlertTriangle, Info,
  Scale, Zap, ChevronRight, Shield
} from 'lucide-react';
import './Chatbot.css';

const API_URL = 'http://localhost:8000/api/v1/chat';

const SUGGESTION_CHIPS = [
  'Vượt đèn đỏ bị phạt bao nhiêu?',
  'Nồng độ cồn 0.4 mg/L bị phạt gì?',
  'Không đội mũ bảo hiểm xe máy?',
  'Đỗ xe sai quy định bị xử lý thế nào?',
];

export default function Chatbot() {
  const [messages, setMessages] = useState([]);
  const [inputValue, setInputValue] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [showWelcome, setShowWelcome] = useState(true);
  const messagesEndRef = useRef(null);
  const inputRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSubmit = async (e, overrideQuery) => {
    e?.preventDefault();
    const userQuery = (overrideQuery || inputValue).trim();
    if (!userQuery || isLoading) return;

    setInputValue('');
    setShowWelcome(false);

    const userMsg = { id: Date.now().toString(), type: 'user', content: userQuery };
    setMessages(prev => [...prev, userMsg]);
    setIsLoading(true);

    try {
      const response = await fetch(API_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ query: userQuery }),
      });

      if (!response.ok) throw new Error('API Error');

      const data = await response.json();

      const botMsg = {
        id: (Date.now() + 1).toString(),
        type: 'bot',
        data: data.answer,
        rewritten: data.rewritten_query,
      };
      setMessages(prev => [...prev, botMsg]);
    } catch (error) {
      setMessages(prev => [
        ...prev,
        {
          id: (Date.now() + 1).toString(),
          type: 'bot',
          error: true,
          content: 'Xin lỗi, hệ thống đang gặp sự cố. Vui lòng thử lại sau.',
        },
      ]);
    } finally {
      setIsLoading(false);
      setTimeout(() => inputRef.current?.focus(), 100);
    }
  };

  const handleChipClick = (chip) => {
    handleSubmit(null, chip);
  };

  const renderBotMessage = (msg) => {
    if (msg.error) {
      return (
        <div className="error-block">
          <AlertTriangle size={16} />
          <p>{msg.content}</p>
        </div>
      );
    }
    if (msg.content) return <p>{msg.content}</p>;

    const { data } = msg;
    if (!data) return null;

    if (!data.found && data.is_general_query) {
      return (
        <p className="general-answer">
          {data.general_explanation || 'Tôi không tìm thấy thông tin vi phạm cụ thể cho câu hỏi này.'}
        </p>
      );
    }

    return (
      <div className="bot-response">
        {data.general_explanation && (
          <p className="general-answer">{data.general_explanation}</p>
        )}

        {data.violations && data.violations.length > 0 && (
          <div className="violations-list">
            {data.violations.map((v, i) => (
              <div key={i} className="violation-card">
                <div className="v-header">
                  <AlertTriangle size={14} />
                  <span>Vi phạm {i + 1}</span>
                </div>
                <div className="v-body">
                  {v.hanh_vi && (
                    <div className="v-row">
                      <span className="v-label">Hành vi</span>
                      <span className="v-value">{v.hanh_vi}</span>
                    </div>
                  )}
                  {v.phuong_tien && (
                    <div className="v-row">
                      <span className="v-label">Phương tiện</span>
                      <span className="v-value">{v.phuong_tien?.join(', ')}</span>
                    </div>
                  )}
                  {v.phat_tien && (
                    <div className="v-row fine-row">
                      <span className="v-label">Phạt tiền</span>
                      <span className="v-fine">
                        {v.phat_tien.min?.toLocaleString()}đ – {v.phat_tien.max?.toLocaleString()}đ
                      </span>
                    </div>
                  )}
                  {v.phat_bo_sung && v.phat_bo_sung.length > 0 && (
                    <div className="v-row">
                      <span className="v-label">Phạt bổ sung</span>
                      <span className="v-value">{v.phat_bo_sung.join(', ')}</span>
                    </div>
                  )}
                  {v.can_cu && (
                    <div className="v-legal">
                      <Scale size={12} />
                      <span>{v.can_cu}</span>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    );
  };

  return (
    <div className="chat-page">
      {/* ── HEADER ── */}
      <header className="chat-app-header">
        <div className="header-brand">
          <div className="brand-icon">
            <Shield size={22} />
          </div>
          <div className="brand-text">
            <span className="brand-title">Trợ lý AI Tra Cứu</span>
            <span className="brand-sub">Luật Giao Thông Việt Nam</span>
          </div>
        </div>
        <div className="header-status">
          <span className="status-dot" />
          <span>Đang hoạt động</span>
        </div>
      </header>

      {/* ── MESSAGES ── */}
      <main className="chat-main">
        <div className="chat-column">
          {/* Welcome screen */}
          {showWelcome && (
            <div className="welcome-screen">
              <div className="welcome-glow" />
              <div className="welcome-icon">
                <Bot size={40} />
              </div>
              <h1 className="welcome-title">
                Xin chào! Tôi có thể giúp gì cho bạn?
              </h1>
              <p className="welcome-desc">
                Hỏi tôi về các quy định vi phạm giao thông, mức phạt, hay bất kỳ
                điều gì liên quan đến luật giao thông đường bộ Việt Nam.
              </p>
              <div className="suggestion-chips">
                {SUGGESTION_CHIPS.map((chip, i) => (
                  <button
                    key={i}
                    className="chip"
                    onClick={() => handleChipClick(chip)}
                  >
                    <Zap size={13} />
                    <span>{chip}</span>
                    <ChevronRight size={13} className="chip-arrow" />
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Messages */}
          {messages.map((msg) => (
            <div
              key={msg.id}
              className={`msg-row ${msg.type}`}
              style={{ animationDelay: '0ms' }}
            >
              {msg.type === 'bot' && (
                <div className="bot-avatar-sm">
                  <Bot size={15} />
                </div>
              )}

              <div className={`bubble ${msg.type}`}>
                {msg.type === 'user'
                  ? <p>{msg.content}</p>
                  : renderBotMessage(msg)}

                {msg.rewritten && (
                  <div className="rewritten-tag">
                    <Info size={11} />
                    <span>Tìm kiếm: {msg.rewritten}</span>
                  </div>
                )}
              </div>
            </div>
          ))}

          {/* Typing indicator */}
          {isLoading && (
            <div className="msg-row bot">
              <div className="bot-avatar-sm">
                <Bot size={15} />
              </div>
              <div className="bubble bot typing-bubble">
                <span className="dot" style={{ animationDelay: '0ms' }} />
                <span className="dot" style={{ animationDelay: '150ms' }} />
                <span className="dot" style={{ animationDelay: '300ms' }} />
              </div>
            </div>
          )}

          <div ref={messagesEndRef} />
        </div>
      </main>

      {/* ── INPUT ── */}
      <footer className="chat-footer">
        <div className="chat-column">
          <form className="input-bar" onSubmit={handleSubmit}>
            <input
              ref={inputRef}
              type="text"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              placeholder="Nhập câu hỏi về luật giao thông..."
              disabled={isLoading}
              autoFocus
            />
            <button
              type="submit"
              className={`send-btn ${inputValue.trim() && !isLoading ? 'active' : ''}`}
              disabled={!inputValue.trim() || isLoading}
              aria-label="Gửi câu hỏi"
            >
              {isLoading
                ? <Loader2 size={18} className="spin-icon" />
                : <Send size={18} />
              }
            </button>
          </form>
          <p className="footer-hint">
            AI có thể mắc lỗi. Vui lòng đối chiếu với văn bản pháp luật chính thức.
          </p>
        </div>
      </footer>
    </div>
  );
}
