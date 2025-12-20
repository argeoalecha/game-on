/**
 * Main Game Controller
 * Coordinates all game modules and handles game flow
 */

class TriviaGame {
    constructor() {
        this.excelLoader = new ExcelLoader('data/questions.xlsx');
        this.questionManager = null;
        this.audioManager = new AudioManager();
        this.speechManager = new SpeechManager();
        this.ui = new UIManager();
        this.isInitialized = false;
    }

    /**
     * Initialize the game
     */
    async init() {
        try {
            console.log('Initializing Trivia Game...');

            // Show loading screen
            this.ui.showScreen('loading');
            this.ui.showLoadingMessage('Loading questions...');

            // Load questions from Excel
            const questions = await this.excelLoader.loadQuestions();

            if (questions.length === 0) {
                throw new Error('No questions loaded from Excel file');
            }

            // Initialize question manager
            this.questionManager = new QuestionManager(questions);

            // Initialize audio and speech
            this.audioManager.init();
            this.speechManager.init();

            // Update UI with question counts
            const stats = this.excelLoader.getStats();
            this.ui.updateCategoryCounts(stats);

            // Set up event listeners
            this.setupEventListeners();

            // Initialize language icon
            this.ui.updateLanguageIcon(this.speechManager.getCurrentLanguageMode());

            // Show mode selection screen
            setTimeout(() => {
                this.ui.showScreen('mode');
                this.isInitialized = true;
                console.log('Game initialized successfully!');
            }, 500);

        } catch (error) {
            console.error('Initialization error:', error);
            this.ui.showError(`Failed to initialize game: ${error.message}`);
        }
    }

    /**
     * Set up all event listeners
     */
    setupEventListeners() {
        // Mode selection
        this.ui.elements.autoModeBtn.addEventListener('click', () => this.selectMode('auto'));
        this.ui.elements.manualModeBtn.addEventListener('click', () => this.selectMode('manual'));

        // Category selection (Auto Mode)
        this.ui.elements.categoryButtons.forEach(btn => {
            btn.addEventListener('click', () => {
                const category = btn.getAttribute('data-category');
                this.selectCategory(category);
            });
        });

        // Back buttons
        this.ui.elements.backToMode.addEventListener('click', () => this.backToModeSelection());
        this.ui.elements.backToModeManual.addEventListener('click', () => this.backToModeSelection());
        this.ui.elements.backToCategory.addEventListener('click', () => this.backFromQuestion());

        // Manual mode (old screen - keeping for backwards compatibility)
        this.ui.elements.manualCategory.addEventListener('change', (e) => {
            this.handleManualCategoryChange(e.target.value);
        });

        this.ui.elements.manualQuestion.addEventListener('change', (e) => {
            this.ui.setShowQuestionEnabled(e.target.value !== '');
        });

        this.ui.elements.showQuestionBtn.addEventListener('click', () => {
            this.showManualQuestion();
        });

        // Category manual question selector
        this.ui.elements.categoryManualQuestion.addEventListener('change', (e) => {
            this.ui.setCategoryShowQuestionEnabled(e.target.value !== '');
        });

        this.ui.elements.categoryShowQuestionBtn.addEventListener('click', () => {
            this.showCategoryManualQuestion();
        });

        // Question screen
        this.ui.elements.revealBtn.addEventListener('click', () => this.revealAnswer());
        this.ui.elements.correctBtn.addEventListener('click', () => this.handleCorrect());
        this.ui.elements.wrongBtn.addEventListener('click', () => this.handleWrong());

        // Speech toggle
        this.ui.elements.speechToggleBtn.addEventListener('click', () => this.toggleSpeech());

        // Language toggle
        this.ui.elements.langToggleBtn.addEventListener('click', () => this.cycleLanguage());
    }

    /**
     * Handle mode selection
     * @param {string} mode - 'auto' or 'manual'
     */
    selectMode(mode) {
        console.log(`Mode selected: ${mode}`);
        this.questionManager.setMode(mode);
        this.ui.setMode(mode);

        // Both modes now use category selection screen
        this.ui.showScreen('category');
    }

    /**
     * Handle category selection (Both Modes)
     * @param {string} category - Category name
     */
    selectCategory(category) {
        console.log(`Category selected: ${category} in ${this.questionManager.mode} mode`);

        if (this.questionManager.mode === 'auto') {
            // AUTO MODE: Initialize and load random question
            this.questionManager.initAutoMode(category);
            this.loadNextQuestion();
        } else {
            // MANUAL MODE: Populate question dropdown for selection
            const questions = this.questionManager.getQuestionsByCategory(category);
            this.ui.populateCategoryManualQuestions(questions);
            console.log(`Loaded ${questions.length} questions for manual selection`);
        }
    }

    /**
     * Load next question (Auto Mode)
     */
    loadNextQuestion() {
        const question = this.questionManager.getNextQuestion();

        if (!question) {
            this.ui.showError('No more questions in this category!');
            setTimeout(() => {
                this.ui.showScreen('category');
            }, 3000);
            return;
        }

        this.ui.displayQuestion(question);
        this.ui.showScreen('question');

        // Speak the question after a short delay
        setTimeout(() => {
            this.speakCurrentQuestion();
        }, 500);
    }

    /**
     * Handle manual category change
     * @param {string} category - Selected category
     */
    handleManualCategoryChange(category) {
        if (!category) {
            this.ui.resetManualSelection();
            return;
        }

        const questions = this.questionManager.getQuestionsByCategory(category);
        this.ui.populateManualQuestions(questions);
    }

    /**
     * Show manually selected question (from old manual screen)
     */
    showManualQuestion() {
        const questionId = parseInt(this.ui.elements.manualQuestion.value);

        if (!questionId) {
            return;
        }

        const question = this.questionManager.getQuestionById(questionId);

        if (!question) {
            this.ui.showError('Question not found');
            return;
        }

        this.ui.displayQuestion(question);
        this.ui.showScreen('question');

        // Speak the question after a short delay
        setTimeout(() => {
            this.speakCurrentQuestion();
        }, 500);
    }

    /**
     * Show manually selected question (from category screen)
     */
    showCategoryManualQuestion() {
        const questionId = parseInt(this.ui.elements.categoryManualQuestion.value);

        if (!questionId) {
            return;
        }

        const question = this.questionManager.getQuestionById(questionId);

        if (!question) {
            this.ui.showError('Question not found');
            return;
        }

        this.ui.displayQuestion(question);
        this.ui.showScreen('question');

        // Speak the question after a short delay
        setTimeout(() => {
            this.speakCurrentQuestion();
        }, 500);
    }

    /**
     * Reveal the answer
     */
    revealAnswer() {
        const question = this.questionManager.getCurrentQuestion();
        
        if (!question) {
            console.error('No current question');
            return;
        }

        this.ui.revealAnswer(question.answer);
    }

    /**
     * Handle correct answer
     */
    async handleCorrect() {
        try {
            console.log('Answer marked as CORRECT');

            // Show feedback
            this.ui.showFeedback('correct');

            // Play sound and wait for it to finish
            await this.audioManager.playCorrect();

            // Hide feedback after audio finishes
            this.ui.hideFeedback();

            // Add small delay after audio finishes for better UX
            setTimeout(() => {
                this.loadNextAfterJudgment();
            }, 500);
        } catch (error) {
            console.error('Error handling correct answer:', error);
            // Still proceed even if audio fails
            this.ui.hideFeedback();
            this.loadNextAfterJudgment();
        }
    }

    /**
     * Handle wrong answer
     */
    async handleWrong() {
        try {
            console.log('Answer marked as WRONG');

            // Show feedback
            this.ui.showFeedback('wrong');

            // Play sound and wait for it to finish
            await this.audioManager.playWrong();

            // Hide feedback after audio finishes
            this.ui.hideFeedback();

            // Add small delay after audio finishes for better UX
            setTimeout(() => {
                this.loadNextAfterJudgment();
            }, 500);
        } catch (error) {
            console.error('Error handling wrong answer:', error);
            // Still proceed even if audio fails
            this.ui.hideFeedback();
            this.loadNextAfterJudgment();
        }
    }

    /**
     * Load next question after judgment
     */
    loadNextAfterJudgment() {
        // Both AUTO and MANUAL modes return to category selection
        this.ui.showScreen('category');
    }

    /**
     * Back to mode selection
     */
    backToModeSelection() {
        this.questionManager.reset();
        this.ui.showScreen('mode');
    }

    /**
     * Back from question screen
     */
    backFromQuestion() {
        // Cancel any ongoing speech
        this.speechManager.cancel();

        if (this.questionManager.mode === 'auto') {
            this.ui.showScreen('category');
        } else {
            this.ui.showScreen('manual');
        }
    }

    /**
     * Speak the current question
     */
    speakCurrentQuestion() {
        const question = this.questionManager.getCurrentQuestion();

        if (!question) {
            console.error('No current question to speak');
            return;
        }

        // Speak the question text
        this.speechManager.speakQuestion(question.question).catch(error => {
            console.error('Failed to speak question:', error);
        });
    }

    /**
     * Toggle speech on/off
     */
    toggleSpeech() {
        const isEnabled = this.speechManager.toggle();
        this.ui.updateSpeechIcon(isEnabled);

        if (!isEnabled) {
            console.log('Text-to-speech disabled');
        } else {
            console.log('Text-to-speech enabled');
        }
    }

    /**
     * Cycle through language modes
     */
    cycleLanguage() {
        const newMode = this.speechManager.cycleLanguage();
        this.ui.updateLanguageIcon(newMode);

        console.log('Language mode switched to:', newMode);
    }
}

// Initialize game when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    console.log('DOM loaded, starting game...');
    const game = new TriviaGame();
    game.init();
});
