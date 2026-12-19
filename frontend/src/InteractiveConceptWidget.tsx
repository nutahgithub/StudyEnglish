import React, { useState } from 'react';
import { 
  Volume2, 
  Zap, 
  Repeat, 
  Lightbulb, 
  Sparkles,
  ArrowRight,
  Clock,
  CheckCircle2,
  Scale
} from 'lucide-react';
import { speechService } from './speechUtils';
import { UNIT_CONCEPTS_MAP } from './unitConceptData';
import type { ConceptMode } from './unitConceptData';
import { UNIT_CONCEPTS_MAP_B2 } from './unitConceptDataB2';
import { UNIT_CONCEPTS_MAP_C1C2 } from './unitConceptDataC1C2';

interface UnitConceptProps {
  unitId: number;
  unitTitle: string;
  unitType: 'grammar' | 'vocabulary';
  theories: Array<{ id: number | string; heading: string; content: string }>;
  courseId?: 'b1' | 'b2' | 'c1c2';
}

export const InteractiveConceptWidget: React.FC<UnitConceptProps> = ({
  unitId,
  unitTitle,
  unitType,
  courseId = 'b1'
}) => {
  const [activeTab, setActiveTab] = useState<number>(0);
  const [playingText, setPlayingText] = useState<string | null>(null);
  const [stativeToggle, setStativeToggle] = useState<'stative' | 'dynamic'>('stative');

  // Reset activeTab when switching units or courses
  React.useEffect(() => {
    setActiveTab(0);
    setPlayingText(null);
  }, [unitId, courseId]);

  const conceptMap = courseId === 'c1c2' 
    ? UNIT_CONCEPTS_MAP_C1C2 
    : (courseId === 'b2' ? UNIT_CONCEPTS_MAP_B2 : UNIT_CONCEPTS_MAP);
  const unitConcept = conceptMap[unitId];
  const modes: ConceptMode[] = unitConcept?.modes || [];
  const currentMode = modes[activeTab] || modes[0];

  const playAudio = (text: string) => {
    const clean = text.trim();
    if (!clean) return;

    if (playingText === clean) {
      speechService.stop();
      setPlayingText(null);
      return;
    }

    setPlayingText(clean);
    speechService.speak(
      clean,
      () => setPlayingText(clean),
      () => setPlayingText(null),
      () => setPlayingText(null)
    );
  };

  if (!currentMode) {
    return null;
  }

  // Render Visual Animation by Type
  const renderVisualAnimation = (mode: ConceptMode) => {
    switch (mode.visualType) {
      case 'timeline-repeat':
        return (
          <div className="timeline-visual repeated-timeline">
            <div className="timeline-axis">
              <div className="axis-point past"><span>Quá khứ</span></div>
              <div className="axis-track">
                {mode.visualData?.dots?.map((d: string, i: number) => (
                  <div key={i} className={`repeat-dot dot-${i + 1}`} title={d}>
                    <span>{d.split(' ')[0]}</span>
                  </div>
                ))}
              </div>
              <div className="axis-point now pulse-now">
                <span className="now-badge">HIỆN TẠI (Now)</span>
              </div>
              <div className="axis-track future-track">
                <div className="repeat-dot dot-6" title="Tương lai"><span>...</span></div>
              </div>
              <div className="axis-point future"><span>Tương lai</span></div>
            </div>
            <div className="timeline-caption">
              <Repeat size={15} color="#4f46e5" />
              <span>{mode.visualData?.caption || 'Các mốc lặp lại chu kỳ tạo thành thói quen cố định.'}</span>
            </div>
          </div>
        );

      case 'timeline-now':
        return (
          <div className="timeline-visual continuous-timeline">
            <div className="timeline-axis">
              <div className="axis-point past"><span>Quá khứ</span></div>
              <div className="axis-track"></div>
              <div className="axis-point now">
                <div className="continuous-energy-wave"></div>
                <span className="now-badge badge-active">ĐANG XẢY RA NGAY LÚC NÀY (NOW)</span>
              </div>
              <div className="axis-track"></div>
              <div className="axis-point future"><span>Tương lai</span></div>
            </div>
            <div className="timeline-caption">
              <Zap size={15} color="#059669" />
              <span>{mode.visualData?.caption || 'Vệt sóng phát sáng: Hành động đang tiếp diễn xung quanh mốc Hiện tại.'}</span>
            </div>
          </div>
        );

      case 'stative-switch':
        return (
          <div className="stative-switch-visual">
            <div className="stative-toggle-bar">
              <button 
                type="button"
                className={`btn-stative-opt ${stativeToggle === 'stative' ? 'active' : ''}`}
                onClick={() => setStativeToggle('stative')}
              >
                💡 Trạng thái / Quan điểm (Tĩnh)
              </button>
              <button 
                type="button"
                className={`btn-stative-opt ${stativeToggle === 'dynamic' ? 'active' : ''}`}
                onClick={() => setStativeToggle('dynamic')}
              >
                ⚙️ Hành vi suy nghĩ / Ăn uống (Động)
              </button>
            </div>

            <div className="stative-card-grid">
              <div className={`stative-card ${stativeToggle === 'stative' ? 'highlighted' : 'dimmed'}`}>
                <div className="card-badge state-badge">🔒 KHÔNG DÙNG V-ING</div>
                <div className="card-example">
                  <strong>"{mode.visualData?.stateSentence}"</strong>
                  <button 
                    type="button"
                    className={`mini-audio-btn ${playingText === mode.visualData?.stateSentence ? 'playing' : ''}`}
                    onClick={() => playAudio(mode.visualData?.stateSentence)}
                    title="Nghe phát âm tiếng Anh"
                  >
                    <Volume2 size={14} />
                  </button>
                </div>
                <p className="card-desc">🇻🇳 {mode.visualData?.stateMeaning}</p>
              </div>

              <div className={`stative-card ${stativeToggle === 'dynamic' ? 'highlighted' : 'dimmed'}`}>
                <div className="card-badge action-badge">⚡ ĐƯỢC PHÉP DÙNG V-ING</div>
                <div className="card-example">
                  <strong>"{mode.visualData?.actionSentence}"</strong>
                  <button 
                    type="button"
                    className={`mini-audio-btn ${playingText === mode.visualData?.actionSentence ? 'playing' : ''}`}
                    onClick={() => playAudio(mode.visualData?.actionSentence)}
                    title="Nghe phát âm tiếng Anh"
                  >
                    <Volume2 size={14} />
                  </button>
                </div>
                <p className="card-desc">🇻🇳 {mode.visualData?.actionMeaning}</p>
              </div>
            </div>
          </div>
        );

      case 'past-completed':
        return (
          <div className="timeline-visual past-interactive-timeline">
            <div className="timeline-axis">
              <div className="axis-point past"><span>Quá khứ</span></div>
              <div className="past-event-zone">
                <div className="past-pin pin-completed">
                  <div className="pin-marker">✔</div>
                  <span className="pin-text">Mốc Quá khứ: ĐÃ HOÀN TẤT TRỌN VẸN</span>
                </div>
              </div>
              <div className="axis-point now">
                <span className="now-badge">HIỆN TẠI (Now)</span>
              </div>
              <div className="axis-point future"><span>Tương lai</span></div>
            </div>
            <div className="timeline-caption">
              <CheckCircle2 size={15} color="#10b981" />
              <span>Hành động đã đóng dấu kết thúc trước khi tới mốc Hiện tại (NOW).</span>
            </div>
          </div>
        );

      case 'past-ongoing':
        return (
          <div className="timeline-visual past-interactive-timeline">
            <div className="timeline-axis">
              <div className="axis-point past"><span>Quá khứ</span></div>
              <div className="past-event-zone">
                <div className="wave-track">
                  <span className="wave-label">7:30 PM: was playing guitar 🎸 (Đang diễn ra)</span>
                </div>
              </div>
              <div className="axis-point now">
                <span className="now-badge">HIỆN TẠI (Now)</span>
              </div>
              <div className="axis-point future"><span>Tương lai</span></div>
            </div>
            <div className="timeline-caption">
              <Clock size={15} color="#3b82f6" />
              <span>Tiến trình kéo dài bao quanh một thời điểm chính xác trong quá khứ.</span>
            </div>
          </div>
        );

      case 'past-interrupted':
        return (
          <div className="timeline-visual past-interactive-timeline">
            <div className="timeline-axis">
              <div className="axis-point past"><span>Quá khứ</span></div>
              <div className="past-event-zone">
                <div className="interrupted-visual">
                  <div className="background-action">
                    <span>was having a shower... (đang tắm - nền)</span>
                  </div>
                  <div className="clash-lightning">
                    <Zap size={20} color="#ef4444" />
                    <span className="clash-text">doorbell rang! (chuông reo xen vào)</span>
                  </div>
                </div>
              </div>
              <div className="axis-point now">
                <span className="now-badge">HIỆN TẠI (Now)</span>
              </div>
              <div className="axis-point future"><span>Tương lai</span></div>
            </div>
          </div>
        );

      case 'past-usedto':
        return (
          <div className="timeline-visual past-interactive-timeline">
            <div className="timeline-axis">
              <div className="axis-point past"><span>Quá khứ</span></div>
              <div className="past-event-zone">
                <div className="usedto-visual">
                  <div className="usedto-dots">
                    <span>🐎 Đi ngựa (Thói quen cũ)</span>
                  </div>
                  <div className="usedto-wall">
                    <span>🚧 Rào cản: Hiện tại đã dùng Ô tô 🚗</span>
                  </div>
                </div>
              </div>
              <div className="axis-point now">
                <span className="now-badge">HIỆN TẠI (Now)</span>
              </div>
              <div className="axis-point future"><span>Tương lai</span></div>
            </div>
          </div>
        );

      case 'timeline-stepback':
        return (
          <div className="timeline-visual past-interactive-timeline">
            <div className="timeline-axis">
              <div className="axis-point past"><span>Quá khứ xa</span></div>
              <div className="past-event-zone">
                <div className="interrupted-visual">
                  <div className="background-action" style={{ background: 'rgba(99, 102, 241, 0.25)', borderColor: '#818cf8', color: '#c7d2fe' }}>
                    <span>1. had left (Tàu đã chạy trước)</span>
                  </div>
                  <ArrowRight size={18} color="#94a3b8" />
                  <div className="background-action" style={{ background: 'rgba(16, 185, 129, 0.2)', borderColor: '#34d399', color: '#a7f3d0' }}>
                    <span>2. arrived (Chúng tôi đến sau)</span>
                  </div>
                </div>
              </div>
              <div className="axis-point now">
                <span className="now-badge">HIỆN TẠI (Now)</span>
              </div>
              <div className="axis-point future"><span>Tương lai</span></div>
            </div>
            <div className="timeline-caption">
              <Clock size={15} color="#818cf8" />
              <span>Past Perfect (had + V3) luôn xảy ra TRƯỚC một hành động Past Simple khác.</span>
            </div>
          </div>
        );

      case 'timeline-bridge':
      case 'timeline-ongoing-bridge':
        return (
          <div className="timeline-visual continuous-timeline">
            <div className="timeline-axis">
              <div className="axis-point past"><span>Quá khứ</span></div>
              <div className="axis-track" style={{ background: 'linear-gradient(90deg, #4f46e5, #10b981)', height: '4px' }}>
                <span style={{ position: 'absolute', top: '-24px', left: '50%', transform: 'translateX(-50%)', fontSize: '0.75rem', color: '#a7f3d0', fontWeight: 700 }}>
                  🌉 Cầu nối: Kết quả kéo dài đến Hiện tại
                </span>
              </div>
              <div className="axis-point now pulse-now">
                <span className="now-badge badge-active">HIỆN TẠI (NOW)</span>
              </div>
              <div className="axis-point future"><span>Tương lai</span></div>
            </div>
          </div>
        );

      case 'future-instant':
      case 'future-planned':
        return (
          <div className="timeline-visual future-timeline">
            <div className="timeline-axis">
              <div className="axis-point past"><span>Quá khứ</span></div>
              <div className="axis-point now">
                <span className="now-badge">HIỆN TẠI (Now)</span>
                <div style={{ marginTop: '6px', fontSize: '0.74rem', color: '#cbd5e1' }}>
                  {mode.visualType === 'future-instant' ? '⚡ Quyết định tức thì' : '👁️ Bằng chứng hiện tại (Mây đen)'}
                </div>
              </div>
              <div className="axis-track" style={{ background: 'linear-gradient(90deg, #3b82f6, #10b981)', height: '3px' }}>
                <span style={{ position: 'absolute', top: '-22px', left: '50%', transform: 'translateX(-50%)', fontSize: '0.75rem', color: '#6ee7b7', fontWeight: 800 }}>
                  {mode.visualType === 'future-instant' ? '➔ will + V (Hứa / Quyết định ngay)' : '➔ is going to + V (Sắp sửa xảy ra)'}
                </span>
              </div>
              <div className="axis-point future">
                <span className="now-badge" style={{ background: '#10b981', borderColor: '#34d399' }}>TƯƠNG LAI</span>
              </div>
            </div>
            <div className="timeline-caption">
              <Sparkles size={15} color="#38bdf8" />
              <span>{mode.visualType === 'future-instant' ? 'Dùng WILL khi quyết định bộc phát ngay thời điểm nói.' : 'Dùng BE GOING TO khi đã có kế hoạch hoặc có bằng chứng trước mắt.'}</span>
            </div>
          </div>
        );

      case 'pyramid-in-on-at':
        return (
          <div className="pyramid-visual-container">
            <div className="pyramid-level pyramid-at">
              <div className="level-badge">AT (Đỉnh nhọn nhất)</div>
              <div className="level-desc">{mode.visualData?.atTier}</div>
            </div>
            <div className="pyramid-level pyramid-on">
              <div className="level-badge">ON (Tầng giữa)</div>
              <div className="level-desc">{mode.visualData?.onTier}</div>
            </div>
            <div className="pyramid-level pyramid-in">
              <div className="level-badge">IN (Tầng đáy bao quát nhất)</div>
              <div className="level-desc">{mode.visualData?.inTier}</div>
            </div>
          </div>
        );

      case 'passive-transform':
        return (
          <div className="passive-transform-visual">
            <div className="transform-row active-row">
              <span className="transform-label">Chủ động (Active):</span>
              <div className="transform-formula">{mode.visualData?.active}</div>
            </div>
            <div className="transform-arrow-row">
              <span>⬇️ Đảo Tân ngữ lên đầu + be V3/ed + by Chủ ngữ</span>
            </div>
            <div className="transform-row passive-row">
              <span className="transform-label">Bị động (Passive):</span>
              <div className="transform-formula">{mode.visualData?.passive}</div>
            </div>
          </div>
        );

      case 'noun-balance':
        return (
          <div className="visual-card-interactive noun-balance-visual">
            <div className="balance-grid">
              <div className="balance-side countable-side">
                <div className="side-header">
                  <span className="side-icon">📚</span>
                  <h5>Danh từ ĐẾM ĐƯỢC (Countable)</h5>
                </div>
                <div className="side-features">
                  <span className="feat-chip success">✔️ Có dạng số ít & số nhiều (-s/-es)</span>
                  <span className="feat-chip">Đi với: a / an, many, a few, few</span>
                  <span className="feat-chip example-chip">Ví dụ: a book, three apples, many cars</span>
                </div>
              </div>
              <div className="balance-divider">
                <Scale size={26} color="#6366f1" />
              </div>
              <div className="balance-side uncountable-side">
                <div className="side-header">
                  <span className="side-icon">💧</span>
                  <h5>Danh từ KHÔNG ĐẾM ĐƯỢC (Uncountable)</h5>
                </div>
                <div className="side-features">
                  <span className="feat-chip danger">❌ KHÔNG có dạng số nhiều, KHÔNG thêm -s</span>
                  <span className="feat-chip">Đi với: much, a little, little, some</span>
                  <span className="feat-chip example-chip">Ví dụ: water, advice, money, information</span>
                </div>
              </div>
            </div>
          </div>
        );

      case 'article-rules':
        return (
          <div className="visual-card-interactive articles-visual">
            <div className="articles-grid">
              <div className="article-step-card step-a">
                <div className="step-tag">1. a / an</div>
                <div className="step-title">Nhắc đến lần đầu</div>
                <p className="step-desc">Người nghe chưa biết cụ thể vật nào</p>
                <div className="step-example">"I saw <strong>a dog</strong> in the park."</div>
              </div>
              <div className="article-step-arrow">➔</div>
              <div className="article-step-card step-the">
                <div className="step-tag">2. the</div>
                <div className="step-title">Đã xác định / Nhắc lại</div>
                <p className="step-desc">Cả hai đều biết rõ hoặc là duy nhất</p>
                <div className="step-example">"<strong>The dog</strong> was very friendly."</div>
              </div>
              <div className="article-step-arrow">➔</div>
              <div className="article-step-card step-zero">
                <div className="step-tag">3. Ø Zero Article</div>
                <div className="step-title">Nói chung chung / Thể thao</div>
                <p className="step-desc">Danh từ số nhiều chung hoặc bữa ăn</p>
                <div className="step-example">"I love <strong>Ø dogs</strong>." / "Play <strong>Ø football</strong>."</div>
              </div>
            </div>
          </div>
        );

      case 'pronoun-matrix':
        return (
          <div className="visual-card-interactive matrix-visual">
            <div className="matrix-table-wrap">
              <table className="matrix-table">
                <thead>
                  <tr>
                    <th>Chủ ngữ</th>
                    <th>Tân ngữ</th>
                    <th>Tính từ sở hữu (+ Noun)</th>
                    <th>Đại từ sở hữu (Đứng riêng)</th>
                  </tr>
                </thead>
                <tbody>
                  <tr><td><strong>I</strong></td><td>me</td><td><strong>my</strong> book</td><td><strong>mine</strong></td></tr>
                  <tr><td><strong>You</strong></td><td>you</td><td><strong>your</strong> car</td><td><strong>yours</strong></td></tr>
                  <tr><td><strong>He / She</strong></td><td>him / her</td><td><strong>his / her</strong> dog</td><td><strong>his / hers</strong></td></tr>
                  <tr><td><strong>We / They</strong></td><td>us / them</td><td><strong>our / their</strong> house</td><td><strong>ours / theirs</strong></td></tr>
                </tbody>
              </table>
            </div>
            <div className="matrix-tip">💡 <strong>Mẹo nhớ:</strong> Tính từ sở hữu bắt buộc phải có Danh từ theo sau (<code>my car</code>), còn đại từ sở hữu đứng một mình (<code>It is mine</code>).</div>
          </div>
        );

      case 'relative-link':
        return (
          <div className="visual-card-interactive relative-visual">
            <div className="relative-cards-row">
              <div className="rel-card who-card">
                <span className="rel-icon">👤</span>
                <span className="rel-word">WHO</span>
                <span className="rel-target">Dành cho NGƯỜI</span>
                <span className="rel-ex">"The teacher <strong>who</strong> helped me"</span>
              </div>
              <div className="rel-card which-card">
                <span className="rel-icon">📦</span>
                <span className="rel-word">WHICH</span>
                <span className="rel-target">Dành cho VẬT</span>
                <span className="rel-ex">"The car <strong>which</strong> broke down"</span>
              </div>
              <div className="rel-card whose-card">
                <span className="rel-icon">🔑</span>
                <span className="rel-word">WHOSE</span>
                <span className="rel-target">Chỉ SỞ HỮU</span>
                <span className="rel-ex">"The boy <strong>whose</strong> bike was stolen"</span>
              </div>
              <div className="rel-card that-card">
                <span className="rel-icon">🔀</span>
                <span className="rel-word">THAT</span>
                <span className="rel-target">Thay cho CẢ HAI</span>
                <span className="rel-ex">"In defining relative clauses"</span>
              </div>
            </div>
          </div>
        );

      case 'modal-gauge':
        return (
          <div className="visual-card-interactive modal-gauge-visual">
            <div className="gauge-title">Thước đo Mức độ Bắt buộc & Tính Chắc chắn</div>
            <div className="gauge-bars-stack">
              <div className="gauge-bar-item bar-must">
                <span className="gauge-percent">100%</span>
                <div className="gauge-fill-wrap">
                  <div className="gauge-fill fill-100">
                    <span className="gauge-label">MUST / HAVE TO (Bắt buộc tuyệt đối hoặc Chắc chắn 100%)</span>
                  </div>
                </div>
                <span className="gauge-example">"You must wear a helmet."</span>
              </div>
              <div className="gauge-bar-item bar-should">
                <span className="gauge-percent">70%</span>
                <div className="gauge-fill-wrap">
                  <div className="gauge-fill fill-70">
                    <span className="gauge-label">SHOULD / OUGHT TO (Lời khuyên nên làm)</span>
                  </div>
                </div>
                <span className="gauge-example">"You should study harder."</span>
              </div>
              <div className="gauge-bar-item bar-might">
                <span className="gauge-percent">30%</span>
                <div className="gauge-fill-wrap">
                  <div className="gauge-fill fill-30">
                    <span className="gauge-label">MAY / MIGHT / COULD (Có thể xảy ra, không chắc chắn)</span>
                  </div>
                </div>
                <span className="gauge-example">"It might rain later."</span>
              </div>
            </div>
          </div>
        );

      case 'tag-inversion':
        return (
          <div className="visual-card-interactive tag-visual">
            <div className="tag-comparison-grid">
              <div className="tag-box tag-pos-neg">
                <div className="tag-clause pos-clause">Vế trước Khẳng định (+)</div>
                <span className="tag-arrow">➔</span>
                <div className="tag-clause neg-clause">Đuôi Phủ định (-)</div>
                <div className="tag-ex">"You <strong>are</strong> learning English, <strong>aren't you?</strong>"</div>
              </div>
              <div className="tag-box tag-neg-pos">
                <div className="tag-clause neg-clause">Vế trước Phủ định (-)</div>
                <span className="tag-arrow">➔</span>
                <div className="tag-clause pos-clause">Đuôi Khẳng định (+)</div>
                <div className="tag-ex">"She <strong>can't</strong> swim, <strong>can she?</strong>"</div>
              </div>
            </div>
          </div>
        );

      case 'so-such-scale':
        return (
          <div className="visual-card-interactive so-such-visual">
            <div className="scale-formula-grid">
              <div className="formula-box box-so">
                <span className="formula-badge">SO + Tính từ</span>
                <div className="formula-pattern">SO + Adjective + THAT</div>
                <div className="formula-ex">"It was <strong>so hot</strong> that we stayed inside."</div>
              </div>
              <div className="formula-box box-such">
                <span className="formula-badge">SUCH + Cụm danh từ</span>
                <div className="formula-pattern">SUCH + (a/an) + Adj + Noun + THAT</div>
                <div className="formula-ex">"It was <strong>such a hot day</strong> that we stayed inside."</div>
              </div>
              <div className="formula-box box-too">
                <span className="formula-badge">TOO (Quá mức không thể)</span>
                <div className="formula-pattern">TOO + Adj + to V</div>
                <div className="formula-ex">"The box is <strong>too heavy to lift</strong>."</div>
              </div>
              <div className="formula-box box-enough">
                <span className="formula-badge">ENOUGH (Đủ để làm gì)</span>
                <div className="formula-pattern">Adj + ENOUGH + to V (Đứng sau tính từ)</div>
                <div className="formula-ex">"He is <strong>old enough to drive</strong>."</div>
              </div>
            </div>
          </div>
        );

      case 'comp-ladder':
        return (
          <div className="visual-card-interactive comp-ladder-visual">
            <div className="ladder-steps">
              <div className="ladder-step step-base">
                <span className="step-num">Bậc 1</span>
                <span className="step-name">Tính từ gốc (Positive)</span>
                <span className="step-sample">tall / expensive</span>
              </div>
              <div className="ladder-step step-comp">
                <span className="step-num">Bậc 2</span>
                <span className="step-name">So sánh hơn (2 đối tượng)</span>
                <span className="step-sample">taller than / more expensive than</span>
              </div>
              <div className="ladder-step step-super">
                <span className="step-num">Bậc 3 🏆</span>
                <span className="step-name">So sánh nhất (Từ 3 đối tượng trở lên)</span>
                <span className="step-sample">the tallest / the most expensive</span>
              </div>
            </div>
          </div>
        );

      case 'cond-tree':
        return (
          <div className="visual-card-interactive cond-tree-visual">
            <div className="cond-branches-grid">
              <div className="cond-branch branch-type1">
                <div className="branch-header">
                  <span className="branch-badge type1">Loại 1: Có Thật Ở Tương Lai</span>
                  <span className="branch-prob">50% Có thể xảy ra</span>
                </div>
                <div className="branch-formula">IF + V(hiện tại), S + WILL + V</div>
                <div className="branch-ex">"If it rains tomorrow, we will stay at home."</div>
              </div>
              <div className="cond-branch branch-type2">
                <div className="branch-header">
                  <span className="branch-badge type2">Loại 2: Giả Định Trái Thực Tế Hiện Tại</span>
                  <span className="branch-prob">0% Trái thực tế</span>
                </div>
                <div className="branch-formula">IF + V2/ed (were), S + WOULD + V</div>
                <div className="branch-ex">"If I were rich, I would travel around the world."</div>
              </div>
            </div>
          </div>
        );

      case 'cond-regret':
        return (
          <div className="visual-card-interactive cond-regret-visual">
            <div className="regret-header">
              <span className="regret-badge">Điều kiện Loại 3: Giả Định & Tiếc Nuối Quá Khứ</span>
            </div>
            <div className="regret-timeline-box">
              <div className="real-past">
                <span className="tag-real">Thực tế trong quá khứ:</span>
                <span>Không học chăm ➔ Thi trượt ❌</span>
              </div>
              <div className="regret-arrow">⬇️ Giả định điều ngược lại:</div>
              <div className="unreal-past">
                <div className="regret-formula">IF + HAD + V3/ed, S + WOULD HAVE + V3/ed</div>
                <div className="regret-ex">"If I had studied harder, I would have passed the exam."</div>
              </div>
            </div>
          </div>
        );

      case 'reported-shift':
        return (
          <div className="visual-card-interactive reported-shift-visual">
            <div className="shift-header">Quy tắc LÙI 1 BƯỚC THỜI GIAN khi Tường thuật Gián tiếp</div>
            <div className="shift-grid">
              <div className="shift-row">
                <span className="direct-col">Present Simple: <em>"I work"</em></span>
                <span className="shift-arrow">➔</span>
                <span className="indirect-col">Past Simple: <strong>worked</strong></span>
              </div>
              <div className="shift-row">
                <span className="direct-col">Present Continuous: <em>"I am doing"</em></span>
                <span className="shift-arrow">➔</span>
                <span className="indirect-col">Past Continuous: <strong>was doing</strong></span>
              </div>
              <div className="shift-row">
                <span className="direct-col">Past Simple / Present Perfect: <em>"did / have done"</em></span>
                <span className="shift-arrow">➔</span>
                <span className="indirect-col">Past Perfect: <strong>had done</strong></span>
              </div>
              <div className="shift-row">
                <span className="direct-col">will / can: <em>"will / can"</em></span>
                <span className="shift-arrow">➔</span>
                <span className="indirect-col">would / could: <strong>would / could</strong></span>
              </div>
            </div>
          </div>
        );

      case 'object-swap':
        return (
          <div className="visual-card-interactive object-swap-visual">
            <div className="swap-title">2 Cách Diễn Đạt Tân Ngữ Với Động Từ Tặng/Cho (give, send, buy...)</div>
            <div className="swap-options-grid">
              <div className="swap-opt-card opt-1">
                <span className="opt-tag">Cách 1: Người trước, Vật sau</span>
                <div className="opt-formula">S + V + Người + Vật</div>
                <div className="opt-ex">"My father gave <strong>ME</strong> (người) <strong>a watch</strong> (vật)."</div>
              </div>
              <div className="swap-opt-card opt-2">
                <span className="opt-tag">Cách 2: Vật trước, có giới từ TO/FOR</span>
                <div className="opt-formula">S + V + Vật + TO / FOR + Người</div>
                <div className="opt-ex">"My father gave <strong>a watch</strong> (vật) <strong>TO ME</strong> (người)."</div>
              </div>
            </div>
          </div>
        );

      case 'wish-ladder':
        return (
          <div className="visual-card-interactive wish-ladder-visual">
            <div className="wish-title">Quy Tắc Câu Ước Với WISH: Luôn Lùi Thì</div>
            <div className="wish-steps-stack">
              <div className="wish-step-item wish-present">
                <span className="wish-time-badge">Ước ở Hiện tại</span>
                <span className="wish-formula">S + wish + <strong>V2/ed (Past Simple)</strong></span>
                <span className="wish-sample">"I wish I <strong>had</strong> a bigger house." (Hiện tại không có)</span>
              </div>
              <div className="wish-step-item wish-past">
                <span className="wish-time-badge">Ước ở Quá khứ</span>
                <span className="wish-formula">S + wish + <strong>had + V3/ed (Past Perfect)</strong></span>
                <span className="wish-sample">"I wish I <strong>had known</strong> the truth." (Quá khứ không biết)</span>
              </div>
              <div className="wish-step-item wish-future">
                <span className="wish-time-badge">Ước phàn nàn / Đổi thói quen</span>
                <span className="wish-formula">S + wish + <strong>would + V</strong></span>
                <span className="wish-sample">"I wish you <strong>would stop</strong> making noise!"</span>
              </div>
            </div>
          </div>
        );

      case 'verb-sorter':
        return (
          <div className="visual-card-interactive verb-sorter-visual">
            <div className="sorter-baskets-grid">
              <div className="basket-card ving-basket">
                <div className="basket-header">
                  <span className="basket-icon">🎵</span>
                  <h5>Đi Với V-ING (Gerund)</h5>
                </div>
                <p className="basket-desc">Hành động đã trải nghiệm hoặc thói quen, sở thích</p>
                <div className="verb-chips-wrap">
                  <span className="v-chip">enjoy</span>
                  <span className="v-chip">avoid</span>
                  <span className="v-chip">mind</span>
                  <span className="v-chip">consider</span>
                  <span className="v-chip">admit</span>
                  <span className="v-chip">suggest</span>
                  <span className="v-chip">keep</span>
                </div>
                <div className="basket-ex">"I <strong>enjoy listening</strong> to music."</div>
              </div>

              <div className="basket-card tov-basket">
                <div className="basket-header">
                  <span className="basket-icon">🎯</span>
                  <h5>Đi Với TO-V (Infinitive)</h5>
                </div>
                <p className="basket-desc">Mục đích, kế hoạch, hướng tới tương lai</p>
                <div className="verb-chips-wrap">
                  <span className="v-chip">decide</span>
                  <span className="v-chip">hope</span>
                  <span className="v-chip">want</span>
                  <span className="v-chip">plan</span>
                  <span className="v-chip">promise</span>
                  <span className="v-chip">refuse</span>
                  <span className="v-chip">manage</span>
                </div>
                <div className="basket-ex">"I <strong>decided to study</strong> English."</div>
              </div>
            </div>
          </div>
        );

      case 'logic-gate':
        return (
          <div className="visual-card-interactive logic-gate-visual">
            <div className="gate-grid">
              <div className="gate-item gate-both">
                <span className="gate-tag">BOTH ... AND</span>
                <span className="gate-meaning">Cả hai (A + B cùng ĐÚNG)</span>
                <span className="gate-ex">"<strong>Both</strong> Peter <strong>and</strong> Mary passed the exam."</span>
              </div>
              <div className="gate-item gate-either">
                <span className="gate-tag">EITHER ... OR</span>
                <span className="gate-meaning">Một trong hai (Hoặc A hoặc B)</span>
                <span className="gate-ex">"You can choose <strong>either</strong> coffee <strong>or</strong> tea."</span>
              </div>
              <div className="gate-item gate-neither">
                <span className="gate-tag">NEITHER ... NOR</span>
                <span className="gate-meaning">Cả hai cùng KHÔNG (Phủ định cả A và B)</span>
                <span className="gate-ex">"<strong>Neither</strong> answer <strong>was</strong> correct."</span>
              </div>
            </div>
          </div>
        );

      case 'bridge-contrast':
        return (
          <div className="visual-card-interactive bridge-visual">
            <div className="bridge-contrast-grid">
              <div className="contrast-card card-clause">
                <span className="contrast-badge">Đi với MỆNH ĐỀ (S + V)</span>
                <div className="contrast-words">Although / Even though / Because / Since</div>
                <div className="contrast-ex">"<strong>Although it rained heavily</strong> (S+V), they went out."</div>
              </div>
              <div className="contrast-card card-noun">
                <span className="contrast-badge">Đi với DANH TỪ / V-ING</span>
                <div className="contrast-words">Despite / In spite of / Because of</div>
                <div className="contrast-ex">"<strong>Despite the heavy rain</strong> (Noun phrase), they went out."</div>
              </div>
            </div>
          </div>
        );

      case 'service-triangle':
        return (
          <div className="visual-card-interactive causative-visual">
            <div className="causative-title">Cấu Trúc Nhờ Vả / Thuê Dịch Vụ (The Causative)</div>
            <div className="triangle-flow">
              <div className="triangle-node node-you">
                <span className="node-icon">👤</span>
                <span className="node-title">Bạn (Người thuê)</span>
              </div>
              <div className="triangle-arrow">➔ Thuê ➔</div>
              <div className="triangle-node node-pro">
                <span className="node-icon">✂️</span>
                <span className="node-title">Thợ chuyên nghiệp</span>
              </div>
              <div className="triangle-arrow">➔ Hoàn thành ➔</div>
              <div className="triangle-node node-obj">
                <span className="node-icon">🚗</span>
                <span className="node-title">Đồ vật (Xong)</span>
              </div>
            </div>
            <div className="causative-formula-box">
              <code>S + HAVE / GET + Vật (Object) + V3/ed (done)</code>
              <div className="causative-ex">"I <strong>had my hair cut</strong> yesterday." (Thợ cắt tóc làm)</div>
            </div>
          </div>
        );

      case 'vocab-pairs':
        return (
          <div className="vocab-pairs-container">
            <div className="vocab-pairs-heading">
              <Sparkles size={18} color="#db2777" />
              <span>Phân biệt cặp từ dễ nhầm lẫn nhất trong chủ đề</span>
            </div>

            <div className="vocab-pairs-grid">
              {mode.visualData?.pairs?.map((p: any, idx: number) => (
                <div key={idx} className="vocab-pair-card">
                  <div className="pair-card-header">
                    <span className="pair-title">{p.pair}</span>
                  </div>

                  <div className="pair-columns">
                    {/* Word A */}
                    <div className="pair-col col-a">
                      <div className="col-top">
                        <span className="col-icon">{p.wordA.icon}</span>
                        <span className="col-word">{p.wordA.word}</span>
                      </div>
                      <div className="col-meaning">🇻🇳 {p.wordA.meaning}</div>
                      <div className="col-example">
                        <span>"{p.wordA.example}"</span>
                        <button 
                          type="button"
                          className={`mini-audio-btn ${playingText === p.wordA.example ? 'playing' : ''}`}
                          onClick={() => playAudio(p.wordA.example)}
                          title="Nghe phát âm tiếng Anh chuẩn"
                        >
                          <Volume2 size={13} />
                        </button>
                      </div>
                    </div>

                    <div className="pair-divider">VS</div>

                    {/* Word B */}
                    <div className="pair-col col-b">
                      <div className="col-top">
                        <span className="col-icon">{p.wordB.icon}</span>
                        <span className="col-word">{p.wordB.word}</span>
                      </div>
                      <div className="col-meaning">🇻🇳 {p.wordB.meaning}</div>
                      <div className="col-example">
                        <span>"{p.wordB.example}"</span>
                        <button 
                          type="button"
                          className={`mini-audio-btn ${playingText === p.wordB.example ? 'playing' : ''}`}
                          onClick={() => playAudio(p.wordB.example)}
                          title="Nghe phát âm tiếng Anh chuẩn"
                        >
                          <Volume2 size={13} />
                        </button>
                      </div>
                    </div>
                  </div>

                  <div className="pair-tip">
                    <Lightbulb size={15} color="#d97706" />
                    <span>💡 <strong>Mẹo vàng:</strong> {p.tip}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        );

      default:
        return (
          <div className="universal-concept-card">
            <div className="theory-highlights-grid">
              <div className="highlight-item-card" style={{ gridColumn: '1 / -1' }}>
                <div className="highlight-item-header">
                  <span className="highlight-pill">Khái niệm cốt lõi</span>
                  <h5 className="highlight-name">{mode.title}</h5>
                </div>
                <div className="highlight-sample-sentence">
                  <span className="sentence-quote">"{mode.englishSentence}"</span>
                  <button 
                    type="button"
                    className={`mini-audio-btn ${playingText === mode.englishSentence ? 'playing' : ''}`}
                    onClick={() => playAudio(mode.englishSentence)}
                    title="Nghe phát âm tiếng Anh"
                  >
                    <Volume2 size={15} />
                  </button>
                </div>
                <div style={{ fontSize: '0.84rem', color: '#166534', background: '#f0fdf4', padding: '6px 10px', borderRadius: '6px', marginTop: '6px' }}>
                  🇻🇳 <strong>Dịch nghĩa:</strong> {mode.vietnameseMeaning}
                </div>
              </div>
            </div>
          </div>
        );
    }
  };

  return (
    <div className="interactive-concept-widget">
      <div className="widget-header">
        <div className="widget-header-left">
          <div className="widget-badge-icon">
            <Sparkles size={18} color="#ffffff" />
          </div>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <h3 className="widget-title">Mô Hình Trực Quan Hóa Khái Niệm: {unitTitle}</h3>
              <span className={`tag-type ${unitType === 'grammar' ? 'tag-grammar' : 'tag-vocabulary'}`} style={{ fontSize: '0.72rem', background: 'rgba(99,102,241,0.1)', padding: '2px 8px', borderRadius: '9999px' }}>
                {unitType === 'grammar' ? 'Ngữ pháp' : 'Từ vựng'}
              </span>
            </div>
            <span className="widget-subtitle">Quan sát dòng thời gian & nghe phát âm tiếng Anh trực tiếp để hiểu sâu bản chất</span>
          </div>
        </div>
      </div>

      <div className="concept-body">
        {/* Mode Selector Tabs if multiple modes exist */}
        {modes.length > 1 && (
          <div className="concept-mode-tabs">
            {modes.map((m, idx) => (
              <button
                key={m.id || idx}
                type="button"
                className={`concept-tab-btn ${activeTab === idx ? 'active' : ''}`}
                onClick={() => {
                  setActiveTab(idx);
                  speechService.stop();
                  setPlayingText(null);
                }}
              >
                {m.label}
              </button>
            ))}
          </div>
        )}

        <div className="concept-stage">
          {/* Animated Visual Component */}
          {renderVisualAnimation(currentMode)}

          {/* Explanation & Pure English Audio Card */}
          <div className="concept-detail-box">
            <div className="detail-header">
              <h4>{currentMode.title}</h4>
              <button 
                type="button"
                className={`btn-listen-example ${playingText === currentMode.englishSentence ? 'is-playing' : ''}`}
                onClick={() => playAudio(currentMode.englishSentence)}
                title="Bấm để nghe phát âm tiếng Anh chuẩn"
              >
                <Volume2 size={16} />
                <span>{playingText === currentMode.englishSentence ? 'Đang phát âm...' : 'Nghe phát âm (Tiếng Anh)'}</span>
              </button>
            </div>

            <div className="sentence-display">
              <span className="quote-mark">“</span>
              <span className="sentence-text">{currentMode.englishSentence}</span>
              <span className="quote-mark">”</span>
            </div>

            <div className="sentence-translation" style={{ fontSize: '0.88rem', color: '#166534', background: '#f0fdf4', padding: '8px 12px', borderRadius: '6px', border: '1px solid #bbf7d0', fontWeight: 600 }}>
              🇻🇳 Dịch nghĩa: {currentMode.vietnameseMeaning}
            </div>

            <div className="concept-meta-tags">
              <div className="meta-tag formula">
                <span className="tag-label">Cấu trúc:</span>
                <code>{currentMode.formula}</code>
              </div>
              <div className="meta-tag signals">
                <span className="tag-label">Dấu hiệu nhận biết:</span>
                <span className="tag-val">{currentMode.signals}</span>
              </div>
            </div>

            <div className="concept-reason">
              <Sparkles size={16} className="reason-icon" />
              <span><strong>Bản chất cốt lõi:</strong> {currentMode.coreConcept}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
