import React, { useState, useRef, useEffect } from 'react';
import {
  Film,
  Clock,
  Volume2,
  Maximize2,
  X,
  Pin,
  AlertTriangle,
  ExternalLink,
  CheckCircle2,
  XCircle,
  ChevronDown,
  ChevronUp,
  Lightbulb,
} from 'lucide-react';
import rawVideoSeriesData from './video_series_data.json';
import { speechService } from './speechUtils';

export interface VideoTimestamp {
  time: string;
  seconds: number;
  label: string;
}

export interface MetaphorCard {
  icon: string;
  title: string;
  summary: string;
}

export interface VideoTrapItem {
  badge: string;
  wrong: string;
  right: string;
  note: string;
}

export interface VisualTheoryCard {
  imageUrl: string;
  tag: string;
  title: string;
  takeaway: string;
  formula: string;
  englishExample: string;
  vietnameseMeaning?: string;
  theoryIndex: number;
}

export interface UnitVideoSeriesData {
  course: 'b1' | 'b2' | 'c1c2';
  unitId: number;
  videoTitle: string;
  hookSummary: string;
  metaphorCards: MetaphorCard[];
  timestamps: VideoTimestamp[];
  thumbnailUrl: string;
  hasLocalMaster: boolean;
  youtubeId?: string;
  traps: VideoTrapItem[];
  visualCards: VisualTheoryCard[];
}

type VideoDataset = Record<'b1' | 'b2' | 'c1c2', Record<string, UnitVideoSeriesData>>;
const VIDEO_DATASET = rawVideoSeriesData as unknown as VideoDataset;

export function getVideoSeriesUnit(
  courseId: 'b1' | 'b2' | 'c1c2',
  unitId: number
): UnitVideoSeriesData | null {
  return VIDEO_DATASET[courseId]?.[String(unitId)] || null;
}

const YOUTUBE_CHANNEL_PLAYLIST = 'https://www.youtube.com/@thanh.study.channel/playlists';

function resolvePublicAsset(p: string): string {
  if (!p) return '';
  const baseUrl =
    typeof import.meta !== 'undefined' && import.meta.env?.BASE_URL
      ? import.meta.env.BASE_URL
      : '/';
  const cleanBase = baseUrl.endsWith('/') ? baseUrl : baseUrl + '/';
  return p.startsWith('/') ? cleanBase + p.slice(1) : cleanBase + p;
}

/* ============================================================================
   1. METAPHOR CHEAT-SHEET + COLLAPSIBLE VIDEO LECTURE HEADER
   ============================================================================ */
interface VideoMetaphorOverviewProps {
  courseId: 'b1' | 'b2' | 'c1c2';
  unitId: number;
  onPinFloatingVideo?: (payload: {
    courseId: 'b1' | 'b2' | 'c1c2';
    unitId: number;
    title: string;
    currentTime: number;
    thumbnailUrl: string;
    youtubeId?: string;
  }) => void;
}

export const VideoMetaphorOverview: React.FC<VideoMetaphorOverviewProps> = ({
  courseId,
  unitId,
  onPinFloatingVideo,
}) => {
  const data = getVideoSeriesUnit(courseId, unitId);

  const isLocalDevHost =
    typeof window !== 'undefined' &&
    (window.location.hostname === 'localhost' ||
      window.location.hostname === '127.0.0.1' ||
      window.location.hostname.startsWith('192.168.') ||
      window.location.hostname.startsWith('10.'));

  const [isVideoOpen, setIsVideoOpen] = useState(true);
  const [playbackRate, setPlaybackRate] = useState(1);
  const [currentTime, setCurrentTime] = useState(0);
  const [localStreamFailed, setLocalStreamFailed] = useState(!isLocalDevHost);
  const [youtubeStartSec, setYoutubeStartSec] = useState<number>(0);
  const [youtubeAutoplay, setYoutubeAutoplay] = useState<boolean>(false);
  const videoRef = useRef<HTMLVideoElement | null>(null);

  useEffect(() => {
    setIsVideoOpen(true);
    setCurrentTime(0);
    setLocalStreamFailed(!isLocalDevHost);
    setYoutubeStartSec(0);
    setYoutubeAutoplay(false);
  }, [courseId, unitId, isLocalDevHost]);

  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.playbackRate = playbackRate;
    }
  }, [playbackRate, isVideoOpen]);

  if (!data) return null;

  const streamUrl = `/api/video-stream?course=${courseId}&unit=${unitId}&type=master`;

  let activeChapterIdx = -1;
  if (data.timestamps.length > 0) {
    for (let i = 0; i < data.timestamps.length; i++) {
      if (currentTime >= data.timestamps[i].seconds) {
        activeChapterIdx = i;
      }
    }
  }

  const handleSeek = (seconds: number) => {
    if (!localStreamFailed && videoRef.current) {
      videoRef.current.currentTime = seconds;
      videoRef.current.play().catch(() => {});
    } else if (data.youtubeId) {
      setYoutubeStartSec(seconds);
      setYoutubeAutoplay(true);
      setCurrentTime(seconds);
    }
  };

  const handlePin = () => {
    const t = videoRef.current?.currentTime || 0;
    if (videoRef.current && !videoRef.current.paused) {
      videoRef.current.pause();
    }
    if (onPinFloatingVideo) {
      onPinFloatingVideo({
        courseId,
        unitId,
        title: data.videoTitle,
        currentTime: t,
        thumbnailUrl: resolvePublicAsset(data.thumbnailUrl),
        youtubeId: data.youtubeId,
      });
    }
  };

  return (
    <div className="visual-overview-box">
      {/* Top Row: Quick Metaphor Heading + Collapsible Video Controls */}
      <div className="visual-overview-header">
        <div className="visual-overview-title-wrap">
          <div className="visual-overview-icon">
            <Lightbulb size={18} />
          </div>
          <div>
            <h4>Hiểu Nhanh Bản Chất Bằng Ẩn Dụ Trực Quan</h4>
            <p>Nắm ý tưởng cốt lõi trong 10 giây trước khi đọc chi tiết công thức bên dưới</p>
          </div>
        </div>

        <div className="visual-overview-actions">
          <button
            type="button"
            className={`btn-toggle-video-drawer ${isVideoOpen ? 'open' : ''}`}
            onClick={() => setIsVideoOpen(!isVideoOpen)}
          >
            <Film size={15} />
            <span>{isVideoOpen ? 'Ẩn Video' : 'Xem Video Bài Giảng'}</span>
            {isVideoOpen ? <ChevronUp size={15} /> : <ChevronDown size={15} />}
          </button>

          {onPinFloatingVideo && !localStreamFailed && (
            <button
              type="button"
              className="btn-pin-video"
              onClick={handlePin}
              title="Ghim video ở góc màn hình để vừa xem vừa làm bài tập"
            >
              <Pin size={14} />
              <span>Ghim video</span>
            </button>
          )}
        </div>
      </div>

      {/* Collapsible Video Player Drawer (Hidden by default so reading is effortless!) */}
      {isVideoOpen && (
        <div className="video-drawer-panel">
          <div className="video-studio-stage">
            <div className="video-player-col">
              {!localStreamFailed ? (
                <div className="video-frame-wrapper">
                  <video
                    key={`${courseId}_${unitId}_master`}
                    ref={videoRef}
                    className="studio-html5-video"
                    src={streamUrl}
                    poster={resolvePublicAsset(data.thumbnailUrl)}
                    controls
                    playsInline
                    preload="metadata"
                    onTimeUpdate={(e) => setCurrentTime(e.currentTarget.currentTime)}
                    onError={() => setLocalStreamFailed(true)}
                  />
                </div>
              ) : data.youtubeId ? (
                <div className="video-frame-wrapper">
                  <iframe
                    key={`yt_${data.youtubeId}_${youtubeStartSec}`}
                    className="studio-youtube-iframe"
                    src={`https://www.youtube.com/embed/${data.youtubeId}?start=${youtubeStartSec}&autoplay=${youtubeAutoplay ? 1 : 0}&rel=0`}
                    title={data.videoTitle}
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                  />
                </div>
              ) : (
                <div className="video-cloud-fallback">
                  {data.thumbnailUrl && (
                    <img
                      src={resolvePublicAsset(data.thumbnailUrl)}
                      alt={data.videoTitle}
                      className="fallback-thumb-img"
                    />
                  )}
                  <div className="fallback-overlay">
                    <p>Xem video bài giảng đầy đủ trên kênh YouTube Thanh Study:</p>
                    <a
                      href={YOUTUBE_CHANNEL_PLAYLIST}
                      target="_blank"
                      rel="noreferrer"
                      className="btn-open-youtube"
                    >
                      <ExternalLink size={15} />
                      <span>Mở Playlist trên YouTube</span>
                    </a>
                  </div>
                </div>
              )}

              {!localStreamFailed && (
                <div className="video-speed-strip">
                  <span className="speed-strip-label">Tốc độ xem:</span>
                  {[0.85, 1, 1.25, 1.5].map((r) => (
                    <button
                      key={r}
                      type="button"
                      className={`video-speed-btn ${playbackRate === r ? 'active' : ''}`}
                      onClick={() => setPlaybackRate(r)}
                    >
                      {r}x
                    </button>
                  ))}
                </div>
              )}
            </div>

            {data.timestamps.length > 0 && (
              <div className="video-chapters-col">
                <div className="chapters-header">
                  <Clock size={15} />
                  <span>Mục Lục Video (Bấm để tua)</span>
                </div>
                <div className="chapters-list">
                  {data.timestamps.map((ts, idx) => (
                    <button
                      key={`${ts.time}_${idx}`}
                      type="button"
                      className={`chapter-item-btn ${activeChapterIdx === idx ? 'active' : ''}`}
                      onClick={() => handleSeek(ts.seconds)}
                    >
                      <span className="chapter-time-badge">{ts.time}</span>
                      <span className="chapter-label-text">{ts.label}</span>
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Crisp Visual Metaphor Cards (3-5 scannable cards — NO rambling prose!) */}
      {data.metaphorCards.length > 0 && (
        <div className="metaphor-cheat-grid">
          {data.metaphorCards.map((m, idx) => (
            <div key={idx} className="metaphor-cheat-card">
              <div className="metaphor-cheat-icon">{m.icon}</div>
              <div className="metaphor-cheat-content">
                <div className="metaphor-cheat-title">{m.title}</div>
                {m.summary && <div className="metaphor-cheat-desc">{m.summary}</div>}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Compact Exam Traps Comparison (❌ Sai vs ✅ Đúng) */}
      {data.traps.length > 0 && (
        <div className="traps-arena-wrap">
          <div className="traps-arena-title">
            <AlertTriangle size={15} />
            <span>Bẫy Phòng Thi Hay Mất Điểm (Cần Tránh)</span>
          </div>
          <div className="traps-arena-grid">
            {data.traps.map((trap, idx) => (
              <div key={idx} className="trap-compare-card">
                <div className="trap-badge-pill">{trap.badge}</div>
                <div className="trap-row trap-wrong">
                  <XCircle size={15} className="trap-icon-err" />
                  <span>{trap.wrong}</span>
                </div>
                <div className="trap-row trap-right">
                  <CheckCircle2 size={15} className="trap-icon-ok" />
                  <span>{trap.right}</span>
                </div>
                {trap.note && <div className="trap-note-text">{trap.note}</div>}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

/* ============================================================================
   2. INLINE 2D ILLUSTRATIONS STRIP (Embedded directly INSIDE each Theory Card!)
   ============================================================================ */
interface InlineTheoryVisualsProps {
  courseId: 'b1' | 'b2' | 'c1c2';
  unitId: number;
  theoryIndex: number;
}

export const InlineTheoryVisuals: React.FC<InlineTheoryVisualsProps> = ({
  courseId,
  unitId,
  theoryIndex,
}) => {
  const data = getVideoSeriesUnit(courseId, unitId);
  const [zoomCard, setZoomCard] = useState<VisualTheoryCard | null>(null);
  const [speakingIdx, setSpeakingIdx] = useState<number | null>(null);

  if (!data || !data.visualCards.length) return null;

  const matched = data.visualCards.filter((c) => c.theoryIndex === theoryIndex);
  if (matched.length === 0) return null;

  const handleSpeak = (text: string, idx: number) => {
    if (speakingIdx === idx) {
      speechService.stop();
      setSpeakingIdx(null);
      return;
    }
    setSpeakingIdx(idx);
    speechService.speak(
      text,
      () => setSpeakingIdx(idx),
      () => setSpeakingIdx(null),
      () => setSpeakingIdx(null)
    );
  };

  return (
    <>
      <div className={`inline-visual-strip count-${Math.min(matched.length, 3)}`}>
        {matched.map((card, idx) => (
          <div key={`${card.imageUrl}_${idx}`} className="inline-visual-card">
            <div
              className="inline-visual-img-wrap"
              onClick={() => setZoomCard(card)}
              title="Bấm để phóng to tranh minh họa"
            >
              <img
                src={resolvePublicAsset(card.imageUrl)}
                alt={card.title}
                loading="lazy"
                className="inline-visual-img"
              />
              <span className="inline-visual-zoom-btn">
                <Maximize2 size={12} />
              </span>
            </div>

            <div className="inline-visual-caption-box">
              <div className="inline-visual-title">{card.title}</div>
              {card.takeaway && (
                <div className="inline-visual-takeaway">{card.takeaway}</div>
              )}
              {card.englishExample && (
                <div className="inline-visual-example-box">
                  <div className="inline-visual-example-top">
                    <span className="inline-en-sentence">“{card.englishExample}”</span>
                    <button
                      type="button"
                      className={`btn-inline-speak ${speakingIdx === idx ? 'playing' : ''}`}
                      onClick={() => handleSpeak(card.englishExample, idx)}
                      title="Nghe phát âm chuẩn (Studio AI)"
                    >
                      <Volume2 size={13} />
                    </button>
                  </div>
                  {card.vietnameseMeaning && (
                    <div className="inline-vi-meaning">→ {card.vietnameseMeaning}</div>
                  )}
                </div>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Lightbox zoom for clicked illustration */}
      {zoomCard && (
        <div className="lightbox-overlay" onClick={() => setZoomCard(null)}>
          <div
            className="storyboard-lightbox-modal"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="lightbox-header">
              <span className="lightbox-title">🎨 {zoomCard.title}</span>
              <button
                type="button"
                className="lightbox-close-btn"
                onClick={() => setZoomCard(null)}
              >
                <X size={20} />
              </button>
            </div>
            <div className="storyboard-lightbox-body">
              <div className="storyboard-lightbox-stage">
                <img
                  src={resolvePublicAsset(zoomCard.imageUrl)}
                  alt={zoomCard.title}
                  className="storyboard-lightbox-img"
                />
                {(zoomCard.takeaway || zoomCard.englishExample) && (
                  <div className="storyboard-lightbox-meta">
                    {zoomCard.takeaway && (
                      <p className="sb-meta-caption">{zoomCard.takeaway}</p>
                    )}
                    {zoomCard.englishExample && (
                      <div className="sb-meta-example">
                        <div className="sb-meta-example-texts">
                          <span>“{zoomCard.englishExample}”</span>
                          {zoomCard.vietnameseMeaning && (
                            <small className="sb-meta-vi-meaning">→ {zoomCard.vietnameseMeaning}</small>
                          )}
                        </div>
                        <button
                          type="button"
                          className="btn-storyboard-speak"
                          onClick={() => handleSpeak(zoomCard.englishExample, 999)}
                        >
                          <Volume2 size={14} />
                          <span>Nghe phát âm</span>
                        </button>
                      </div>
                    )}
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
