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
  ChevronLeft,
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
  Film,
  Sun,
  Moon,
  Flame,
  Lightbulb
} from 'lucide-react';
import './App.css';
import './theme-redesign.css';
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
  const [selectedUnit, setSelectedUnit] = useState<Unit | null>(() => {
    try {
      const savedCourse = (localStorage.getItem('dest_active_course') === 'c1c2' || localStorage.getItem('dest_active_course') === 'b2')
        ? localStorage.getItem('dest_active_course') as CourseId
        : 'b1';
      const courseUnits = COURSE_DATA[savedCourse].data;
      const savedUnitId = parseInt(localStorage.getItem(`dest_${savedCourse}_last_unit_id`) || '', 10);
      if (!isNaN(savedUnitId)) {
        const found = courseUnits.find(u => u.id === savedUnitId);
        if (found) return found;
      }
      return courseUnits[0] || null;
    } catch {
      return units[0] || null;
    }
  });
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
  const [selectedExerciseFilter, setSelectedExerciseFilter] = useState<number | null>(0);
  const [isQuickTheoryOpen, setIsQuickTheoryOpen] = useState(false);
  const [isDarkMode, setIsDarkMode] = useState<boolean>(() => {
    try {
      return localStorage.getItem('dest_theme_mode') === 'dark';
    } catch {
      return false;
    }
  });
  const [studyStreak] = useState<number>(() => {
    try {
      const today = new Date();
      const toKey = (d: Date) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
      const todayKey = toKey(today);
      const yesterday = new Date(today);
      yesterday.setDate(yesterday.getDate() - 1);
      const yestKey = toKey(yesterday);

      const raw = localStorage.getItem('dest_study_streak');
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed.lastDate === todayKey) return Math.max(1, parsed.count || 1);
        if (parsed.lastDate === yestKey) {
          const next = (parsed.count || 1) + 1;
          localStorage.setItem('dest_study_streak', JSON.stringify({ count: next, lastDate: todayKey }));
          return next;
        }
      }
      localStorage.setItem('dest_study_streak', JSON.stringify({ count: 1, lastDate: todayKey }));
      return 1;
    } catch {
      return 1;
    }
  });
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

  // Sync dark mode attribute to <html>
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', isDarkMode ? 'dark' : 'light');
    try {
      localStorage.setItem('dest_theme_mode', isDarkMode ? 'dark' : 'light');
    } catch {}
  }, [isDarkMode]);

  useEffect(() => {
    if (units.length > 0 && (!selectedUnit || !units.find(u => u.id === selectedUnit.id))) {
      setSelectedUnit(units[0]);
    }
  }, [units, selectedUnit]);

  // Persist last studied unit per course
  useEffect(() => {
    if (selectedUnit) {
      try {
        localStorage.setItem(`dest_${currentCourse}_last_unit_id`, String(selectedUnit.id));
      } catch {}
    }
  }, [selectedUnit, currentCourse]);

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
    let targetUnit = newUnits[0] || null;
    try {
      const savedUnitId = parseInt(localStorage.getItem(`dest_${courseId}_last_unit_id`) || '', 10);
      if (!isNaN(savedUnitId)) {
        const found = newUnits.find(u => u.id === savedUnitId);
        if (found) targetUnit = found;
      }
    } catch {}
    setSelectedUnit(targetUnit);
    setAnswers({});
    setResults({});
    setSubmittedExercises({});
    setExerciseScores({});
    setShowTheoryImage(false);
    setSelectedExerciseFilter(0);
    setIsQuickTheoryOpen(false);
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
    setSelectedExerciseFilter(0);
    setIsQuickTheoryOpen(false);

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

  const resetExercise = (exercise: Exercise) => {
    const nextAnswers = { ...answers };
    const nextResults = { ...results };
    exercise.questions.forEach(q => {
      const key = `${exercise.id}_${q.id}`;
      delete nextAnswers[key];
      delete nextResults[key];
    });
    setAnswers(nextAnswers);
    setResults(nextResults);
    setSubmittedExercises(prev => ({ ...prev, [exercise.id]: false }));
  };

  const retryWrongOnly = (exercise: Exercise) => {
    const nextAnswers = { ...answers };
    const nextResults = { ...results };
    let firstWrongIdx = -1;

    exercise.questions.forEach((q, qIdx) => {
      const key = `${exercise.id}_${q.id}`;
      if (results[key] !== true) {
        delete nextAnswers[key];
        delete nextResults[key];
        if (firstWrongIdx === -1) firstWrongIdx = qIdx;
      }
    });

    setAnswers(nextAnswers);
    setResults(nextResults);
    setSubmittedExercises(prev => ({ ...prev, [exercise.id]: false }));

    if (firstWrongIdx >= 0) {
      setTimeout(() => {
        const el = document.getElementById(`ex-input-${exercise.id}-${firstWrongIdx}`) as HTMLInputElement | null;
        if (el) {
          el.focus();
          el.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }
      }, 60);
    }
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

  const currentUnitIndex = useMemo(() => {
    if (!selectedUnit) return -1;
    return units.findIndex(u => u.id === selectedUnit.id);
  }, [units, selectedUnit]);

  const prevUnit = currentUnitIndex > 0 ? units[currentUnitIndex - 1] : null;
  const nextUnit = currentUnitIndex >= 0 && currentUnitIndex < units.length - 1 ? units[currentUnitIndex + 1] : null;
  const progressPercent = units.length > 0 ? Math.round((completedCount / units.length) * 100) : 0;

  return (
    <div className="app-container">
      {/* Top Navbar — Ultra-Clean, Single-Line, Zero Duplicate Controls */}
      <header className="navbar navbar-clean">
        <div className="navbar-left">
          <button 
            className="sidebar-toggle-btn" 
            onClick={() => setIsSidebarOpen(!isSidebarOpen)}
            title={isSidebarOpen ? "Thu gọn danh mục để tập trung đọc" : "Mở danh mục bài học"}
          >
            <Menu size={20} />
          </button>

          <div className="brand" onClick={() => scrollToTop()} style={{ cursor: 'pointer' }}>
            <div className="brand-logo-badge">
              <BookMarked size={19} color="#ffffff" />
            </div>
            <div className="brand-text">
              <div className="brand-title">
                {COURSE_DATA[currentCourse].name} <span className="brand-badge">{COURSE_DATA[currentCourse].code}</span>
              </div>
            </div>
          </div>
        </div>

        <div className="navbar-right">
          {/* Dark Mode Toggle */}
          <button
            type="button"
            className="stat-pill theme-toggle-btn"
            onClick={() => setIsDarkMode(prev => !prev)}
            title={isDarkMode ? 'Chuyển sang chế độ sáng' : 'Bật chế độ ban đêm (Dark Mode) cho dịu mắt'}
          >
            {isDarkMode ? <Sun size={16} /> : <Moon size={16} />}
          </button>

          {/* Voice Settings Pill */}
          <button 
            type="button"
            className="stat-pill voice-pill" 
            onClick={() => setIsVoiceModalOpen(true)}
            title="Đổi giọng đọc Studio Anh - Anh / Anh - Mỹ và tốc độ phát âm"
          >
            <Volume2 size={15} className="voice-icon" />
            <span>{getVoiceLabel()}</span>
          </button>

          {/* Compact Combined Streak + Progress + XP Pill */}
          <div className="stat-pill unified-progress-pill" title={`Chuỗi ${studyStreak} ngày học liên tiếp • Hoàn thành ${completedCount}/${units.length} bài • ${totalXp.toLocaleString()} XP`}>
            <Flame size={15} className="streak-icon" />
            <span>{studyStreak}</span>
            <span className="pill-divider">•</span>
            <Trophy size={15} className="trophy-icon" />
            <span>{completedCount}/{units.length}</span>
            <span className="pill-divider">•</span>
            <Star size={14} className="star-icon" />
            <span>{totalXp.toLocaleString()} XP</span>
          </div>
        </div>
      </header>

      {/* Main App Body */}
      <div className="workspace">
        {/* Mobile Backdrop Overlay */}
        <div 
          className={`sidebar-backdrop ${isSidebarOpen ? 'active' : ''}`}
          onClick={() => setIsSidebarOpen(false)}
        />

        {/* Sidebar — Single Source of Truth for Course & Unit Navigation */}
        <aside className={`sidebar ${isSidebarOpen ? 'open' : 'closed'}`}>
          <div className="sidebar-course-selector">
            <div className="sidebar-course-top-row">
              <div className="sidebar-course-meta-row">
                <span className="sidebar-course-heading">CHỌN KHÓA HỌC</span>
                <span className="sidebar-course-count">{completedCount}/{COURSE_DATA[currentCourse].data.length} bài ({progressPercent}%)</span>
              </div>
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
                title="Destination B1 (42 bài)"
              >
                <span>B1</span>
                <small>42</small>
              </button>
              <button 
                type="button"
                className={`sidebar-course-btn ${currentCourse === 'b2' ? 'active' : ''}`}
                onClick={() => handleSwitchCourse('b2')}
                title="Destination B2 (28 bài)"
              >
                <span>B2</span>
                <small>28</small>
              </button>
              <button 
                type="button"
                className={`sidebar-course-btn ${currentCourse === 'c1c2' ? 'active' : ''}`}
                onClick={() => handleSwitchCourse('c1c2')}
                title="Destination C1 & C2 (26 bài)"
              >
                <span>C1-C2</span>
                <small>26</small>
              </button>
            </div>
            {/* Visual Course Progress Bar */}
            <div className="sidebar-progress-track" title={`Tiến độ khóa học: ${progressPercent}%`}>
              <div className="sidebar-progress-fill" style={{ width: `${progressPercent}%` }} />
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
              {/* Compact Focus-First Unit Header (Zero Filler Text, Maximum Reading Space) */}
              <div className="unit-focus-header">
                <div className="unit-focus-top-row">
                  <div className="unit-banner-tags">
                    <span className={`focus-type-pill type-${selectedUnit.type}`}>
                      {selectedUnit.type === 'grammar' ? 'Ngữ pháp' : 'Từ vựng'}
                    </span>
                    <span className="focus-unit-counter">
                      Unit {selectedUnit.id} / {units.length}
                    </span>
                    {completedUnits[selectedUnit.id] && (
                      <span className="focus-done-pill">
                        <CheckCircle2 size={13} /> Đã hoàn thành
                      </span>
                    )}
                  </div>

                  {/* Quick Prev / Next Unit Navigation for Smooth Study Flow */}
                  <div className="unit-quick-nav">
                    <button
                      type="button"
                      className="btn-unit-step"
                      disabled={!prevUnit}
                      onClick={() => prevUnit && handleSelectUnit(prevUnit)}
                      title={prevUnit ? `Unit ${prevUnit.id}: ${prevUnit.title}` : 'Đang ở bài đầu tiên'}
                    >
                      <ChevronLeft size={15} />
                      <span>Bài trước</span>
                    </button>
                    <button
                      type="button"
                      className="btn-unit-step"
                      disabled={!nextUnit}
                      onClick={() => nextUnit && handleSelectUnit(nextUnit)}
                      title={nextUnit ? `Unit ${nextUnit.id}: ${nextUnit.title}` : 'Đang ở bài cuối cùng'}
                    >
                      <span>Bài sau</span>
                      <ChevronRight size={15} />
                    </button>
                  </div>
                </div>

                <h1 className="unit-focus-title">{selectedUnit.title}</h1>

                {/* Clean View Tabs + Optional Book Page Button on the same compact row */}
                <div className="unit-focus-controls">
                  <div className="focus-tab-group">
                    <button 
                      className={`focus-tab-btn ${activeTab === 'theory' ? 'active' : ''}`}
                      onClick={() => handleTabChange('theory')}
                    >
                      <BookOpen size={15} /> Lý thuyết ({selectedUnit.theories?.length || 0})
                    </button>
                    <button 
                      className={`focus-tab-btn ${activeTab === 'exercises' ? 'active' : ''}`}
                      onClick={() => handleTabChange('exercises')}
                    >
                      <GraduationCap size={15} /> Bài tập ({selectedUnit.exercises?.length || 0})
                    </button>
                  </div>

                  {activeTab === 'theory' && selectedUnit.theoryImage && (
                    <button
                      type="button"
                      className={`btn-book-scan-subtle ${showTheoryImage ? 'active' : ''}`}
                      onClick={() => setShowTheoryImage(!showTheoryImage)}
                      title="Xem ảnh chụp trang lý thuyết gốc từ sách Destination"
                    >
                      <ImageIcon size={14} />
                      <span>{showTheoryImage ? 'Ẩn trang sách gốc' : 'Xem trang sách gốc'}</span>
                    </button>
                  )}
                </div>
              </div>

              {/* Theory Section — Straight into Study Content, No Redundant Sub-Headers */}
              {activeTab === 'theory' && (
                <section id="theory-section" className="section-card theory-section theory-focus-section">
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

              {/* Exercises Section — Focus Mode (1 Exercise at a time) + Quick Theory Peek */}
              {activeTab === 'exercises' && (
                <section id="exercises-section" className="section-card exercises-section exercises-focus-section">
                  {/* Exercise Stepper + Quick Theory Peek Bar */}
                  <div className="exercise-stepper-bar exercise-stepper-focus">
                    <div className="stepper-left-group">
                      {selectedUnit.exercises && selectedUnit.exercises.length > 1 && (
                        <div className="stepper-chips">
                          {selectedUnit.exercises.map((ex, idx) => {
                            const isDone = submittedExercises[ex.id];
                            const score = exerciseScores[ex.id];
                            return (
                              <button
                                key={ex.id}
                                className={`stepper-chip ${selectedExerciseFilter === idx ? 'active' : ''} ${isDone ? 'done' : ''}`}
                                onClick={() => {
                                  setSelectedExerciseFilter(idx);
                                  scrollToTop();
                                }}
                              >
                                <span>Bài {idx + 1}</span>
                                {isDone && <Check size={12} strokeWidth={3} className="chip-check" />}
                                {isDone && <span className="chip-score">{score}/{ex.questions.length}</span>}
                              </button>
                            );
                          })}
                          <button
                            className={`stepper-chip stepper-chip-all ${selectedExerciseFilter === null ? 'active' : ''}`}
                            onClick={() => setSelectedExerciseFilter(null)}
                          >
                            Tất cả ({selectedUnit.exercises.length})
                          </button>
                        </div>
                      )}
                    </div>

                    <button
                      type="button"
                      className="btn-quick-theory-peek"
                      onClick={() => setIsQuickTheoryOpen(true)}
                      title="Mở bảng tra nhanh công thức & ẩn dụ mà không rời khỏi bài tập"
                    >
                      <Lightbulb size={15} />
                      <span>Tra nhanh công thức</span>
                    </button>
                  </div>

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
                                        const isLockedCorrect = results[key] === true;
                                        return (
                                          <button
                                            key={optIdx}
                                            type="button"
                                            className={`option-btn ${isSelected ? 'selected' : ''}`}
                                            onClick={() => !isSubmitted && !isLockedCorrect && handleSelectOption(ex.id, q.id, opt)}
                                            disabled={isSubmitted || isLockedCorrect}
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
                                        id={`ex-input-${ex.id}-${qIndex}`}
                                        type="text"
                                        className={`answer-input ${hasResult ? (isCorrect ? 'input-correct' : 'input-incorrect') : ''}`}
                                        placeholder="Gõ đáp án rồi bấm Enter sang câu kế..."
                                        value={userChoice}
                                        onChange={e => handleSelectOption(ex.id, q.id, e.target.value)}
                                        disabled={isSubmitted || results[key] === true}
                                        onKeyDown={e => {
                                          if (e.key === 'Enter' && !isSubmitted) {
                                            e.preventDefault();
                                            // Focus next editable input in this exercise; only submit on the last question
                                            let nextFound = false;
                                            for (let n = qIndex + 1; n < ex.questions.length; n++) {
                                              const nextEl = document.getElementById(`ex-input-${ex.id}-${n}`) as HTMLInputElement | null;
                                              if (nextEl && !nextEl.disabled) {
                                                nextEl.focus();
                                                nextEl.scrollIntoView({ behavior: 'smooth', block: 'center' });
                                                nextFound = true;
                                                break;
                                              }
                                            }
                                            if (!nextFound) {
                                              checkExercise(ex);
                                            }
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
                                  {currentScore < totalQuestions && (
                                    <button
                                      type="button"
                                      className="btn-retry-wrong"
                                      onClick={() => retryWrongOnly(ex)}
                                      title="Giữ nguyên các câu đã đúng, chỉ xóa để làm lại các câu sai"
                                    >
                                      <RotateCcw size={15} /> Làm lại {totalQuestions - currentScore} câu sai
                                    </button>
                                  )}
                                  <button 
                                    className="btn-retry" 
                                    onClick={() => resetExercise(ex)}
                                  >
                                    <RotateCcw size={15} /> Làm lại cả bài
                                  </button>
                                  {selectedExerciseFilter !== null && realIndex < selectedUnit.exercises.length - 1 ? (
                                    <button
                                      type="button"
                                      className="btn-next-unit"
                                      onClick={() => {
                                        setSelectedExerciseFilter(realIndex + 1);
                                        scrollToTop();
                                      }}
                                    >
                                      <span>Sang Bài {realIndex + 2}</span>
                                      <ArrowRight size={16} />
                                    </button>
                                  ) : (
                                    <button 
                                      className="btn-next-unit" 
                                      onClick={goToNextUnit}
                                    >
                                      <span>Unit tiếp theo</span>
                                      <ArrowRight size={16} />
                                    </button>
                                  )}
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

      {/* Quick Theory Reference Slide-Over Drawer (Inside Exercises Tab) */}
      {isQuickTheoryOpen && selectedUnit && (() => {
        const videoUnit = getVideoSeriesUnit(currentCourse, selectedUnit.id);
        return (
          <div className="quick-theory-backdrop" onClick={() => setIsQuickTheoryOpen(false)}>
            <aside className="quick-theory-drawer" onClick={e => e.stopPropagation()}>
              <div className="quick-theory-drawer-header">
                <div className="qt-header-title">
                  <Lightbulb size={18} />
                  <div>
                    <h3>Tra Nhanh Công Thức • Unit {selectedUnit.id}</h3>
                    <span>{selectedUnit.title}</span>
                  </div>
                </div>
                <button
                  type="button"
                  className="qt-close-btn"
                  onClick={() => setIsQuickTheoryOpen(false)}
                  title="Đóng bảng tra nhanh"
                >
                  <X size={18} />
                </button>
              </div>

              <div className="quick-theory-drawer-body">
                {videoUnit && videoUnit.metaphorCards.length > 0 && (
                  <div className="qt-section">
                    <div className="qt-section-label">💡 Ẩn dụ cốt lõi</div>
                    <div className="qt-metaphors-list">
                      {videoUnit.metaphorCards.map((m, i) => (
                        <div key={i} className="qt-metaphor-item">
                          <span className="qt-m-icon">{m.icon}</span>
                          <div>
                            <strong>{m.title}</strong>
                            {m.summary && <p>{m.summary}</p>}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {videoUnit && videoUnit.traps.length > 0 && (
                  <div className="qt-section">
                    <div className="qt-section-label">⚠️ Bẫy hay nhầm</div>
                    <div className="qt-traps-list">
                      {videoUnit.traps.map((t, i) => (
                        <div key={i} className="qt-trap-item">
                          <div className="qt-trap-wrong">❌ {t.wrong}</div>
                          <div className="qt-trap-right">✅ {t.right}</div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                <div className="qt-section">
                  <div className="qt-section-label">📖 Bảng quy tắc & công thức</div>
                  <div className="qt-theories-list">
                    {selectedUnit.theories?.map(th => (
                      <details key={th.id} className="qt-theory-accordion" open>
                        <summary>{th.heading}</summary>
                        <div className="qt-theory-md markdown-body">
                          <ReactMarkdown>{th.content}</ReactMarkdown>
                        </div>
                      </details>
                    ))}
                  </div>
                </div>
              </div>
            </aside>
          </div>
        );
      })()}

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
