/**
 * UI Manager Module
 * Handles all user interface interactions and display updates
 */

class UIManager {
    constructor() {
        this.screens = {
            loading: document.getElementById('loadingScreen'),
            mode: document.getElementById('modeScreen'),
            category: document.getElementById('categoryScreen'),
            manual: document.getElementById('manualScreen'),
            question: document.getElementById('questionScreen')
        };

        this.elements = {
            // Mode selection
            autoModeBtn: document.getElementById('autoModeBtn'),
            manualModeBtn: document.getElementById('manualModeBtn'),

            // Category screen
            categoryButtons: document.querySelectorAll('.category-btn'),
            backToMode: document.getElementById('backToMode'),
            foodCount: document.getElementById('foodCount'),
            placesCount: document.getElementById('placesCount'),
            animalsCount: document.getElementById('animalsCount'),
            categoryModeIndicator: document.getElementById('categoryModeIndicator'),
            manualQuestionSelector: document.getElementById('manualQuestionSelector'),
            categoryManualQuestion: document.getElementById('categoryManualQuestion'),
            categoryShowQuestionBtn: document.getElementById('categoryShowQuestionBtn'),

            // Manual screen
            manualCategory: document.getElementById('manualCategory'),
            manualQuestion: document.getElementById('manualQuestion'),
            showQuestionBtn: document.getElementById('showQuestionBtn'),
            backToModeManual: document.getElementById('backToModeManual'),

            // Question screen
            currentCategory: document.getElementById('currentCategory'),
            questionDisplay: document.getElementById('questionDisplay'),
            answerDisplay: document.getElementById('answerDisplay'),
            answerText: document.getElementById('answerText'),
            revealBtn: document.getElementById('revealBtn'),
            correctBtn: document.getElementById('correctBtn'),
            wrongBtn: document.getElementById('wrongBtn'),
            backToCategory: document.getElementById('backToCategory'),
            speechToggleBtn: document.getElementById('speechToggleBtn'),
            speechIcon: document.getElementById('speechIcon'),
            langToggleBtn: document.getElementById('langToggleBtn'),
            langIcon: document.getElementById('langIcon'),

            // Feedback overlay
            feedbackOverlay: document.getElementById('feedbackOverlay'),
            feedbackIcon: document.getElementById('feedbackIcon'),
            feedbackMessage: document.getElementById('feedbackMessage')
        };

        this.currentMode = null;
        this.currentCategory = null;
    }

    /**
     * Show a specific screen
     * @param {string} screenName - Name of screen to show
     */
    showScreen(screenName) {
        // Hide all screens
        Object.values(this.screens).forEach(screen => {
            screen.classList.remove('active');
        });

        // Show requested screen
        if (this.screens[screenName]) {
            this.screens[screenName].classList.add('active');
            console.log(`Showing screen: ${screenName}`);
        } else {
            console.error(`Screen not found: ${screenName}`);
        }
    }

    /**
     * Update category counts
     * @param {Object} stats - Question statistics by category
     */
    updateCategoryCounts(stats) {
        if (stats.byCategory.food !== undefined) {
            this.elements.foodCount.textContent = `${stats.byCategory.food} questions`;
        }
        if (stats.byCategory.places !== undefined) {
            this.elements.placesCount.textContent = `${stats.byCategory.places} questions`;
        }
        if (stats.byCategory.animals !== undefined) {
            this.elements.animalsCount.textContent = `${stats.byCategory.animals} questions`;
        }
    }

    /**
     * Display a question
     * @param {Object} question - Question object
     */
    displayQuestion(question) {
        // Clear previous content
        this.elements.questionDisplay.innerHTML = '';

        // Create question text element
        const questionText = document.createElement('div');
        questionText.className = 'question-text';
        questionText.textContent = question.question;
        this.elements.questionDisplay.appendChild(questionText);

        // Add image if available
        if (question.imageFilename) {
            const imageContainer = document.createElement('div');
            imageContainer.className = 'question-image-container';

            const img = document.createElement('img');
            img.src = `images/questions/${question.imageFilename}`;
            img.alt = 'Question image';
            img.className = 'question-image';

            // Handle image load error
            img.onerror = () => {
                console.warn(`Image not found: ${question.imageFilename}`);
                imageContainer.innerHTML = '<p class="image-error">📷 Image not available</p>';
            };

            imageContainer.appendChild(img);
            this.elements.questionDisplay.appendChild(imageContainer);
        }

        // Update category badge
        this.updateCategoryBadge(question.category);

        // Reset answer display
        this.elements.answerDisplay.classList.add('hidden');
        this.elements.revealBtn.style.display = 'block';

        console.log(`Displayed question ID: ${question.id}`);
    }

    /**
     * Update category badge
     * @param {string} category - Category name
     */
    updateCategoryBadge(category) {
        const badge = this.elements.currentCategory;
        badge.className = `category-badge ${category}`;

        const icons = {
            food: '🍕',
            places: '🌍',
            animals: '🦁'
        };

        const names = {
            food: 'FOOD',
            places: 'PLACES',
            animals: 'ANIMALS'
        };

        badge.textContent = `${icons[category]} ${names[category]}`;
    }

    /**
     * Reveal the answer
     * @param {string} answer - Answer text
     */
    revealAnswer(answer) {
        this.elements.answerText.textContent = answer;
        this.elements.answerDisplay.classList.remove('hidden');
        this.elements.revealBtn.style.display = 'none';
        console.log('Answer revealed');
    }

    /**
     * Show feedback overlay
     * @param {string} type - 'correct' or 'wrong'
     */
    showFeedback(type) {
        const overlay = this.elements.feedbackOverlay;
        const content = overlay.querySelector('.feedback-content');
        const icon = this.elements.feedbackIcon;
        const message = this.elements.feedbackMessage;

        // Set content based on type
        if (type === 'correct') {
            content.className = 'feedback-content correct';
            icon.textContent = '🎉';
            message.textContent = 'CORRECT!';
        } else {
            content.className = 'feedback-content wrong';
            icon.textContent = '💪';
            message.textContent = 'WRONG!';
        }

        // Show overlay
        overlay.classList.remove('hidden');

        // Note: Overlay will be hidden manually after audio finishes
    }

    /**
     * Hide feedback overlay
     */
    hideFeedback() {
        this.elements.feedbackOverlay.classList.add('hidden');
    }

    /**
     * Helper method to populate a question dropdown
     * @param {HTMLSelectElement} selectElement - The select element to populate
     * @param {Array} questions - Array of questions
     * @private
     */
    _populateQuestionDropdown(selectElement, questions) {
        selectElement.innerHTML = '<option value="">-- Select Question --</option>';

        questions.forEach(q => {
            const option = document.createElement('option');
            option.value = q.id;
            option.textContent = `${q.id}. ${q.question.substring(0, 60)}${q.question.length > 60 ? '...' : ''}`;
            selectElement.appendChild(option);
        });

        selectElement.disabled = false;
    }

    /**
     * Populate manual question dropdown
     * @param {Array} questions - Array of questions
     */
    populateManualQuestions(questions) {
        this._populateQuestionDropdown(this.elements.manualQuestion, questions);
    }

    /**
     * Reset manual selection
     */
    resetManualSelection() {
        this.elements.manualCategory.value = '';
        this.elements.manualQuestion.innerHTML = '<option value="">-- Select Category First --</option>';
        this.elements.manualQuestion.disabled = true;
        this.elements.showQuestionBtn.disabled = true;
    }

    /**
     * Enable/disable show question button
     * @param {boolean} enabled
     */
    setShowQuestionEnabled(enabled) {
        this.elements.showQuestionBtn.disabled = !enabled;
    }

    /**
     * Show loading message
     * @param {string} message
     */
    showLoadingMessage(message) {
        const loadingScreen = this.screens.loading;
        const messageElement = loadingScreen.querySelector('p');
        if (messageElement) {
            messageElement.textContent = message;
        }
    }

    /**
     * Show error message
     * @param {string} message
     */
    showError(message) {
        // Use the feedback overlay for errors instead of alert()
        const overlay = this.elements.feedbackOverlay;
        const content = overlay.querySelector('.feedback-content');
        const icon = this.elements.feedbackIcon;
        const messageElement = this.elements.feedbackMessage;

        content.className = 'feedback-content wrong';
        icon.textContent = '⚠️';
        messageElement.textContent = message;

        overlay.classList.remove('hidden');

        // Auto-hide after 3 seconds
        setTimeout(() => {
            this.hideFeedback();
        }, 3000);
    }

    /**
     * Set current mode
     * @param {string} mode - 'auto' or 'manual'
     */
    setMode(mode) {
        this.currentMode = mode;

        // Update mode indicator
        if (this.elements.categoryModeIndicator) {
            this.elements.categoryModeIndicator.textContent = mode === 'auto' ? 'AUTO MODE' : 'MANUAL MODE';
        }

        // Show/hide manual question selector
        if (mode === 'manual') {
            this.elements.manualQuestionSelector?.classList.remove('hidden');
        } else {
            this.elements.manualQuestionSelector?.classList.add('hidden');
        }

        // Reset manual selector when switching modes
        this.resetCategoryManualSelector();
    }

    /**
     * Populate category manual question dropdown
     * @param {Array} questions - Array of questions
     */
    populateCategoryManualQuestions(questions) {
        this._populateQuestionDropdown(this.elements.categoryManualQuestion, questions);
    }

    /**
     * Reset category manual question selector
     */
    resetCategoryManualSelector() {
        if (this.elements.categoryManualQuestion) {
            this.elements.categoryManualQuestion.innerHTML = '<option value="">-- Select a Category First --</option>';
            this.elements.categoryManualQuestion.disabled = true;
        }
        if (this.elements.categoryShowQuestionBtn) {
            this.elements.categoryShowQuestionBtn.disabled = true;
        }
    }

    /**
     * Enable/disable category show question button
     * @param {boolean} enabled
     */
    setCategoryShowQuestionEnabled(enabled) {
        if (this.elements.categoryShowQuestionBtn) {
            this.elements.categoryShowQuestionBtn.disabled = !enabled;
        }
    }

    /**
     * Update speech toggle icon
     * @param {boolean} isEnabled - Whether speech is enabled
     */
    updateSpeechIcon(isEnabled) {
        if (this.elements.speechIcon) {
            this.elements.speechIcon.textContent = isEnabled ? '🔊' : '🔇';
        }
        if (this.elements.speechToggleBtn) {
            this.elements.speechToggleBtn.title = isEnabled
                ? 'Disable text-to-speech'
                : 'Enable text-to-speech';
        }
    }

    /**
     * Update language toggle icon and badge
     * @param {string} languageMode - 'auto', 'english', or 'tagalog'
     */
    updateLanguageIcon(languageMode) {
        if (!this.elements.langToggleBtn) return;

        const icons = {
            auto: '🌐',
            english: '🇺🇸',
            tagalog: '🇵🇭'
        };

        const labels = {
            auto: 'AUTO',
            english: 'EN',
            tagalog: 'TL'
        };

        const titles = {
            auto: 'Auto-detect language (Click to switch to English)',
            english: 'English mode (Click to switch to Tagalog)',
            tagalog: 'Tagalog mode (Click to switch to Auto)'
        };

        if (this.elements.langIcon) {
            this.elements.langIcon.textContent = icons[languageMode] || icons.auto;
        }

        this.elements.langToggleBtn.setAttribute('data-lang', labels[languageMode] || labels.auto);
        this.elements.langToggleBtn.title = titles[languageMode] || titles.auto;

        console.log('Language icon updated to:', languageMode);
    }
}
