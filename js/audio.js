/**
 * Audio Manager Module
 * Handles all audio playback for the game
 */

class AudioManager {
    constructor() {
        this.sounds = {
            correct: null,
            wrong: null
        };
        this.isMuted = false;
        this.volume = 1.0;
    }

    /**
     * Initialize audio elements
     */
    init() {
        this.sounds.correct = document.getElementById('correctSound');
        this.sounds.wrong = document.getElementById('wrongSound');

        if (!this.sounds.correct || !this.sounds.wrong) {
            console.warn('Audio elements not found in DOM');
            return;
        }

        // Set volume
        this.sounds.correct.volume = this.volume;
        this.sounds.wrong.volume = this.volume;

        // Preload audio
        this.preloadAudio();

        console.log('Audio manager initialized');
    }

    /**
     * Preload audio files
     */
    preloadAudio() {
        Object.values(this.sounds).forEach(audio => {
            if (audio) {
                audio.load();
            }
        });
    }

    /**
     * Play correct answer sound
     * @returns {Promise} Resolves when audio finishes playing
     */
    playCorrect() {
        if (this.isMuted || !this.sounds.correct) {
            console.log('Audio muted or not available');
            return Promise.resolve();
        }

        return new Promise((resolve) => {
            this.sounds.correct.currentTime = 0;

            const onEnded = () => {
                this.sounds.correct.removeEventListener('ended', onEnded);
                resolve();
            };

            this.sounds.correct.addEventListener('ended', onEnded);

            this.sounds.correct.play().catch(error => {
                console.warn('Could not play correct sound:', error);
                this.sounds.correct.removeEventListener('ended', onEnded);
                resolve();
            });
        });
    }

    /**
     * Play wrong answer sound
     * @returns {Promise} Resolves when audio finishes playing
     */
    playWrong() {
        if (this.isMuted || !this.sounds.wrong) {
            console.log('Audio muted or not available');
            return Promise.resolve();
        }

        return new Promise((resolve) => {
            this.sounds.wrong.currentTime = 0;

            const onEnded = () => {
                this.sounds.wrong.removeEventListener('ended', onEnded);
                resolve();
            };

            this.sounds.wrong.addEventListener('ended', onEnded);

            this.sounds.wrong.play().catch(error => {
                console.warn('Could not play wrong sound:', error);
                this.sounds.wrong.removeEventListener('ended', onEnded);
                resolve();
            });
        });
    }

    /**
     * Toggle mute
     * @returns {boolean} New mute state
     */
    toggleMute() {
        this.isMuted = !this.isMuted;
        console.log(`Audio ${this.isMuted ? 'muted' : 'unmuted'}`);
        return this.isMuted;
    }

    /**
     * Set volume
     * @param {number} volume - Volume level (0.0 to 1.0)
     */
    setVolume(volume) {
        this.volume = Math.max(0, Math.min(1, volume));
        
        Object.values(this.sounds).forEach(audio => {
            if (audio) {
                audio.volume = this.volume;
            }
        });

        console.log(`Volume set to: ${this.volume}`);
    }

    /**
     * Mute audio
     */
    mute() {
        this.isMuted = true;
    }

    /**
     * Unmute audio
     */
    unmute() {
        this.isMuted = false;
    }

    /**
     * Check if audio is muted
     * @returns {boolean}
     */
    isMuted() {
        return this.isMuted;
    }
}

// Export for use in other modules
if (typeof module !== 'undefined' && module.exports) {
    module.exports = AudioManager;
}
