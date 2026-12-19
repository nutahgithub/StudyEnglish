import React, { useEffect, useState, useMemo, useRef } from 'react';
import ReactMarkdown from 'react-markdown';
import { 
  BookOpen, 
  CheckCircle2, 
  XCircle, 
  ArrowRight, 
  Award, 
  Star, 
  Search, 
  Sparkles, 
  RotateCcw, 
  BookMarked, 
  BrainCircuit, 
  ChevronRight,
  Menu,
  X,
  GraduationCap,
  Trophy,
  Check,
  Image as ImageIcon,
  ArrowUp,
  Maximize2,
  Volume2,
  Film
} from 'lucide-react';
import './App.css';
import destinationB1Data from './destination_b1_data.json';
import destinationB2Data from './destination_b2_data.json';
import destinationC1C2Data from './destination_c1c2_data.json';
import { AiTutorModal } from './AiTutorModal';
import { VoiceSettingsModal } from './VoiceSettingsModal';
import { InteractiveConceptWidget } from './InteractiveConceptWidget';
import { VideoMetaphorOverview, InlineTheoryVisuals, getVideoSeriesUnit } from './VideoTheoryStudio';
import { speechService } from './speechUtils';

type CourseId = 'b1' | 'b2' | 'c1c2';

interface TheorySection {
  id: number;
  heading: string;
  content: string;
}

interface Question {
  id: number;
  type: string;
  prompt: string;
  options?: string[] | null;
  correctAnswer: string;
  explanation?: string;
}

interface Exercise {
  id: number;
  instruction: string;
  questions: Question[];
}

interface Unit {
  id: number;
  title: string;
  type: 'grammar' | 'vocabulary';
  theoryImage?: string;
  theories: TheorySection[];
  exercises: Exercise[];
}

const COURSE_DATA: Record<CourseId, {
  id: CourseId;
  name: string;
  code: string;
  level: string;
  sub: string;
  data: Unit[];
}> = {
  b1: {
    id: 'b1',
    name: 'Destination B1',
    code: 'B1',
    level: 'B1 CEFR',
    sub: 'Grammar & Vocabulary Companion • B1 CEFR',
    data: destinationB1Data as unknown as Unit[],
  },
  b2: {
    id: 'b2',
    name: 'Destination B2',
    code: 'B2',
    level: 'B2 CEFR',
    sub: 'Grammar & Vocabulary with Answer Key • B2 CEFR',
    data: destinationB2Data as unknown as Unit[],
  },
  c1c2: {
    id: 'c1c2',
    name: 'Destination C1 & C2',
    code: 'C1-C2',
    level: 'C1 & C2 CEFR',
    sub: 'Grammar & Vocabulary with Answer Key • C1 & C2 CEFR',
    data: destinationC1C2Data as unknown as Unit[],
  }
};

function App() {
  const [currentCourse, setCurrentCourse] = useState<CourseId>(() => {
    try {
      const saved = localStorage.getItem('dest_active_course');
      return (saved === 'c1c2' || saved === 'b2' ? saved : 'b1') as CourseId;
    } catch {
      return 'b1';
    }
  });

  const units = useMemo(() => COURSE_DATA[currentCourse].data, [currentCourse]);
  const [selectedUnit, setSelectedUnit] = useState<Unit | null>(() => units[0] || null);
  const [filterType, setFilterType] = useState<'all' | 'grammar' | 'vocabulary'>('all');
  const [searchKeyword, setSearchKeyword] = useState('');
  const [isSidebarOpen, setIsSidebarOpen] = useState(() => {
    if (typeof window !== 'undefined') {
      return window.innerWidth >= 1024;
    }
    return true;
  });
  const [activeTab, setActiveTab] = useState<'theory' | 'exercises'>('theory');
  const [showTheoryImage, setShowTheoryImage] = useState(false);
  const [isImageFullscreen, setIsImageFullscreen] = useState(false);
  const [showScrollTop, setShowScrollTop] = useState(false);
  const [selectedExerciseFilter, setSelectedExerciseFilter] = useState<number | null>(null);
  const [floatingVideo, setFloatingVideo] = useState<{
    courseId: CourseId;
    unitId: number;
    title: string;
    currentTime: number;
    thumbnailUrl: string;
    youtubeId?: string;
  } | null>(null);

  const floatingVideoRef = useRef<HTMLVideoElement | null>(null);
  const contentViewportRef = useRef<HTMLDivElement>(null);
  const activeSidebarItemRef = useRef<HTMLLIElement>(null);

  // Completed units set
  const [completedUnits, setCompletedUnits] = useState<Record<number, boolean>>(() => {
    try {
      const savedCourse = localStorage.getItem('dest_active_course') || 'b1';
      const saved = localStorage.getItem(`dest_${savedCourse}_completed_units`);
      return saved ? JSON.parse(saved) : {};
    } catch {
      return {};
    }
  });

  // Quiz states
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [results, setResults] = useState<Record<string, boolean>>({});
  const [submittedExercises, setSubmittedExercises] = useState<Record<number, boolean>>({});
  const [exerciseScores, setExerciseScores] = useState<Record<number, number>>({});

  // Overall user stats
  const [totalXp, setTotalXp] = useState<number>(() => {
    return parseInt(localStorage.getItem('dest_total_xp') || localStorage.getItem('dest_b1_xp') || '0', 10);
  });

  // AI Tutor Modal state
  const [isAiModalOpen, setIsAiModalOpen] = useState(false);
  const [aiContext, setAiContext] = useState<any>(null);
  const [apiKey, setApiKey] = useState<string>(() => {
    return localStorage.getItem('dest_gemini_key') || localStorage.getItem('dest_b1_gemini_key') || '';
  });

  // Audio pronunciation state
  const [speakingPrompt, setSpeakingPrompt] = useState<string | null>(null);
  const [isVoiceModalOpen, setIsVoiceModalOpen] = useState(false);
  const [, setVoiceRenderTick] = useState(0);

  const getVoiceLabel = () => {
    return speechService.getVoiceLabel();
  };

  const handleSpeakSentence = (text: string) => {
    if (speakingPrompt === text) {
      speechService.stop();
      setSpeakingPrompt(null);
    } else {
      setSpeakingPrompt(text);
      speechService.speak(
        text,
        () => setSpeakingPrompt(text),
        () => setSpeakingPrompt(null),
        () => setSpeakingPrompt(null)
      );
    }
  };

  useEffect(() => {
    if (units.length > 0 && (!selectedUnit || !units.find(u => u.id === selectedUnit.id))) {
      setSelectedUnit(units[0]);
    }
  }, [units, selectedUnit]);

  // Scroll active sidebar item into view
  useEffect(() => {
    if (activeSidebarItemRef.current) {
      activeSidebarItemRef.current.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
  }, [selectedUnit]);

  const handleSwitchCourse = (courseId: CourseId) => {
    if (courseId === currentCourse) return;
    setCurrentCourse(courseId);
    try {
      localStorage.setItem('dest_active_course', courseId);
    } catch (e) {
      console.error(e);
    }
    const newUnits = COURSE_DATA[courseId].data;
    setSelectedUnit(newUnits[0] || null);
    setAnswers({});
    setResults({});
    setSubmittedExercises({});
    setExerciseScores({});
    setShowTheoryImage(false);
    setSelectedExerciseFilter(null);
    setSearchKeyword('');
    setFilterType('all');

    try {
      const saved = localStorage.getItem(`dest_${courseId}_completed_units`);
      setCompletedUnits(saved ? JSON.parse(saved) : {});
    } catch {
      setCompletedUnits({});
    }

    setTimeout(() => {
      contentViewportRef.current?.scrollTo({ top: 0, behavior: 'smooth' });
    }, 50);
  };

  const handleSaveApiKey = (key: string) => {
    setApiKey(key);
    localStorage.setItem('dest_gemini_key', key);
    localStorage.setItem('dest_b1_gemini_key', key);
  };

  const handleSelectUnit = (unit: Unit) => {
    setSelectedUnit(unit);
    setAnswers({});
    setResults({});
    setSubmittedExercises({});
    setExerciseScores({});
    setShowTheoryImage(false);
    setSelectedExerciseFilter(null);

    // Smoothly scroll to the very top
    setTimeout(() => {
      contentViewportRef.current?.scrollTo({ top: 0, behavior: 'smooth' });
    }, 50);

    // On mobile, close sidebar after select
    if (window.innerWidth < 1024) {
      setIsSidebarOpen(false);
    }
  };

  const handleScroll = (e: React.UIEvent<HTMLDivElement>) => {
    const top = e.currentTarget.scrollTop;
    if (top > 280) {
      setShowScrollTop(true);
    } else {
      setShowScrollTop(false);
    }
  };

  const scrollToTop = () => {
    contentViewportRef.current?.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const scrollToSection = (sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleTabChange = (tab: 'theory' | 'exercises') => {
    setActiveTab(tab);
    scrollToTop();
  };

  const handleSelectOption = (exId: number, qId: number, option: string) => {
    const key = `${exId}_${qId}`;
    setAnswers(prev => ({ ...prev, [key]: option }));
  };

  const checkExercise = (exercise: Exercise) => {
    const newResults: Record<string, boolean> = { ...results };
    let correctCount = 0;

    exercise.questions.forEach(q => {
      const key = `${exercise.id}_${q.id}`;
      const userAns = (answers[key] || '').trim().toLowerCase();
      const targetAns = q.correctAnswer.trim().toLowerCase();

      // Flexible matching (handles slashes like 'am loving/love' or partial matches)
      const isCorrect = userAns === targetAns ||
        targetAns.split('/').map(s => s.trim().toLowerCase()).includes(userAns) ||
        (userAns.length > 2 && targetAns.includes(userAns)) ||
        (targetAns.length > 2 && userAns.includes(targetAns));

      newResults[key] = isCorrect;
      if (isCorrect) correctCount++;
    });

    setResults(newResults);
    setSubmittedExercises(prev => ({ ...prev, [exercise.id]: true }));
    setExerciseScores(prev => ({ ...prev, [exercise.id]: correctCount }));

    // Calculate XP
    const earnedXp = correctCount * 20;
    const newTotalXp = totalXp + earnedXp;
    setTotalXp(newTotalXp);
    localStorage.setItem('dest_total_xp', newTotalXp.toString());
    localStorage.setItem('dest_b1_xp', newTotalXp.toString());

    // Mark unit complete if score is decent
    if (selectedUnit && correctCount >= Math.ceil(exercise.questions.length * 0.6)) {
      const updatedCompleted = { ...completedUnits, [selectedUnit.id]: true };
      setCompletedUnits(updatedCompleted);
      localStorage.setItem(`dest_${currentCourse}_completed_units`, JSON.stringify(updatedCompleted));
    }
  };

  const resetExercise = (exId: number) => {
    setSubmittedExercises(prev => ({ ...prev, [exId]: false }));
  };

  const openAiForQuestion = (q: Question, exId: number) => {
    const key = `${exId}_${q.id}`;
    setAiContext({
      unitTitle: selectedUnit?.title,
      questionPrompt: q.prompt,
      userAnswer: answers[key] || '(Chưa nhập đáp án)',
      correctAnswer: q.correctAnswer,
      explanation: q.explanation
    });
    setIsAiModalOpen(true);
  };

  const openAiForTheory = (t: TheorySection) => {
    setAiContext({
      unitTitle: selectedUnit ? `Unit ${selectedUnit.id}: ${selectedUnit.title}` : `Destination ${currentCourse.toUpperCase()}`,
      questionPrompt: `Chủ điểm: ${t.heading}\nNội dung: ${t.content}`,
      userAnswer: '',
      correctAnswer: ''
    });
    setIsAiModalOpen(true);
  };

  const openGeneralAi = () => {
    setAiContext({
      unitTitle: selectedUnit ? `Unit ${selectedUnit.id}: ${selectedUnit.title}` : `Destination ${currentCourse.toUpperCase()} General`,
      questionPrompt: '',
      userAnswer: '',
      correctAnswer: ''
    });
    setIsAiModalOpen(true);
  };

  const goToNextUnit = () => {
    if (!selectedUnit) return;
    const currentIndex = units.findIndex(u => u.id === selectedUnit.id);
    if (currentIndex < units.length - 1) {
      handleSelectUnit(units[currentIndex + 1]);
    }
  };

  // Filter units
  const filteredUnits = useMemo(() => {
    return units.filter(u => {
      const matchType = filterType === 'all' || u.type === filterType;
      const matchSearch = u.title.toLowerCase().includes(searchKeyword.toLowerCase()) ||
        `Unit ${u.id}`.toLowerCase().includes(searchKeyword.toLowerCase());
      return matchType && matchSearch;
    });
  }, [units, filterType, searchKeyword]);

  const grammarCount = useMemo(() => units.filter(u => u.type === 'grammar').length, [units]);
  const vocabCount = useMemo(() => units.filter(u => u.type === 'vocabulary').length, [units]);
  const completedCount = useMemo(() => {
    return Object.keys(completedUnits).filter(id => completedUnits[Number(id)] && units.some(u => u.id === Number(id))).length;
  }, [completedUnits, units]);

  // Visible exercises based on stepper filter
  const displayedExercises = useMemo(() => {
    if (!selectedUnit) return [];
    if (selectedExerciseFilter === null) return selectedUnit.exercises;
    const ex = selectedUnit.exercises[selectedExerciseFilter];
    return ex ? [ex] : selectedUnit.exercises;
  }, [selectedUnit, selectedExerciseFilter]);

  return (
    <div className="app-container">
      {/* Top Navbar */}
      <header className="navbar">
        <div className="navbar-left">
          <button 
            className="sidebar-toggle-btn" 
            onClick={() => setIsSidebarOpen(!isSidebarOpen)}
            title={isSidebarOpen ? "Thu gọn thanh bên" : "Mở thanh bên"}
          >
            <Menu size={20} />
          </button>

          <div className="brand" onClick={() => scrollToTop()} style={{ cursor: 'pointer' }}>
            <div className="brand-logo-badge">
              <BookMarked size={22} color="#ffffff" />
            </div>
            <div className="brand-text">
              <div className="brand-title">
                {COURSE_DATA[currentCourse].name} <span className="brand-badge">{COURSE_DATA[currentCourse].code}</span>
              </div>
              <div className="brand-sub">{COURSE_DATA[currentCourse].sub}</div>
            </div>
          </div>

          <div className="course-switch-container">
            <button 
              type="button"
              className={`course-switch-btn ${currentCourse === 'b1' ? 'active' : ''}`}
              onClick={() => handleSwitchCourse('b1')}
              title="Khóa 1: Destination B1 (42 bài học)"
            >
              <span className="course-code-badge b1">B1</span>
              <span>Destination B1</span>
            </button>
            <button 
              type="button"
              className={`course-switch-btn ${currentCourse === 'b2' ? 'active' : ''}`}
              onClick={() => handleSwitchCourse('b2')}
              title="Khóa 2: Destination B2 (28 bài học)"
            >
              <span className="course-code-badge b2">B2</span>
              <span>Destination B2</span>
            </button>
            <button 
              type="button"
              className={`course-switch-btn ${currentCourse === 'c1c2' ? 'active' : ''}`}
              onClick={() => handleSwitchCourse('c1c2')}
              title="Khóa 3: Destination C1 & C2 (26 bài học)"
            >
              <span className="course-code-badge c1c2">C1-C2</span>
              <span>Destination C1 & C2</span>
            </button>
          </div>
        </div>

        {selectedUnit && (
          <div className="navbar-center-pill">
            <span className={`pill-type pill-${selectedUnit.type}`}>
              {selectedUnit.type === 'grammar' ? 'Ngữ pháp' : 'Từ vựng'}
            </span>
            <span className="pill-unit-name">
              Unit {selectedUnit.id}: {selectedUnit.title}
            </span>
          </div>
        )}

        <div className="navbar-right">
          {/* Voice Settings Pill */}
          <button 
            type="button"
            className="stat-pill voice-pill" 
            onClick={() => setIsVoiceModalOpen(true)}
            title="Đổi giọng đọc Studio Anh - Anh / Anh - Mỹ và tốc độ phát âm"
          >
            <Volume2 size={16} className="voice-icon" />
            <span>{getVoiceLabel()}</span>
          </button>

          <div className="stat-pill xp-pill" title="Tổng điểm kinh nghiệm đạt được">
            <Star size={16} className="star-icon" />
            <span>{totalXp.toLocaleString()} XP</span>
          </div>

          <div className="stat-pill progress-pill" title="Số bài học đã hoàn thành">
            <Trophy size={16} className="trophy-icon" />
            <span>{completedCount}/{units.length} Đạt</span>
          </div>

          <button className="btn-ai-header" onClick={openGeneralAi}>
            <Sparkles size={16} />
            <span>Gia sư AI</span>
          </button>
        </div>
      </header>

      {/* Main App Body */}
      <div className="workspace">
        {/* Mobile Backdrop Overlay */}
        <div 
          className={`sidebar-backdrop ${isSidebarOpen ? 'active' : ''}`}
          onClick={() => setIsSidebarOpen(false)}
        />

        {/* Sidebar */}
        <aside className={`sidebar ${isSidebarOpen ? 'open' : 'closed'}`}>
          <div className="sidebar-course-selector">
            <div className="sidebar-course-top-row">
              <span className="sidebar-course-label">
                <span>Khóa học</span>
                <span>{COURSE_DATA[currentCourse].data.length} bài học</span>
              </span>
              <button 
                type="button" 
                className="mobile-sidebar-close-btn"
                onClick={() => setIsSidebarOpen(false)}
                title="Đóng danh mục"
              >
                <X size={18} />
              </button>
            </div>
            <div className="sidebar-course-buttons">
              <button 
                type="button"
                className={`sidebar-course-btn ${currentCourse === 'b1' ? 'active' : ''}`}
                onClick={() => handleSwitchCourse('b1')}
              >
                <span className="sidebar-badge">B1</span>
                <span>B1 (42)</span>
              </button>
              <button 
                type="button"
                className={`sidebar-course-btn ${currentCourse === 'b2' ? 'active' : ''}`}
                onClick={() => handleSwitchCourse('b2')}
              >
                <span className="sidebar-badge">B2</span>
                <span>B2 (28)</span>
              </button>
              <button 
                type="button"
                className={`sidebar-course-btn ${currentCourse === 'c1c2' ? 'active' : ''}`}
                onClick={() => handleSwitchCourse('c1c2')}
              >
                <span className="sidebar-badge">C1-C2</span>
                <span>C1-C2 (26)</span>
              </button>
            </div>
          </div>

          <div className="sidebar-header">
            <div className="search-box">
              <Search size={16} className="search-icon" />
              <input 
                type="text" 
                placeholder="Tìm Unit theo số hoặc tên..."
                value={searchKeyword}
                onChange={e => setSearchKeyword(e.target.value)}
              />
              {searchKeyword && (
                <button className="clear-search-btn" onClick={() => setSearchKeyword('')}>
                  <X size={14} />
                </button>
              )}
            </div>

            <div className="filter-chips">
              <button 
                className={`filter-chip ${filterType === 'all' ? 'active' : ''}`}
                onClick={() => setFilterType('all')}
              >
                Tất cả ({units.length})
              </button>
              <button 
                className={`filter-chip ${filterType === 'grammar' ? 'active' : ''}`}
                onClick={() => setFilterType('grammar')}
              >
                Ngữ pháp ({grammarCount})
              </button>
              <button 
                className={`filter-chip ${filterType === 'vocabulary' ? 'active' : ''}`}
                onClick={() => setFilterType('vocabulary')}
              >
                Từ vựng ({vocabCount})
              </button>
            </div>
          </div>

          <div className="sidebar-list-container">
            <ul className="unit-nav-list">
              {filteredUnits.map(unit => {
                const isSelected = selectedUnit?.id === unit.id;
                const isDone = completedUnits[unit.id];
                const hasVideo = Boolean(getVideoSeriesUnit(currentCourse, unit.id));

                return (
                  <li 
                    key={unit.id}
                    ref={isSelected ? activeSidebarItemRef : null}
                    className={`unit-nav-item ${isSelected ? 'active' : ''}`}
                    onClick={() => handleSelectUnit(unit)}
                  >
                    <div className="unit-item-left">
                      <span className="unit-idx-badge">
                        {unit.id < 10 ? `0${unit.id}` : unit.id}
                      </span>
                      <div className="unit-text-col">
                        <div className="unit-sub-row">
                          <span className={`tag-type tag-${unit.type}`}>
                            {unit.type === 'grammar' ? 'Grammar' : 'Vocabulary'}
                          </span>
                          {hasVideo && (
                            <span className="badge-has-video" title="Có Video Bài Giảng & Tranh 2D">
                              <Film size={10} /> Video
                            </span>
                          )}
                          {isDone && (
                            <span className="badge-done">
                              <Check size={11} strokeWidth={3} /> Xong
                            </span>
                          )}
                        </div>
                        <span className="unit-name">{unit.title}</span>
                      </div>
                    </div>
                    <ChevronRight size={16} className="item-arrow" />
                  </li>
                );
              })}
            </ul>
          </div>
        </aside>

        {/* Content Main Area */}
        <main 
          ref={contentViewportRef}
          className="content-viewport"
          onScroll={handleScroll}
        >
          {!selectedUnit ? (
            <div className="empty-state">
              <Award size={64} color="#4361ee" />
              <h2>Chào mừng bạn đến với {COURSE_DATA[currentCourse].name} Master</h2>
              <p>Hãy chọn một bài học từ thanh menu bên trái để bắt đầu học lý thuyết và luyện bài tập trực tiếp.</p>
            </div>
          ) : (
            <div className="unit-layout-wrapper">
              {/* Unit Hero Banner */}
              <div className="unit-banner-card">
                <div className="unit-banner-meta">
                  <div className="unit-banner-tags">
                    <span className={`badge-banner badge-banner-${selectedUnit.type}`}>
                      {selectedUnit.type === 'grammar' ? 'BÀI HỌC NGỮ PHÁP' : 'BÀI HỌC TỪ VỰNG'}
                    </span>
                    <span className="badge-banner badge-unit-num">
                      Unit {selectedUnit.id} of {units.length}
                    </span>
                    {completedUnits[selectedUnit.id] && (
                      <span className="badge-banner badge-completed">
                        <CheckCircle2 size={13} /> Đã hoàn thành
                      </span>
                    )}
                  </div>
                  <h1 className="unit-main-title">{selectedUnit.title}</h1>
                  <p className="unit-description">
                    Giáo trình chuẩn {COURSE_DATA[currentCourse].name}: Nắm vững cấu trúc, lý thuyết trọng tâm và làm bài tập áp dụng thực tế với hệ thống chấm điểm tự động.
                  </p>
                </div>

                {/* View Tabs */}
                <div className="tab-control-bar">
                  <button 
                    className={`tab-btn ${activeTab === 'theory' ? 'active' : ''}`}
                    onClick={() => handleTabChange('theory')}
                  >
                    <BookOpen size={16} /> Lý thuyết trọng tâm ({selectedUnit.theories?.length || 0})
                  </button>
                  <button 
                    className={`tab-btn ${activeTab === 'exercises' ? 'active' : ''}`}
                    onClick={() => handleTabChange('exercises')}
                  >
                    <GraduationCap size={16} /> Bài tập thực hành ({selectedUnit.exercises?.length || 0})
                  </button>
                </div>
              </div>

              {/* Theory Section */}
              {activeTab === 'theory' && (
                <section id="theory-section" className="section-card theory-section">
                  <div className="section-card-header">
                    <div className="section-header-title">
                      <BookOpen size={22} className="header-icon icon-blue" />
                      <div>
                        <h2>Lý Thuyết Trực Quan & Quy Tắc Trọng Tâm</h2>
                        <span className="section-subtitle">
                          Nắm nhanh bản chất qua ẩn dụ + tranh minh họa 2D đi kèm từng mục ngữ pháp, sau đó luyện bài tập
                        </span>
                      </div>
                    </div>
                    <div className="theory-header-actions">
                      {selectedUnit.theoryImage && (
                        <button
                          type="button"
                          className={`btn-toggle-visual ${showTheoryImage ? 'active' : ''}`}
                          onClick={() => setShowTheoryImage(!showTheoryImage)}
                          title="Xem ảnh chụp trang lý thuyết gốc từ sách Destination"
                        >
                          <ImageIcon size={15} />
                          <span>{showTheoryImage ? 'Ẩn trang sách gốc' : 'Trang sách gốc'}</span>
                        </button>
                      )}
                      <button className="btn-ai-chip" onClick={openGeneralAi}>
                        <BrainCircuit size={15} /> Hỏi AI bài này
                      </button>
                    </div>
                  </div>

                  {/* Optional Original Textbook Diagram (collapsed by default) */}
                  {showTheoryImage && selectedUnit.theoryImage && (
                    <div className="theory-image-container">
                      <div className="image-action-overlay">
                        <button 
                          className="btn-overlay-zoom"
                          onClick={() => setIsImageFullscreen(true)}
                          title="Bấm để phóng to ảnh"
                        >
                          <Maximize2 size={16} /> Phóng to xem rõ
                        </button>
                      </div>
                      <img 
                        src={selectedUnit.theoryImage} 
                        alt={`Biểu đồ lý thuyết Unit ${selectedUnit.id}`}
                        className="theory-scanned-image"
                        onClick={() => setIsImageFullscreen(true)}
                        style={{ cursor: 'zoom-in' }}
                      />
                      <div className="theory-image-caption">
                        📖 Ảnh chụp trang lý thuyết gốc Unit {selectedUnit.id} từ giáo trình {COURSE_DATA[currentCourse].name} (Bấm vào ảnh để phóng to)
                      </div>
                    </div>
                  )}

                  {/* 1. Quick Visual Metaphor Cheat-Sheet + Exam Traps + Optional Collapsible Video */}
                  <VideoMetaphorOverview
                    courseId={currentCourse}
                    unitId={selectedUnit.id}
                    onPinFloatingVideo={(payload) => setFloatingVideo(payload)}
                  />

                  {/* 2. Structured Theory Blocks with Matching 2D Illustrations Embedded Inside Each Block */}
                  <div className="theories-stack">
                    {selectedUnit.theories?.map((theory, tIdx) => (
                      <div key={theory.id} className="theory-block-card">
                        <div className="theory-block-top">
                          <h3 className="theory-heading">{theory.heading}</h3>
                          <button 
                            className="btn-theory-ai"
                            onClick={() => openAiForTheory(theory)}
                            title="Hỏi AI phân tích phần lý thuyết này"
                          >
                            <Sparkles size={14} /> Giảng giải chi tiết
                          </button>
                        </div>

                        {/* Matching 2D Illustrations for THIS exact section */}
                        <InlineTheoryVisuals
                          courseId={currentCourse}
                          unitId={selectedUnit.id}
                          theoryIndex={tIdx}
                        />

                        <div className="theory-body-content markdown-body">
                          <ReactMarkdown>{theory.content}</ReactMarkdown>
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* 3. Interactive Visual Timeline & Pronunciation Practice */}
                  <InteractiveConceptWidget 
                    unitId={selectedUnit.id}
                    unitTitle={selectedUnit.title}
                    unitType={selectedUnit.type}
                    theories={selectedUnit.theories || []}
                    courseId={currentCourse}
                  />

                  {/* Transition to Exercises CTA */}
                  <div className="theory-bottom-cta">
                    <div className="cta-text">
                      <h4>Đã nắm vững lý thuyết Unit {selectedUnit.id}?</h4>
                      <p>Làm ngay {selectedUnit.exercises?.length || 0} bài tập thực hành để vận dụng ngữ pháp và ghi nhớ từ vựng lâu hơn!</p>
                    </div>
                    <button 
                      className="btn-start-exercises"
                      onClick={() => handleTabChange('exercises')}
                    >
                      <GraduationCap size={18} /> Chuyển sang Làm Bài Tập Thực Hành ➔
                    </button>
                  </div>
                </section>
              )}

              {/* Exercises Section */}
              {activeTab === 'exercises' && (
                <section id="exercises-section" className="section-card exercises-section">
                  <div className="section-card-header">
                    <div className="section-header-title">
                      <GraduationCap size={22} className="header-icon icon-amber" />
                      <div>
                        <h2>Luyện Tập & Thực Hành Làm Bài</h2>
                        <span className="section-subtitle">Làm bài trực tiếp, nhận kết quả chấm tự động và giải thích chi tiết</span>
                      </div>
                    </div>
                  </div>

                  {/* Exercise Stepper / Quick Navigation */}
                  {selectedUnit.exercises && selectedUnit.exercises.length > 1 && (
                    <div className="exercise-stepper-bar">
                      <span className="stepper-label">Chọn bài luyện tập:</span>
                      <div className="stepper-chips">
                        <button
                          className={`stepper-chip ${selectedExerciseFilter === null ? 'active' : ''}`}
                          onClick={() => {
                            setSelectedExerciseFilter(null);
                            scrollToSection('exercises-section');
                          }}
                        >
                          Tất cả ({selectedUnit.exercises.length} bài)
                        </button>
                        {selectedUnit.exercises.map((ex, idx) => {
                          const isDone = submittedExercises[ex.id];
                          const score = exerciseScores[ex.id];
                          return (
                            <button
                              key={ex.id}
                              className={`stepper-chip ${selectedExerciseFilter === idx ? 'active' : ''} ${isDone ? 'done' : ''}`}
                              onClick={() => {
                                setSelectedExerciseFilter(idx);
                                setTimeout(() => {
                                  document.getElementById(`exercise-${ex.id}`)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                                }, 50);
                              }}
                            >
                              <span>Bài {idx + 1}</span>
                              {isDone && <Check size={12} strokeWidth={3} className="chip-check" />}
                              {isDone && <span className="chip-score">{score}/{ex.questions.length}</span>}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  )}

                  <div className="exercises-stack">
                    {displayedExercises.map((ex) => {
                      const isSubmitted = submittedExercises[ex.id];
                      const currentScore = exerciseScores[ex.id] ?? 0;
                      const totalQuestions = ex.questions.length;
                      const realIndex = selectedUnit.exercises.findIndex(item => item.id === ex.id);

                      return (
                        <div key={ex.id} id={`exercise-${ex.id}`} className="exercise-card">
                          <div className="exercise-instruction-banner">
                            <span className="ex-number-tag">Bài {realIndex + 1}</span>
                            <div className="ex-instruction-text">{ex.instruction}</div>
                          </div>

                          <div className="question-list">
                            {ex.questions.map((q, qIndex) => {
                              const key = `${ex.id}_${q.id}`;
                              const userChoice = answers[key] || '';
                              const hasResult = results[key] !== undefined;
                              const isCorrect = results[key];

                              return (
                                <div key={q.id} className={`question-box ${hasResult ? (isCorrect ? 'box-correct' : 'box-incorrect') : ''}`}>
                                  <div className="question-prompt-row">
                                    <span className="q-badge">{qIndex + 1}</span>
                                    <div className="q-prompt-text">{q.prompt}</div>
                                    <button 
                                      type="button" 
                                      className={`btn-speak-question ${speakingPrompt === q.prompt ? 'speaking' : ''}`}
                                      onClick={() => handleSpeakSentence(q.prompt)}
                                      title="Bấm để nghe phát âm câu này"
                                    >
                                      <Volume2 size={16} />
                                    </button>
                                  </div>

                                  {/* Multiple Choice Options */}
                                  {q.type === 'multiple_choice' && q.options && (
                                    <div className="options-grid">
                                      {q.options.map((opt, optIdx) => {
                                        const isSelected = userChoice === opt;
                                        return (
                                          <button
                                            key={optIdx}
                                            type="button"
                                            className={`option-btn ${isSelected ? 'selected' : ''}`}
                                            onClick={() => !isSubmitted && handleSelectOption(ex.id, q.id, opt)}
                                            disabled={isSubmitted}
                                          >
                                            <div className="radio-circle">
                                              {isSelected && <div className="radio-dot" />}
                                            </div>
                                            <span className="option-label">{opt}</span>
                                          </button>
                                        );
                                      })}
                                    </div>
                                  )}

                                  {/* Fill in the blank input */}
                                  {q.type !== 'multiple_choice' && (
                                    <div className="input-field-wrap">
                                      <input 
                                        type="text"
                                        className={`answer-input ${hasResult ? (isCorrect ? 'input-correct' : 'input-incorrect') : ''}`}
                                        placeholder="Gõ đáp án của bạn vào đây..."
                                        value={userChoice}
                                        onChange={e => handleSelectOption(ex.id, q.id, e.target.value)}
                                        disabled={isSubmitted}
                                        onKeyDown={e => {
                                          if (e.key === 'Enter' && !isSubmitted) {
                                            checkExercise(ex);
                                          }
                                        }}
                                      />
                                    </div>
                                  )}

                                  {/* Result & Explanation Feedback */}
                                  {hasResult && (
                                    <div className={`answer-feedback ${isCorrect ? 'feedback-success' : 'feedback-error'}`}>
                                      <div className="feedback-content">
                                        <div className="feedback-status-line">
                                          {isCorrect ? (
                                            <>
                                              <CheckCircle2 size={18} className="feedback-icon icon-success" />
                                              <span className="status-label status-success">Chính xác! Làm rất tốt.</span>
                                            </>
                                          ) : (
                                            <>
                                              <XCircle size={18} className="feedback-icon icon-error" />
                                              <span className="status-label status-error">
                                                Chưa chính xác! Đáp án đúng: <strong>"{q.correctAnswer}"</strong>
                                              </span>
                                            </>
                                          )}
                                        </div>

                                        {q.explanation && (
                                          <div className="explanation-bubble">
                                            💡 <strong>Giải thích:</strong> {q.explanation}
                                          </div>
                                        )}
                                      </div>

                                      <button 
                                        className="btn-ask-ai-item"
                                        onClick={() => openAiForQuestion(q, ex.id)}
                                        title="Hỏi AI phân tích câu này"
                                      >
                                        <Sparkles size={14} /> Hỏi AI vì sao?
                                      </button>
                                    </div>
                                  )}
                                </div>
                              );
                            })}
                          </div>

                          {/* Exercise Action / Score Footer */}
                          <div className="exercise-footer-actions">
                            {!isSubmitted ? (
                              <button 
                                className="btn-submit-exercise"
                                onClick={() => checkExercise(ex)}
                              >
                                <CheckCircle2 size={18} /> Nộp bài & Chữa bài
                              </button>
                            ) : (
                              <div className="score-summary-card">
                                <div className="score-visual">
                                  <div className="score-ring">
                                    <span className="score-points">{currentScore}/{totalQuestions}</span>
                                    <span className="score-sub">Điểm số</span>
                                  </div>
                                  <div className="score-texts">
                                    <h3>{currentScore === totalQuestions ? 'Xuất sắc! Tuyệt đối 100%' : 'Đã hoàn thành bài tập!'}</h3>
                                    <p>Bạn đã nhận được <strong>+{currentScore * 20} XP</strong> kinh nghiệm học tập.</p>
                                  </div>
                                </div>

                                <div className="score-actions">
                                  <button 
                                    className="btn-retry" 
                                    onClick={() => resetExercise(ex.id)}
                                  >
                                    <RotateCcw size={16} /> Làm lại
                                  </button>
                                  <button 
                                    className="btn-next-unit" 
                                    onClick={goToNextUnit}
                                  >
                                    <span>Unit tiếp theo</span>
                                    <ArrowRight size={16} />
                                  </button>
                                </div>
                              </div>
                            )}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </section>
              )}
            </div>
          )}
        </main>
      </div>

      {/* Floating Scroll to Top Button */}
      {showScrollTop && (
        <button 
          className="scroll-to-top-btn" 
          onClick={scrollToTop}
          title="Cuộn lên đầu trang"
        >
          <ArrowUp size={20} />
        </button>
      )}

      {/* Floating Pinned Video Mini-Player (Vừa xem video vừa làm bài tập) */}
      {floatingVideo && (
        <div className="floating-mini-video">
          <div className="mini-video-header">
            <div className="mini-video-title-wrap">
              <Film size={13} />
              <span className="mini-video-title" title={floatingVideo.title}>
                Unit {floatingVideo.unitId}: {floatingVideo.title}
              </span>
            </div>
            <div className="mini-video-actions">
              {activeTab === 'theory' && (
                <button
                  type="button"
                  className="mini-video-switch-btn"
                  onClick={() => handleTabChange('exercises')}
                  title="Chuyển sang tab Bài tập trong khi vẫn xem video"
                >
                  Làm bài tập
                </button>
              )}
              <button
                type="button"
                className="mini-video-close"
                onClick={() => setFloatingVideo(null)}
                title="Đóng trình phát nhỏ"
              >
                <X size={15} />
              </button>
            </div>
          </div>
          <video
            key={`float_${floatingVideo.courseId}_${floatingVideo.unitId}`}
            ref={floatingVideoRef}
            className="mini-video-el"
            src={`/api/video-stream?course=${floatingVideo.courseId}&unit=${floatingVideo.unitId}&type=master`}
            poster={floatingVideo.thumbnailUrl}
            controls
            autoPlay
            playsInline
            onLoadedMetadata={(e) => {
              if (floatingVideo.currentTime > 0) {
                e.currentTarget.currentTime = floatingVideo.currentTime;
              }
            }}
          />
        </div>
      )}

      {/* Floating AI Tutor Button */}
      <button 
        className="floating-ai-button" 
        onClick={openGeneralAi}
        title="Bấm để mở Trợ lý Gia sư AI"
      >
        <div className="ai-fab-icon-wrap">
          <Sparkles size={20} />
        </div>
        <span className="ai-fab-text">Hỏi AI Trợ Giảng</span>
      </button>

      {/* Image Lightbox Modal */}
      {isImageFullscreen && selectedUnit?.theoryImage && (
        <div className="lightbox-overlay" onClick={() => setIsImageFullscreen(false)}>
          <div className="lightbox-content" onClick={e => e.stopPropagation()}>
            <div className="lightbox-header">
              <span className="lightbox-title">
                📖 Biểu đồ & tranh minh họa Unit {selectedUnit.id}: {selectedUnit.title} ({COURSE_DATA[currentCourse].name})
              </span>
              <button className="lightbox-close-btn" onClick={() => setIsImageFullscreen(false)}>
                <X size={22} />
              </button>
            </div>
            <div className="lightbox-img-wrap">
              <img 
                src={selectedUnit.theoryImage} 
                alt="Full book diagram" 
                className="lightbox-scanned-img" 
              />
            </div>
          </div>
        </div>
      )}

      {/* AI Tutor Modal */}
      <AiTutorModal 
        isOpen={isAiModalOpen}
        onClose={() => setIsAiModalOpen(false)}
        context={aiContext}
        apiKey={apiKey}
        onSaveApiKey={handleSaveApiKey}
      />

      {/* Voice Settings Modal */}
      <VoiceSettingsModal
        isOpen={isVoiceModalOpen}
        onClose={() => setIsVoiceModalOpen(false)}
        onSettingsChanged={() => setVoiceRenderTick(t => t + 1)}
      />
    </div>
  );
}

export default App;
