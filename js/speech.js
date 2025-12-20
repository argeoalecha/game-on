/**
 * Speech Synthesis Module
 * Handles text-to-speech for reading questions aloud
 */

class SpeechManager {
    constructor() {
        this.synth = window.speechSynthesis;
        this.isEnabled = true;
        this.voice = null;
        this.rate = 0.9; // Slightly slower for clarity
        this.pitch = 1.0;
        this.volume = 1.0;
        this.isSpeaking = false;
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

        // Try to find a good English voice
        this.voice = voices.find(voice => voice.lang.startsWith('en')) || voices[0];

        if (this.voice) {
            console.log('Speech voice selected: ' + this.voice.name);
        }
    }

    /**
     * Speak text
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

        return new Promise((resolve, reject) => {
            const utterance = new SpeechSynthesisUtterance(text);

            // Set voice and parameters
            if (this.voice) {
                utterance.voice = this.voice;
            }
            utterance.rate = options.rate || this.rate;
            utterance.pitch = options.pitch || this.pitch;
            utterance.volume = options.volume || this.volume;
            utterance.lang = options.lang || 'en-US';

            // Event handlers
            utterance.onstart = () => {
                this.isSpeaking = true;
                console.log('Started speaking:', text.substring(0, 50) + '...');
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
}
