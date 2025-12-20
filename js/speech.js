/**
 * Speech Synthesis Module
 * Handles text-to-speech for reading questions aloud
 * Supports mixed English and Tagalog content
 */

class SpeechManager {
    constructor() {
        this.synth = window.speechSynthesis;
        this.isEnabled = true;
        this.voices = {
            english: null,
            tagalog: null
        };
        this.rate = 0.7; // Even slower for better clarity (especially for Tagalog)
        this.pitch = 1.0;
        this.volume = 1.0;
        this.isSpeaking = false;
        this.currentLanguage = 'auto'; // 'auto', 'en', 'tl'
        this.languageOverride = null; // Manual override
    }

    /**
     * Initialize speech synthesis
     */
    init() {
        if (!this.synth) {
            console.warn('Speech synthesis not supported in this browser');
            this.isEnabled = false;
            return;
        }

        // Load voices
        this.loadVoices();

        // Some browsers load voices asynchronously
        if (speechSynthesis.onvoiceschanged !== undefined) {
            speechSynthesis.onvoiceschanged = () => {
                this.loadVoices();
            };
        }

        console.log('Speech manager initialized');
    }

    /**
     * Load available voices
     */
    loadVoices() {
        const voices = this.synth.getVoices();

        // Find English voices (prefer US English)
        this.voices.english = voices.find(voice => voice.lang === 'en-US') ||
                             voices.find(voice => voice.lang.startsWith('en')) ||
                             voices[0];

        // Find Filipino/Tagalog voices
        // Look for: fil-PH, tl-PH, fil, or any Filipino voice
        this.voices.tagalog = voices.find(voice => voice.lang === 'fil-PH') ||
                             voices.find(voice => voice.lang === 'tl-PH') ||
                             voices.find(voice => voice.lang.startsWith('fil')) ||
                             voices.find(voice => voice.lang.startsWith('tl')) ||
                             voices.find(voice => voice.name.toLowerCase().includes('filipino')) ||
                             voices.find(voice => voice.name.toLowerCase().includes('tagalog')) ||
                             this.voices.english; // Fallback to English

        console.log('Speech voices loaded:');
        console.log('  English:', this.voices.english ? this.voices.english.name : 'none');
        console.log('  Tagalog/Filipino:', this.voices.tagalog ? this.voices.tagalog.name : 'none');

        // List all available Filipino/Tagalog voices for debugging
        const filipinoVoices = voices.filter(v =>
            v.lang.includes('fil') || v.lang.includes('tl') ||
            v.name.toLowerCase().includes('filipino') ||
            v.name.toLowerCase().includes('tagalog')
        );
        if (filipinoVoices.length > 0) {
            console.log('  Available Filipino voices:', filipinoVoices.map(v => v.name + ' (' + v.lang + ')').join(', '));
        }
    }

    /**
     * Detect if text contains Tagalog content
     * @param {string} text - Text to analyze
     * @returns {string} - 'tagalog', 'english', or 'mixed'
     */
    detectLanguage(text) {
        // Common Tagalog words and patterns
        const tagalogPatterns = [
            /\b(ang|ng|sa|mga|na|ay|si|ni|kay|para|bilang|noong|tungkol|dahil)\b/i,
            /\b(ano|sino|saan|kailan|paano|bakit|ilan)\b/i,
            /\b(ito|iyan|dito|diyan|doon|kanino|alin)\b/i,
            /\b(ako|ikaw|siya|kami|kayo|sila|tayo)\b/i,
            /\b(ko|mo|niya|namin|ninyo|nila|natin)\b/i,
            /\b(ay|ba|din|daw|kasi|lang|naman|nga|pa|pala|rin|yata)\b/i,
            /\b(gusto|kailangan|pwede|dapat|maaari|mayroon|wala)\b/i
        ];

        let tagalogMatches = 0;
        let totalWords = text.split(/\s+/).length;

        tagalogPatterns.forEach(pattern => {
            const matches = text.match(pattern);
            if (matches) {
                tagalogMatches += matches.length;
            }
        });

        // Calculate percentage of Tagalog markers
        const tagalogPercentage = (tagalogMatches / totalWords) * 100;

        if (tagalogPercentage > 30) {
            return 'tagalog';
        } else if (tagalogPercentage > 10) {
            return 'mixed';
        } else {
            return 'english';
        }
    }

    /**
     * Speak text with language detection
     * @param {string} text - Text to speak
     * @param {Object} options - Speech options
     * @returns {Promise} Resolves when speech finishes
     */
    speak(text, options = {}) {
        if (!this.isEnabled || !this.synth) {
            console.log('Speech synthesis disabled or not available');
            return Promise.resolve();
        }

        // Cancel any ongoing speech
        this.cancel();

        // Detect language if not specified and no manual override
        let detectedLang = this.detectLanguage(text);
        let voice, lang;

        // Use manual override if set
        if (this.languageOverride) {
            detectedLang = this.languageOverride;
        }

        // Select voice and language code based on detection
        if (detectedLang === 'tagalog' || detectedLang === 'mixed') {
            voice = this.voices.tagalog;
            lang = 'fil-PH';
            console.log('Using Tagalog voice for detected language:', detectedLang);
        } else {
            voice = this.voices.english;
            lang = 'en-US';
            console.log('Using English voice');
        }

        return new Promise((resolve, reject) => {
            const utterance = new SpeechSynthesisUtterance(text);

            // Set voice and parameters
            if (voice) {
                utterance.voice = voice;
            }
            utterance.rate = options.rate || this.rate;
            utterance.pitch = options.pitch || this.pitch;
            utterance.volume = options.volume || this.volume;
            utterance.lang = options.lang || lang;

            // Event handlers
            utterance.onstart = () => {
                this.isSpeaking = true;
                console.log('Started speaking (' + detectedLang + '):', text.substring(0, 50) + '...');
            };

            utterance.onend = () => {
                this.isSpeaking = false;
                console.log('Finished speaking');
                resolve();
            };

            utterance.onerror = (event) => {
                this.isSpeaking = false;
                console.error('Speech error:', event.error);
                reject(event.error);
            };

            // Speak
            this.synth.speak(utterance);
        });
    }

    /**
     * Speak a question
     * @param {string} questionText - Question text to read
     * @returns {Promise}
     */
    speakQuestion(questionText) {
        // Add a slight pause at the end for better comprehension
        const text = questionText + '.';
        return this.speak(text);
    }

    /**
     * Cancel current speech
     */
    cancel() {
        if (this.synth && this.synth.speaking) {
            this.synth.cancel();
            this.isSpeaking = false;
            console.log('Speech cancelled');
        }
    }

    /**
     * Pause speech
     */
    pause() {
        if (this.synth && this.synth.speaking) {
            this.synth.pause();
            console.log('Speech paused');
        }
    }

    /**
     * Resume speech
     */
    resume() {
        if (this.synth && this.synth.paused) {
            this.synth.resume();
            console.log('Speech resumed');
        }
    }

    /**
     * Enable text-to-speech
     */
    enable() {
        this.isEnabled = true;
        console.log('Speech synthesis enabled');
    }

    /**
     * Disable text-to-speech
     */
    disable() {
        this.cancel();
        this.isEnabled = false;
        console.log('Speech synthesis disabled');
    }

    /**
     * Toggle speech on/off
     * @returns {boolean} New enabled state
     */
    toggle() {
        if (this.isEnabled) {
            this.disable();
        } else {
            this.enable();
        }
        return this.isEnabled;
    }

    /**
     * Check if speech synthesis is available
     * @returns {boolean}
     */
    isAvailable() {
        return !!this.synth;
    }

    /**
     * Check if currently speaking
     * @returns {boolean}
     */
    getSpeakingStatus() {
        return this.isSpeaking;
    }

    /**
     * Set speech rate
     * @param {number} rate - Speech rate (0.1 to 10)
     */
    setRate(rate) {
        this.rate = Math.max(0.1, Math.min(10, rate));
    }

    /**
     * Set speech volume
     * @param {number} volume - Volume (0 to 1)
     */
    setVolume(volume) {
        this.volume = Math.max(0, Math.min(1, volume));
    }

    /**
     * Set manual language override
     * @param {string} lang - 'auto', 'english', 'tagalog'
     */
    setLanguage(lang) {
        if (lang === 'auto') {
            this.languageOverride = null;
            console.log('Language set to: auto-detect');
        } else if (lang === 'english') {
            this.languageOverride = 'english';
            console.log('Language forced to: English');
        } else if (lang === 'tagalog') {
            this.languageOverride = 'tagalog';
            console.log('Language forced to: Tagalog');
        }
    }

    /**
     * Cycle through language modes (auto → english → tagalog → auto)
     * @returns {string} New language mode
     */
    cycleLanguage() {
        if (this.languageOverride === null) {
            // Auto → English
            this.setLanguage('english');
            return 'english';
        } else if (this.languageOverride === 'english') {
            // English → Tagalog
            this.setLanguage('tagalog');
            return 'tagalog';
        } else {
            // Tagalog → Auto
            this.setLanguage('auto');
            return 'auto';
        }
    }

    /**
     * Get current language mode
     * @returns {string} 'auto', 'english', or 'tagalog'
     */
    getCurrentLanguageMode() {
        if (this.languageOverride === null) {
            return 'auto';
        }
        return this.languageOverride;
    }
}
