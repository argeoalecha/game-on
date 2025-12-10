/**
 * Question Manager Module
 * Handles question selection for Auto and Manual modes
 */

class QuestionManager {
    constructor(questions) {
        this.allQuestions = questions;
        this.mode = 'auto'; // 'auto' or 'manual'
        this.currentCategory = null;
        this.currentQuestion = null;
        this.autoModeManager = null;
    }

    /**
     * Set game mode
     * @param {string} mode - 'auto' or 'manual'
     */
    setMode(mode) {
        this.mode = mode;
        console.log(`Game mode set to: ${mode}`);
    }

    /**
     * Initialize Auto Mode for a specific category
     * @param {string} category - Category name
     */
    initAutoMode(category) {
        this.currentCategory = category;
        const categoryQuestions = this.allQuestions.filter(q => q.category === category);
        this.autoModeManager = new AutoModeManager(categoryQuestions);
        console.log(`Auto mode initialized for ${category}: ${categoryQuestions.length} questions`);
    }

    /**
     * Get next random question (Auto Mode)
     * @returns {Object|null} Question object or null if no questions remain
     */
    getNextQuestion() {
        if (this.mode !== 'auto' || !this.autoModeManager) {
            console.error('Auto mode not initialized');
            return null;
        }

        this.currentQuestion = this.autoModeManager.getRandomQuestion();
        return this.currentQuestion;
    }

    /**
     * Get question by ID (Manual Mode)
     * @param {number} questionId - Question ID
     * @returns {Object|null} Question object
     */
    getQuestionById(questionId) {
        this.currentQuestion = this.allQuestions.find(q => q.id === questionId) || null;
        if (this.currentQuestion) {
            this.currentCategory = this.currentQuestion.category;
        }
        return this.currentQuestion;
    }

    /**
     * Get questions for a specific category
     * @param {string} category - Category name
     * @returns {Array} Array of questions
     */
    getQuestionsByCategory(category) {
        return this.allQuestions.filter(q => q.category === category);
    }

    /**
     * Check if more questions are available (Auto Mode)
     * @returns {boolean}
     */
    hasQuestionsRemaining() {
        if (this.mode !== 'auto' || !this.autoModeManager) {
            return false;
        }
        return this.autoModeManager.hasQuestionsRemaining();
    }

    /**
     * Get count of remaining questions (Auto Mode)
     * @returns {number}
     */
    getRemainingCount() {
        if (this.mode !== 'auto' || !this.autoModeManager) {
            return 0;
        }
        return this.autoModeManager.getRemainingCount();
    }

    /**
     * Get current question
     * @returns {Object|null}
     */
    getCurrentQuestion() {
        return this.currentQuestion;
    }

    /**
     * Reset the manager
     */
    reset() {
        this.currentCategory = null;
        this.currentQuestion = null;
        this.autoModeManager = null;
    }
}

/**
 * Auto Mode Manager
 * Handles random question selection with no repeats
 */
class AutoModeManager {
    constructor(questions) {
        this.allQuestions = [...questions];
        this.remainingQuestions = [...questions];
        this.usedQuestions = [];
    }

    /**
     * Get a random question from remaining pool
     * @returns {Object|null} Random question or null
     */
    getRandomQuestion() {
        if (this.remainingQuestions.length === 0) {
            console.log('No more questions available');
            return null;
        }

        // Get random index
        const randomIndex = Math.floor(Math.random() * this.remainingQuestions.length);
        
        // Remove question from remaining pool
        const question = this.remainingQuestions.splice(randomIndex, 1)[0];
        
        // Add to used pool
        this.usedQuestions.push(question);

        console.log(`Selected question ID ${question.id}. Remaining: ${this.remainingQuestions.length}`);

        return question;
    }

    /**
     * Check if questions remain
     * @returns {boolean}
     */
    hasQuestionsRemaining() {
        return this.remainingQuestions.length > 0;
    }

    /**
     * Get count of remaining questions
     * @returns {number}
     */
    getRemainingCount() {
        return this.remainingQuestions.length;
    }

    /**
     * Get list of used question IDs
     * @returns {Array}
     */
    getUsedQuestionIds() {
        return this.usedQuestions.map(q => q.id);
    }
}

// Export for use in other modules
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { QuestionManager, AutoModeManager };
}
