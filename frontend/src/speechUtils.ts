// ==========================================================================
// Advanced Audio Pronunciation Service with Studio Neural AI & Native Fallback
// ==========================================================================

export type VoicePreset = 'uk-female' | 'uk-male' | 'us-female' | 'us-male' | 'custom';
export type VoiceEngine = VoicePreset | 'google-uk' | 'google-us' | 'browser';

export interface StudioVoiceMeta {
  id: string;
  neuralVoice: string;
  label: string;
  badge: string;
  description: string;
  flag: string;
}

export const STUDIO_VOICE_CONFIGS: Record<Exclude<VoicePreset, 'custom'>, StudioVoiceMeta> = {
  'uk-female': {
    id: 'uk-female',
    neuralVoice: 'en-GB-SoniaNeural',
    label: 'Nữ Anh - Anh (Sonia Neural)',
    badge: 'Chuẩn Hoàng Gia',
    description: 'Giọng đọc AI phòng thu Microsoft Neural, thanh thoát, tự nhiên 100%, chuẩn Cambridge.',
    flag: '🇬🇧 👩'
  },
  'uk-male': {
    id: 'uk-male',
    neuralVoice: 'en-GB-RyanNeural',
    label: 'Nam Anh - Anh (Ryan Neural)',
    badge: 'Chuẩn BBC / Oxford',
    description: 'Giọng nam trầm ấm, điềm đạm, ngữ điệu tài liệu học thuật Oxford Destination.',
    flag: '🇬🇧 👨'
  },
  'us-female': {
    id: 'us-female',
    neuralVoice: 'en-US-JennyNeural',
    label: 'Nữ Anh - Mỹ (Jenny Neural)',
    badge: 'Tự nhiên & Biểu cảm',
    description: 'Giọng nữ Mỹ truyền cảm, nối âm (flapped T) mượt mà như người bản xứ trò chuyện.',
    flag: '🇺🇸 👩'
  },
  'us-male': {
    id: 'us-male',
    neuralVoice: 'en-US-GuyNeural',
    label: 'Nam Anh - Mỹ (Guy Neural)',
    badge: 'Truyền hình Hoa Kỳ',
    description: 'Giọng nam Mỹ tiêu chuẩn phát thanh viên, rõ ràng, dứt khoát, âm vực sống động.',
    flag: '🇺🇸 👨'
  }
};

class SpeechService {
  private currentUtterance: SpeechSynthesisUtterance | null = null;
  private currentAudio: HTMLAudioElement | null = null;
  private speakSeq: number = 0;
  private pendingTimer: ReturnType<typeof setTimeout> | null = null;
  private activeOnCancel: (() => void) | null = null;
  private preset: VoicePreset = 'uk-female';
  private selectedVoiceURI: string = '';
  private rate: number = 0.95;
  private isBrowserAvailable: boolean = false;
  private cachedBrowserVoices: SpeechSynthesisVoice[] = [];
  private voiceListeners: Array<() => void> = [];
  private audioManifest: Record<string, Record<string, string>> = {};

  constructor() {
    this.isBrowserAvailable = typeof window !== 'undefined' && 'speechSynthesis' in window;

    // Load static audio manifest for 0ms offline/cloud static playback
    if (typeof window !== 'undefined') {
      const baseUrl = typeof import.meta !== 'undefined' && import.meta.env?.BASE_URL ? import.meta.env.BASE_URL : '/';
      const cleanBase = baseUrl.endsWith('/') ? baseUrl : baseUrl + '/';

      fetch(`${cleanBase}audio_manifest.json`)
        .then(res => res.json())
        .then(data => {
          this.audioManifest = data || {};
        })
        .catch(() => {
          this.audioManifest = {};
        });
    }

    // Load saved settings
    if (typeof localStorage !== 'undefined') {
      const savedPreset = localStorage.getItem('dest_voice_preset') || localStorage.getItem('dest_b1_voice_engine');
      if (savedPreset) {
        if (savedPreset === 'google-uk') this.preset = 'uk-female';
        else if (savedPreset === 'google-us') this.preset = 'us-female';
        else if (savedPreset === 'browser') this.preset = 'uk-male';
        else if (['uk-female', 'uk-male', 'us-female', 'us-male', 'custom'].includes(savedPreset)) {
          this.preset = savedPreset as VoicePreset;
        }
      }

      const savedURI = localStorage.getItem('dest_voice_uri');
      if (savedURI) {
        this.selectedVoiceURI = savedURI;
      }

      const savedRate = parseFloat(localStorage.getItem('dest_voice_rate') || localStorage.getItem('dest_b1_voice_rate') || '0.95');
      if (!isNaN(savedRate) && savedRate >= 0.7 && savedRate <= 1.3) {
        this.rate = savedRate;
      }
    }

    if (this.isBrowserAvailable) {
      this.initBrowserVoices();
      if (window.speechSynthesis.onvoiceschanged !== undefined) {
        window.speechSynthesis.onvoiceschanged = () => {
          this.initBrowserVoices();
          this.voiceListeners.forEach(fn => fn());
        };
      }
    }
  }

  private initBrowserVoices() {
    if (!this.isBrowserAvailable) return;
    try {
      const voices = window.speechSynthesis.getVoices();
      if (voices && voices.length > 0) {
        this.cachedBrowserVoices = voices;
      }
    } catch {
      this.cachedBrowserVoices = [];
    }
  }

  public onVoicesLoaded(callback: () => void): () => void {
    this.voiceListeners.push(callback);
    return () => {
      this.voiceListeners = this.voiceListeners.filter(cb => cb !== callback);
    };
  }

  public getAvailableVoices(): SpeechSynthesisVoice[] {
    if (!this.isBrowserAvailable) return [];
    if (this.cachedBrowserVoices.length > 0) return this.cachedBrowserVoices;
    try {
      const voices = window.speechSynthesis.getVoices();
      if (voices.length > 0) {
        this.cachedBrowserVoices = voices;
      }
      return voices;
    } catch {
      return [];
    }
  }

  public getEnglishVoices(): SpeechSynthesisVoice[] {
    const all = this.getAvailableVoices();
    return all.filter(v => v.lang.toLowerCase().startsWith('en'));
  }

  public setPreset(preset: VoicePreset) {
    this.preset = preset;
    if (typeof localStorage !== 'undefined') {
      localStorage.setItem('dest_voice_preset', preset);
      localStorage.setItem('dest_b1_voice_engine', preset);
    }
  }

  public getPreset(): VoicePreset {
    return this.preset;
  }

  // Legacy compatibility
  public setEngine(engine: string) {
    if (engine === 'google-uk') this.setPreset('uk-female');
    else if (engine === 'google-us') this.setPreset('us-female');
    else if (['uk-female', 'uk-male', 'us-female', 'us-male', 'custom'].includes(engine)) {
      this.setPreset(engine as VoicePreset);
    } else {
      this.setPreset('uk-male');
    }
  }

  public getEngine(): string {
    return this.preset;
  }

  public setVoiceURI(uri: string) {
    this.selectedVoiceURI = uri;
    if (typeof localStorage !== 'undefined') {
      localStorage.setItem('dest_voice_uri', uri);
    }
  }

  public getVoiceURI(): string {
    return this.selectedVoiceURI;
  }

  public setRate(rate: number) {
    this.rate = rate;
    if (typeof localStorage !== 'undefined') {
      localStorage.setItem('dest_voice_rate', rate.toString());
      localStorage.setItem('dest_b1_voice_rate', rate.toString());
    }
  }

  public getRate(): number {
    return this.rate;
  }

  public getVoiceLabel(): string {
    if (this.preset === 'uk-female') return '🇬🇧 Nữ Anh - Anh (Sonia Neural)';
    if (this.preset === 'uk-male') return '🇬🇧 Nam Anh - Anh (Ryan Neural)';
    if (this.preset === 'us-female') return '🇺🇸 Nữ Anh - Mỹ (Jenny Neural)';
    if (this.preset === 'us-male') return '🇺🇸 Nam Anh - Mỹ (Guy Neural)';
    
    const current = this.getCurrentVoice();
    if (current) {
      const shortName = current.name.replace(/Microsoft |Google |Apple /g, '').split(' - ')[0];
      return `🎙️ ${shortName.slice(0, 16)}`;
    }
    return '🎙️ Giọng Thiết Bị';
  }

  // Resolve current browser fallback voice
  public getCurrentVoice(): SpeechSynthesisVoice | null {
    const voices = this.getAvailableVoices();
    if (voices.length === 0) return null;

    if (this.preset === 'custom' && this.selectedVoiceURI) {
      const matched = voices.find(v => v.voiceURI === this.selectedVoiceURI || v.name === this.selectedVoiceURI);
      if (matched) return matched;
    }

    return this.findBestVoiceForPreset(this.preset, voices) || voices[0];
  }

  private findBestVoiceForPreset(preset: VoicePreset, voices: SpeechSynthesisVoice[]): SpeechSynthesisVoice | undefined {
    if (!voices || voices.length === 0) return undefined;
    const enVoices = voices.filter(v => v.lang.toLowerCase().startsWith('en'));
    const pool = enVoices.length > 0 ? enVoices : voices;

    const isUk = (v: SpeechSynthesisVoice) => {
      const l = v.lang.toLowerCase().replace('_', '-');
      const n = v.name.toLowerCase();
      return l.includes('en-gb') || l.includes('en-uk') || n.includes('united kingdom') || n.includes('uk') || n.includes('british');
    };

    const isUs = (v: SpeechSynthesisVoice) => {
      const l = v.lang.toLowerCase().replace('_', '-');
      const n = v.name.toLowerCase();
      return l.includes('en-us') || n.includes('united states') || n.includes('us english') || (!isUk(v) && !l.includes('en-au') && !l.includes('en-ca') && !l.includes('en-in'));
    };

    const isFemale = (v: SpeechSynthesisVoice) => {
      const n = v.name.toLowerCase();
      return n.includes('female') || n.includes('sonia') || n.includes('libby') || n.includes('susan') ||
             n.includes('hazel') || n.includes('jenny') || n.includes('aria') || n.includes('zira') ||
             n.includes('samantha') || n.includes('victoria') || n.includes('karen') || n.includes('serena');
    };

    const isMale = (v: SpeechSynthesisVoice) => {
      const n = v.name.toLowerCase();
      return n.includes('male') || n.includes('ryan') || n.includes('george') || n.includes('guy') ||
             n.includes('david') || n.includes('mark') || n.includes('daniel') || n.includes('oliver') ||
             n.includes('alex') || n.includes('fred') || n.includes('tom');
    };

    const isGoogle = (v: SpeechSynthesisVoice) => v.name.toLowerCase().includes('google');

    if (preset === 'uk-female') {
      return (
        pool.find(v => isUk(v) && isFemale(v) && isGoogle(v)) ||
        pool.find(v => isUk(v) && isFemale(v)) ||
        pool.find(v => isUk(v)) ||
        pool[0]
      );
    }
    if (preset === 'uk-male') {
      return (
        pool.find(v => isUk(v) && isMale(v) && isGoogle(v)) ||
        pool.find(v => isUk(v) && isMale(v)) ||
        pool.find(v => isUk(v)) ||
        pool[0]
      );
    }
    if (preset === 'us-female') {
      return (
        pool.find(v => isUs(v) && isGoogle(v) && !isMale(v)) ||
        pool.find(v => isUs(v) && isFemale(v)) ||
        pool.find(v => isUs(v)) ||
        pool[0]
      );
    }
    if (preset === 'us-male') {
      return (
        pool.find(v => isUs(v) && isMale(v) && isGoogle(v)) ||
        pool.find(v => isUs(v) && isMale(v)) ||
        pool.find(v => isUs(v)) ||
        pool[0]
      );
    }

    return pool[0];
  }

  // Clean raw markdown and fill-in blanks for natural human-like speech
  public cleanTextForSpeech(text: string): string {
    return text
      .replace(/\*{1,3}/g, '')
      .replace(/_+/g, ' ... ') // Natural pause instead of mechanical word
      .replace(/\[\s*(.*?)\s*\]/g, '$1')
      .replace(/`+/g, '')
      .replace(/[#>\-]/g, ' ')
      .replace(/\s+/g, ' ')
      .trim();
  }

  // Primary High-Performance Speech Method (Studio Neural AI -> Browser Fallback)
  // Guarantees single-stream playback: any previous playback or pending async request
  // is immediately invalidated so rapid/repeated clicks only play the latest click.
  public speak(
    text: string,
    onStart?: () => void,
    onEnd?: () => void,
    onError?: (err: any) => void
  ): boolean {
    this.stop();

    const clean = this.cleanTextForSpeech(text);
    if (!clean) return false;

    // Safety guard: NEVER allow Vietnamese text to be pronounced by English TTS
    const hasVietnamese = /[àáạảãâầấậẩẫăằắặẳẵèéẹẻẽêềếệểễìíịỉĩòóọỏõôồốộổỗơờớợởỡùúụủũưừứựửữỳýỵỷỹđ]/i.test(clean);
    if (hasVietnamese) {
      console.warn('Audio TTS: Bỏ qua vì văn bản chứa tiếng Việt, chỉ phát âm câu ví dụ tiếng Anh:', clean);
      if (onError) onError('Văn bản chứa tiếng Việt');
      return false;
    }

    const mySeq = ++this.speakSeq;
    this.activeOnCancel = onEnd || null;

    // 1. If user explicitly chose a custom local browser voice, use SpeechSynthesis directly
    if (this.preset === 'custom') {
      return this.speakViaBrowser(clean, mySeq, onStart, onEnd, onError);
    }

    // 2. Check Static Pre-rendered Audio Manifest (works anywhere: Cloudflare Pages, mobile, offline)
    const normKey = clean.toLowerCase().replace(/\s+/g, ' ');
    const staticUrl = this.audioManifest[normKey]?.[this.preset];

    const voiceMeta = STUDIO_VOICE_CONFIGS[this.preset] || STUDIO_VOICE_CONFIGS['uk-female'];
    const neuralVoiceId = voiceMeta.neuralVoice;
    const baseUrl = typeof import.meta !== 'undefined' && import.meta.env?.BASE_URL ? import.meta.env.BASE_URL : '/';
    const cleanBase = baseUrl.endsWith('/') ? baseUrl : baseUrl + '/';
    const resolvedStaticUrl = staticUrl
      ? (staticUrl.startsWith('/') ? cleanBase + staticUrl.slice(1) : cleanBase + staticUrl)
      : null;

    const isLocalDevHost =
      typeof window !== 'undefined' &&
      (window.location.hostname === 'localhost' ||
        window.location.hostname === '127.0.0.1' ||
        window.location.hostname.startsWith('192.168.') ||
        window.location.hostname.startsWith('10.'));

    // On static cloud hosts (e.g. Cloudflare Pages), /api/tts does not exist —
    // fall back to browser voice directly when sentence is not pre-rendered in manifest.
    if (!resolvedStaticUrl && !isLocalDevHost) {
      return this.speakViaBrowser(clean, mySeq, onStart, onEnd, onError);
    }

    const ttsUrl =
      resolvedStaticUrl ||
      `/api/tts?voice=${encodeURIComponent(neuralVoiceId)}&rate=${encodeURIComponent(this.rate.toString())}&text=${encodeURIComponent(clean)}`;

    try {
      const audio = new Audio(ttsUrl);
      audio.playbackRate = resolvedStaticUrl ? this.rate : 1.0;
      this.currentAudio = audio;

      let started = false;
      let fallbackTriggered = false;

      const triggerFallback = (reason: string, err?: any) => {
        if (mySeq !== this.speakSeq || fallbackTriggered) return;
        fallbackTriggered = true;
        console.warn(`[Studio Neural TTS] ${reason}`, err || '');
        if (this.currentAudio === audio) {
          this.currentAudio = null;
        }
        this.speakViaBrowser(clean, mySeq, onStart, onEnd, onError);
      };

      audio.onplay = () => {
        if (mySeq !== this.speakSeq) {
          this.disposeAudio(audio);
          return;
        }
        started = true;
        if (onStart) onStart();
      };

      audio.onended = () => {
        if (mySeq !== this.speakSeq) return;
        if (this.currentAudio === audio) {
          this.currentAudio = null;
        }
        if (this.activeOnCancel === (onEnd || null)) {
          this.activeOnCancel = null;
        }
        if (onEnd) onEnd();
      };

      audio.onerror = () => {
        triggerFallback(`Endpoint unavailable or failed for "${clean}". Falling back to Browser Voice.`);
      };

      const playPromise = audio.play();
      if (playPromise !== undefined) {
        playPromise
          .then(() => {
            // Guard against async play() resolving after a newer click called stop()
            if (mySeq !== this.speakSeq) {
              this.disposeAudio(audio);
            }
          })
          .catch((err) => {
            if (mySeq !== this.speakSeq) return;
            if (!started) {
              triggerFallback('Audio play error, falling back to Browser Voice:', err);
            }
          });
      }

      return true;
    } catch {
      if (mySeq !== this.speakSeq) return false;
      return this.speakViaBrowser(clean, mySeq, onStart, onEnd, onError);
    }
  }

  private disposeAudio(audio: HTMLAudioElement | null): void {
    if (!audio) return;
    try {
      audio.onplay = null;
      audio.onended = null;
      audio.onerror = null;
      audio.pause();
      audio.removeAttribute('src');
      audio.load();
    } catch {
      // Ignore media disposal errors
    }
  }

  // Fallback to browser SpeechSynthesis (debounced & sequence-guarded to prevent Chrome queue overlap)
  private speakViaBrowser(
    clean: string,
    mySeq: number,
    onStart?: () => void,
    onEnd?: () => void,
    onError?: (err: any) => void
  ): boolean {
    if (mySeq !== this.speakSeq) return false;

    if (!this.isBrowserAvailable) {
      if (onError) onError('Speech synthesis not available in this browser');
      return false;
    }

    try {
      window.speechSynthesis.cancel();

      if (this.pendingTimer !== null) {
        clearTimeout(this.pendingTimer);
        this.pendingTimer = null;
      }

      // Small settle delay avoids Chrome's cancel()+speak() race condition and drops rapid intermediate clicks
      this.pendingTimer = setTimeout(() => {
        this.pendingTimer = null;
        if (mySeq !== this.speakSeq) return;

        try {
          window.speechSynthesis.cancel();
          if (window.speechSynthesis.paused) {
            window.speechSynthesis.resume();
          }

          const utterance = new SpeechSynthesisUtterance(clean);
          const voice = this.getCurrentVoice();

          if (voice) {
            utterance.voice = voice;
            utterance.lang = voice.lang;
          } else {
            utterance.lang = this.preset.startsWith('uk') ? 'en-GB' : 'en-US';
          }

          utterance.rate = this.rate;
          utterance.pitch = 1.0;

          utterance.onstart = () => {
            if (mySeq !== this.speakSeq) return;
            if (onStart) onStart();
          };

          utterance.onend = () => {
            if (mySeq !== this.speakSeq) return;
            this.currentUtterance = null;
            if (this.activeOnCancel === (onEnd || null)) {
              this.activeOnCancel = null;
            }
            if (onEnd) onEnd();
          };

          utterance.onerror = (e) => {
            if (mySeq !== this.speakSeq) return;
            this.currentUtterance = null;
            if (this.activeOnCancel === (onEnd || null)) {
              this.activeOnCancel = null;
            }
            // Ignore benign 'canceled'/'interrupted' events caused by rapid clicks
            if (e && (e.error === 'canceled' || e.error === 'interrupted')) {
              if (onEnd) onEnd();
              return;
            }
            if (onError) onError(e);
          };

          this.currentUtterance = utterance;
          window.speechSynthesis.speak(utterance);
        } catch (e) {
          if (mySeq === this.speakSeq && onError) onError(e);
        }
      }, 45);

      return true;
    } catch (e) {
      if (mySeq === this.speakSeq && onError) onError(e);
      return false;
    }
  }

  public stop(): void {
    // Invalidate all in-flight audio, promises, and timers immediately
    this.speakSeq++;

    if (this.pendingTimer !== null) {
      clearTimeout(this.pendingTimer);
      this.pendingTimer = null;
    }

    if (this.currentAudio) {
      const audio = this.currentAudio;
      this.currentAudio = null;
      this.disposeAudio(audio);
    }

    if (this.currentUtterance) {
      this.currentUtterance.onstart = null;
      this.currentUtterance.onend = null;
      this.currentUtterance.onerror = null;
      this.currentUtterance = null;
    }

    if (this.isBrowserAvailable) {
      window.speechSynthesis.cancel();
    }

    // Reset previous caller's UI state if another button took over
    if (this.activeOnCancel) {
      const prevCancel = this.activeOnCancel;
      this.activeOnCancel = null;
      try {
        prevCancel();
      } catch {
        // Ignore stale callback errors
      }
    }
  }

  public isSpeaking(): boolean {
    const isAudioPlaying = this.currentAudio !== null && !this.currentAudio.paused;
    const isSynthSpeaking = this.isBrowserAvailable && window.speechSynthesis.speaking;
    return isAudioPlaying || isSynthSpeaking;
  }

  public getCurrentUtterance(): SpeechSynthesisUtterance | null {
    return this.currentUtterance;
  }
}

export const speechService = new SpeechService();
