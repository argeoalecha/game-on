/**
 * Excel Loader Module
 * Loads questions from Excel file using SheetJS
 */

class ExcelLoader {
    constructor(excelPath) {
        this.excelPath = excelPath;
        this.questions = [];
        this.categories = new Set();
    }

    /**
     * Load questions from Excel file
     * @returns {Promise<Array>} Array of question objects
     */
    async loadQuestions() {
        try {
            console.log('Loading Excel file from:', this.excelPath);
            
            const response = await fetch(this.excelPath);
            if (!response.ok) {
                throw new Error(`Failed to fetch Excel file: ${response.statusText}`);
            }
            
            const arrayBuffer = await response.arrayBuffer();
            const workbook = XLSX.read(arrayBuffer, { type: 'array' });
            
            // Get the first sheet (or "All Questions" sheet)
            const sheetName = workbook.SheetNames.includes('All Questions') 
                ? 'All Questions' 
                : workbook.SheetNames[0];
            
            console.log('Reading sheet:', sheetName);
            
            const worksheet = workbook.Sheets[sheetName];
            const rawData = XLSX.utils.sheet_to_json(worksheet);
            
            console.log(`Raw data loaded: ${rawData.length} rows`);
            
            this.questions = this.processQuestions(rawData);
            
            console.log(`Processed ${this.questions.length} questions`);
            console.log('Categories found:', Array.from(this.categories));
            
            return this.questions;
        } catch (error) {
            console.error('Error loading Excel file:', error);
            throw new Error(`Failed to load questions: ${error.message}`);
        }
    }

    /**
     * Process raw Excel data into question objects
     * @param {Array} rawData - Raw data from Excel
     * @returns {Array} Processed question objects
     */
    processQuestions(rawData) {
        return rawData
            .filter(row => {
                // Validate required fields exist and id is a valid number
                if (!row.id || !row.category || !row.question || !row.answer) {
                    return false;
                }

                const parsedId = parseInt(row.id);
                if (isNaN(parsedId) || parsedId <= 0) {
                    console.warn(`Invalid question ID: ${row.id}`);
                    return false;
                }

                return true;
            })
            .map(row => {
                const category = String(row.category).toLowerCase().trim();
                this.categories.add(category);

                return {
                    id: parseInt(row.id),
                    category: category,
                    question: String(row.question).trim(),
                    answer: String(row.answer).trim(),
                    imageFilename: row.image_filename ? String(row.image_filename).trim() : null,
                    difficulty: row.difficulty ? String(row.difficulty).toLowerCase().trim() : 'medium',
                    hint: row.hint ? String(row.hint).trim() : ''
                };
            });
    }

    /**
     * Get questions filtered by category
     * @param {string} category - Category name
     * @returns {Array} Filtered questions
     */
    getQuestionsByCategory(category) {
        return this.questions.filter(q => q.category === category.toLowerCase());
    }

    /**
     * Get all unique categories
     * @returns {Array} Array of category names
     */
    getAllCategories() {
        return Array.from(this.categories).sort();
    }

    /**
     * Get question by ID
     * @param {number} questionId - Question ID
     * @returns {Object|null} Question object or null
     */
    getQuestionById(questionId) {
        return this.questions.find(q => q.id === questionId) || null;
    }

    /**
     * Get statistics about loaded questions
     * @returns {Object} Statistics object
     */
    getStats() {
        const stats = {
            total: this.questions.length,
            byCategory: {}
        };

        this.categories.forEach(category => {
            stats.byCategory[category] = this.getQuestionsByCategory(category).length;
        });

        return stats;
    }
}
