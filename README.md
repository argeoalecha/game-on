# Family Trivia Game

A web-based trivia game application that loads questions from an Excel file and supports both automatic and manual question selection modes.

## Features

- **Dual Game Modes:**
  - **AUTO MODE**: Randomly selects questions from a chosen category
  - **MANUAL MODE**: Allows players to select specific questions
- **Category-based Questions**: Questions organized by Food, Places, and Animals
- **Image Support**: Questions can include images
- **Audio Feedback**: Sound effects for correct and wrong answers
- **Excel Integration**: Questions loaded from Excel spreadsheet using SheetJS

## Project Structure

```
trivia-game/
├── index.html              # Main HTML file
├── css/
│   └── styles.css         # Styling
├── js/
│   ├── game.js            # Main game controller
│   ├── excelLoader.js     # Excel file loading logic
│   ├── questionManager.js # Question selection logic
│   ├── ui.js              # UI management
│   └── audio.js           # Audio playback
├── audio/
│   ├── correct.mp3        # Correct answer sound
│   └── wrong.mp3          # Wrong answer sound
├── data/
│   └── questions.xlsx     # Question database
└── images/
    └── questions/         # Question images (optional)
```

## Setup & Running

### Prerequisites
- A modern web browser (Chrome, Firefox, Safari, Edge)
- Python 3 (for local server) or any other HTTP server

### Running the Application

1. **Clone or download this repository**

2. **Start a local web server** (required due to CORS restrictions):

   **Option 1: Python (Recommended)**
   ```bash
   cd trivia-game
   python3 -m http.server 8000
   ```

   Once started, you'll see the server running. The game will be accessible at:
   ```
   http://localhost:8000/
   ```

   **Option 2: Node.js**
   ```bash
   npx serve -p 8000
   ```

   **Option 3: PHP**
   ```bash
   php -S localhost:8000
   ```

3. **Open your browser** and navigate to:
   ```
   http://localhost:8000/
   ```

4. **To stop the server** when you're done:
   - Press `Ctrl+C` in the terminal, or
   - Run: `pkill -f "python3 -m http.server"`

## Excel Question Format

The `data/questions.xlsx` file should contain the following columns:

| Column | Description | Required |
|--------|-------------|----------|
| id | Unique question ID (number) | Yes |
| category | Category name (food, places, animals) | Yes |
| question | Question text | Yes |
| answer | Answer text | Yes |
| image_filename | Image filename (optional) | No |
| difficulty | Difficulty level (easy, medium, hard) | No |
| hint | Hint text (optional) | No |

### Example:

| id | category | question | answer | image_filename | difficulty |
|----|----------|----------|--------|----------------|------------|
| 1 | food | What is pizza made from? | Dough, sauce, and cheese | pizza.jpg | easy |
| 2 | animals | What is the largest land animal? | African Elephant | elephant.jpg | medium |

## How to Play

1. **Select Game Mode**: Choose between AUTO or MANUAL mode
2. **Choose Category**: Select from Food, Places, or Animals
3. **Answer Questions**: 
   - In AUTO mode, random questions appear
   - In MANUAL mode, select specific questions
4. **Reveal Answer**: Click "REVEAL ANSWER" after the contestant answers
5. **Judge Answer**: Host marks the answer as CORRECT or WRONG

## Technologies Used

- **HTML5/CSS3**: Structure and styling
- **Vanilla JavaScript**: Game logic (ES6+ classes)
- **SheetJS (xlsx)**: Excel file parsing
- **Web Audio API**: Sound playback

## Version History

- **v1.0.0** (2024-12-20): Initial base version
  - Dual game modes (Auto/Manual)
  - Category-based question selection
  - Excel integration
  - Audio feedback
  - Image support

## Future Improvements

- Score tracking
- Timer for questions
- Multiplayer support
- Additional categories
- Question difficulty filtering
- Statistics and analytics

## License

This project is available for personal and educational use.

## Author

Created as a family trivia game project.
