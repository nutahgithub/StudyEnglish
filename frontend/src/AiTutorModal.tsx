import React, { useState } from 'react';
import ReactMarkdown from 'react-markdown';
import { Bot, Send, X, Sparkles, Key } from 'lucide-react';
import { getGeminiResponse } from './aiService';

interface AiTutorModalProps {
  isOpen: boolean;
  onClose: () => void;
  context?: {
    unitTitle?: string;
    questionPrompt?: string;
    userAnswer?: string;
    correctAnswer?: string;
    explanation?: string;
  };
  apiKey: string;
  onSaveApiKey: (key: string) => void;
}

interface Message {
  sender: 'user' | 'ai';
  text: string;
}

export const AiTutorModal: React.FC<AiTutorModalProps> = ({
  isOpen,
  onClose,
  context,
  apiKey,
  onSaveApiKey
}) => {
  const [messages, setMessages] = useState<Message[]>([
    {
      sender: 'ai',
      text: context?.questionPrompt
        ? `Chào bạn! Mình là AI Trợ giảng Destination B1. Bạn đang thắc mắc gì về câu hỏi: "${context.questionPrompt}"? Hãy hỏi mình nhé!`
        : `Chào bạn! Mình là AI Trợ giảng Destination B1. Bạn có thắc mắc gì về phần lý thuyết hay bài tập này không?`
    }
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [showKeyInput, setShowKeyInput] = useState(false);
  const [tempKey, setTempKey] = useState(apiKey);

  if (!isOpen) return null;

  const handleSend = async (userPrompt?: string) => {
    const textToSend = userPrompt || input;
    if (!textToSend.trim() || loading) return;

    const newMessages: Message[] = [...messages, { sender: 'user', text: textToSend }];
    setMessages(newMessages);
    if (!userPrompt) setInput('');
    setLoading(true);

    try {
      const aiReply = await getGeminiResponse(textToSend, context, apiKey);
      setMessages([...newMessages, { sender: 'ai', text: aiReply }]);
    } catch (e: any) {
      setMessages([
        ...newMessages,
        { sender: 'ai', text: `Đã xảy ra lỗi: ${e?.message || 'Không thể kết nối tới AI'}` }
      ]);
    } finally {
      setLoading(false);
    }
  };

  const handleQuickQuestion = (q: string) => {
    handleSend(q);
  };

  return (
    <div className="modal-overlay">
      <div className="modal-content ai-modal">
        <div className="ai-modal-header">
          <div className="ai-title-wrap">
            <div className="ai-icon-badge">
              <Bot size={22} color="#fff" />
            </div>
            <div>
              <h3>AI Trợ Giảng Destination B1</h3>
              <p className="ai-sub">Giải đáp ngữ pháp & mẹo làm bài chi tiết</p>
            </div>
          </div>
          <div className="ai-header-actions">
            <button
              className="key-btn"
              title="Cài đặt Gemini API Key"
              onClick={() => setShowKeyInput(!showKeyInput)}
            >
              <Key size={16} /> {apiKey ? 'Đã có Key' : 'Nhập API Key'}
            </button>
            <button className="close-btn" onClick={onClose}>
              <X size={20} />
            </button>
          </div>
        </div>

        {showKeyInput && (
          <div className="api-key-box">
            <label>Google Gemini API Key (tùy chọn, để trò chuyện thời gian thực):</label>
            <div className="key-input-row">
              <input
                type="password"
                placeholder="AIzaSy..."
                value={tempKey}
                onChange={(e) => setTempKey(e.target.value)}
              />
              <button
                onClick={() => {
                  onSaveApiKey(tempKey);
                  setShowKeyInput(false);
                }}
              >
                Lưu Key
              </button>
            </div>
            <span className="key-hint">Key được lưu an toàn trong trình duyệt của bạn (LocalStorage).</span>
          </div>
        )}

        {context?.questionPrompt && (
          <div className="context-card">
            <div className="context-header">
              <Sparkles size={14} color="#f59e0b" />
              <span>Ngữ cảnh câu hỏi đang chọn</span>
            </div>
            <div className="context-prompt">{context.questionPrompt}</div>
            <div className="context-meta">
              {context.userAnswer && (
                <span>Bạn chọn: <strong>{context.userAnswer}</strong></span>
              )}
              {context.correctAnswer && (
                <span className="ans-tag">Đáp án đúng: <strong>{context.correctAnswer}</strong></span>
              )}
            </div>
          </div>
        )}

        {/* Quick Question Chips */}
        <div className="quick-chips">
          <button onClick={() => handleQuickQuestion("Tại sao đáp án này lại đúng vậy?")}>
            ❓ Tại sao câu này đúng?
          </button>
          <button onClick={() => handleQuickQuestion("Giải thích ngữ pháp câu này giúp tôi với!")}>
            📖 Ngữ pháp liên quan
          </button>
          <button onClick={() => handleQuickQuestion("Cho tôi thêm 2 ví dụ tương tự!")}>
            ✨ Cho thêm ví dụ
          </button>
        </div>

        <div className="ai-messages">
          {messages.map((m, idx) => (
            <div key={idx} className={`message-bubble ${m.sender}`}>
              <div className="bubble-avatar">
                {m.sender === 'ai' ? <Bot size={16} /> : '👤'}
              </div>
              <div className="bubble-text markdown-body">
                <ReactMarkdown>{m.text}</ReactMarkdown>
              </div>
            </div>
          ))}
          {loading && (
            <div className="message-bubble ai">
              <div className="bubble-avatar"><Bot size={16} /></div>
              <div className="bubble-text typing">AI đang phân tích và giải thích...</div>
            </div>
          )}
        </div>

        <div className="ai-input-bar">
          <input
            type="text"
            placeholder="Hỏi AI bất kỳ điều gì về bài học..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSend()}
          />
          <button className="send-btn" onClick={() => handleSend()} disabled={loading}>
            <Send size={18} />
          </button>
        </div>
      </div>
    </div>
  );
};

