import React, { useState, useEffect } from 'react';
import { Volume2, X, Check, Play, Sparkles, Settings2 } from 'lucide-react';
import { speechService, type VoicePreset, STUDIO_VOICE_CONFIGS } from './speechUtils';

interface VoiceSettingsModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSettingsChanged?: () => void;
}

export const VoiceSettingsModal: React.FC<VoiceSettingsModalProps> = ({
  isOpen,
  onClose,
  onSettingsChanged
}) => {
  const [selectedPreset, setSelectedPreset] = useState<VoicePreset>(speechService.getPreset());
  const [selectedURI, setSelectedURI] = useState<string>(speechService.getVoiceURI());
  const [selectedRate, setSelectedRate] = useState<number>(speechService.getRate());
  const [isPlayingTest, setIsPlayingTest] = useState(false);
  const [availableVoices, setAvailableVoices] = useState<SpeechSynthesisVoice[]>([]);

  useEffect(() => {
    if (!isOpen) return;

    // Load available browser voices
    const loadVoices = () => {
      const v = speechService.getEnglishVoices();
      setAvailableVoices(v);
    };

    loadVoices();
    const unsub = speechService.onVoicesLoaded(loadVoices);
    return () => unsub();
  }, [isOpen]);

  if (!isOpen) return null;

  const handleSelectPreset = (preset: VoicePreset) => {
    setSelectedPreset(preset);
    speechService.setPreset(preset);
    if (onSettingsChanged) onSettingsChanged();
  };

  const handleSelectCustomVoice = (uri: string) => {
    setSelectedURI(uri);
    setSelectedPreset('custom');
    speechService.setVoiceURI(uri);
    speechService.setPreset('custom');
    if (onSettingsChanged) onSettingsChanged();
  };

  const handleSelectRate = (rate: number) => {
    setSelectedRate(rate);
    speechService.setRate(rate);
    if (onSettingsChanged) onSettingsChanged();
  };

  const handleTestVoice = () => {
    if (isPlayingTest) {
      speechService.stop();
      setIsPlayingTest(false);
      return;
    }

    const isUk = selectedPreset.startsWith('uk');
    const testPhrase = isUk
      ? "Welcome to Destination! In British English, we say 'at the weekend' and 'take a decision' with clear Cambridge pronunciation."
      : "Welcome to Destination! In American English, we say 'on the weekend' and 'make a decision' with natural American rhythm.";

    const started = speechService.speak(
      testPhrase,
      () => setIsPlayingTest(true),
      () => setIsPlayingTest(false),
      () => setIsPlayingTest(false)
    );
    if (started) {
      setIsPlayingTest(true);
    }
  };

  const activeLabel = speechService.getVoiceLabel();

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="voice-modal-content" onClick={e => e.stopPropagation()}>
        <div className="voice-modal-header">
          <div className="voice-header-title">
            <div className="voice-header-icon-wrap">
              <Settings2 size={20} color="#ffffff" />
            </div>
            <div>
              <h3>Cài Đặt Giọng Đọc & Tốc Độ Audio</h3>
              <p>Trải nghiệm giọng đọc AI Phòng Thu (Studio Neural) tự nhiên như người bản xứ</p>
            </div>
          </div>
          <button className="voice-close-btn" onClick={onClose} title="Đóng cài đặt">
            <X size={20} />
          </button>
        </div>

        <div className="voice-modal-body">
          {/* Active Voice Info Pill */}
          <div className="active-voice-indicator">
            <Sparkles size={16} color="#4f46e5" />
            <span>
              Giọng đang kích hoạt: <strong>{activeLabel}</strong>
            </span>
          </div>

          {/* Section 1: 4 Studio Neural AI Presets */}
          <div className="voice-section">
            <div className="voice-section-title-row">
              <label className="voice-section-label">
                ✨ 1. Giọng Đọc AI Phòng Thu (Studio Neural AI - Tự Nhiên 100%, Không Bị Robot):
              </label>
              <span className="badge-studio-highlight">Độ chân thực cao nhất</span>
            </div>

            <div className="voice-preset-grid">
              {(Object.keys(STUDIO_VOICE_CONFIGS) as Array<Exclude<VoicePreset, 'custom'>>).map((key) => {
                const item = STUDIO_VOICE_CONFIGS[key];
                const isSelected = selectedPreset === key;
                return (
                  <div 
                    key={key}
                    className={`voice-card-option ${isSelected ? 'active' : ''}`}
                    onClick={() => handleSelectPreset(key)}
                  >
                    <div className="option-flag">{item.flag}</div>
                    <div className="option-info">
                      <div className="option-name-row">
                        <span className="option-name">{item.label}</span>
                        <span className={`option-badge ${key === 'uk-female' ? 'recommended' : ''}`}>
                          {item.badge}
                        </span>
                      </div>
                      <span className="option-desc">{item.description}</span>
                    </div>
                    <div className="option-radio">
                      {isSelected ? <Check size={16} /> : <div className="option-radio-dot" />}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Section 2: Direct Device Voices Selector (Offline Browser) */}
          {availableVoices.length > 0 && (
            <div className="voice-section">
              <label className="voice-section-label">
                💻 2. Hoặc Dùng Giọng Máy Offline Trên Thiết Bị ({availableVoices.length} giọng):
              </label>
              <div className="device-voices-dropdown-wrap">
                <select 
                  className="device-voices-select"
                  value={selectedPreset === 'custom' ? selectedURI : ''}
                  onChange={e => {
                    if (e.target.value) {
                      handleSelectCustomVoice(e.target.value);
                    }
                  }}
                >
                  <option value="">-- Chọn giọng máy offline (SAPI / Web Speech API) --</option>
                  {availableVoices.map(v => (
                    <option key={v.voiceURI || v.name} value={v.voiceURI || v.name}>
                      {v.name} ({v.lang})
                    </option>
                  ))}
                </select>
              </div>
              <span className="device-voices-hint">
                Lưu ý: Giọng máy offline phụ thuộc vào gói ngôn ngữ Windows/trình duyệt của bạn và có thể có âm sắc cơ học (robot). Khuyên dùng các giọng AI Phòng Thu ở mục 1 để có trải nghiệm học tốt nhất.
              </span>
            </div>
          )}

          {/* Section 3: Speed Selection */}
          <div className="voice-section">
            <label className="voice-section-label">⚡ 3. Tốc Độ Phát Âm:</label>
            <div className="speed-pills-row">
              {[
                { label: '0.8x (Chậm, rõ âm)', val: 0.8 },
                { label: '0.85x (Vừa phải)', val: 0.85 },
                { label: '0.95x (Chuẩn tự nhiên)', val: 0.95 },
                { label: '1.0x (Tốc độ thường)', val: 1.0 },
                { label: '1.15x (Nhanh)', val: 1.15 },
              ].map(s => (
                <button
                  key={s.val}
                  type="button"
                  className={`speed-pill-btn ${selectedRate === s.val ? 'active' : ''}`}
                  onClick={() => handleSelectRate(s.val)}
                >
                  {s.label}
                </button>
              ))}
            </div>
          </div>

          {/* Test Listen Bar */}
          <div className="voice-test-bar">
            <div className="test-bar-info">
              <Volume2 size={18} color="#4f46e5" />
              <span>Bấm nút để nghe thử giọng <strong>{activeLabel}</strong> ngay:</span>
            </div>
            <button 
              type="button"
              className={`btn-voice-test ${isPlayingTest ? 'is-playing' : ''}`}
              onClick={handleTestVoice}
            >
              {isPlayingTest ? <Volume2 size={16} /> : <Play size={16} />}
              <span>{isPlayingTest ? 'Đang phát âm...' : '🔊 Nghe Thử Ngay'}</span>
            </button>
          </div>
        </div>

        <div className="voice-modal-footer">
          <button className="btn-done-voice" onClick={onClose}>
            Hoàn Tất & Lưu Cài Đặt
          </button>
        </div>
      </div>
    </div>
  );
};
