# 🎮 Family Trivia Game

A fun, interactive trivia game designed for family entertainment. Features multiple categories, random question selection, and support for text and image-based questions.

## ✨ Features

- **Two Game Modes:**
  - 🎲 **Auto Mode** - Random question selection with no repeats
  - 🎯 **Manual Mode** - Host chooses specific questions

- **Three Categories:**
  - 🍕 **Food** - Culinary knowledge and food facts
  - 🌍 **Places** - Geography and landmarks
  - 🦁 **Animals** - Wildlife and animal facts

- **Interactive Gameplay:**
  - Text and image-based questions
  - Audio feedback (correct/wrong sounds)
  - Host-controlled answer validation
  - Family-friendly interface

- **Easy Customization:**
  - Edit questions in Excel spreadsheet
  - Add your own images
  - No coding required

## 📋 What's Included

- **60 Sample Questions** (20 per category)
- **Excel Database** for easy question management
- **Image Support** for visual questions
- **Audio System** for sound effects
- **Responsive Design** works on desktop/tablet
- **Offline Play** - no internet required

## 🚀 Quick Start

### 1. Setup
```
1. Extract all files to a folder
2. Open index.html in your web browser
3. Game loads automatically!
```

### 2. Play
```
1. Choose Auto or Manual mode
2. Select a category
3. Contestant answers out loud
4. Host reveals answer
5. Host marks correct or wrong
```

### 3. Customize (Optional)
```
1. Edit data/questions.xlsx in Excel
2. Add images to images/questions/
3. Add sounds to audio/
4. Refresh browser to see changes
```

## 📁 File Structure

```
trivia-game/
├── index.html              # Main game file (open this)
├── USER_GUIDE.md           # Detailed user guide
│
├── css/
│   └── styles.css          # Game styling
│
├── js/
│   ├── game.js             # Main game controller
│   ├── excelLoader.js      # Excel file reader
│   ├── questionManager.js  # Question logic
│   ├── audio.js            # Sound effects
│   └── ui.js               # User interface
│
├── data/
│   └── questions.xlsx      # Question database (EDIT THIS)
│
├── images/
│   └── questions/          # Question images (ADD YOUR IMAGES HERE)
│       └── README.md
│
└── audio/                  # Sound effects (ADD YOUR SOUNDS HERE)
    └── README.md
```

## 🎯 Sample Questions Included

### Food Category (20 questions)
- Text questions: "What is the main ingredient in hummus?"
- **Image question**: "What pizza flavor is this?" (Hawaiian pizza image)
- Difficulty levels from easy to hard

### Places Category (20 questions)
- Geography, landmarks, countries
- Mix of easy and challenging questions
- Some with images (Taj Mahal, Colosseum, etc.)

### Animals Category (20 questions)
- Wildlife facts and animal identification
- **Image question**: "What animal is this?" (penguin image)
- From easy (8 spider legs) to hard (octopus hearts)

## ✏️ How to Edit Questions

### Using Microsoft Excel:
1. Open `data/questions.xlsx`
2. Edit the "All Questions" sheet
3. Save the file
4. Refresh your browser

### Using Google Sheets:
1. Upload `questions.xlsx` to Google Drive
2. Edit in Google Sheets
3. Download as Excel (.xlsx)
4. Replace old file
5. Refresh browser

### Excel Columns:
| Column | Required | Description |
|--------|----------|-------------|
| id | Yes | Unique number (1, 2, 3...) |
| category | Yes | food, places, or animals |
| question | Yes | The question text |
| answer | Yes | The correct answer |
| image_filename | No | Image file name (optional) |
| difficulty | No | easy, medium, or hard |
| hint | No | Optional hint for host |

## 🖼️ Adding Images

1. **Save image** to `images/questions/` folder
2. **Name it** descriptively (e.g., `pizza_hawaiian.jpg`)
3. **Update Excel**: Add filename to `image_filename` column
4. **Refresh** the game

**Image Requirements:**
- Format: JPG, PNG, or WEBP
- Size: Under 500KB recommended
- Resolution: 800x600 or higher

**Free Image Sources:**
- Unsplash.com
- Pexels.com
- Pixabay.com

## 🔊 Adding Sounds

1. **Download** sound effects:
   - `correct.mp3` - Success/winning sound
   - `wrong.mp3` - Try again sound

2. **Save to** `audio/` folder

3. **Refresh** the game

**Free Sound Sources:**
- Freesound.org
- Zapsplat.com
- Pixabay.com/sound-effects

**Note:** Game works fine without audio files!

## 🎮 Game Controls

### Auto Mode:
- Questions appear randomly
- No repeats in same session
- Automatic progression

### Manual Mode:
- Choose category and question
- Can repeat questions
- Full control for host

### Answer Flow:
1. Contestant answers verbally
2. Host clicks "Reveal Answer"
3. Answer appears on screen
4. Host clicks "Correct ✓" or "Wrong ✗"
5. Audio plays, feedback shows
6. Next question loads

## 💡 Tips

### For Best Experience:
- Use Chrome or Firefox browser
- Test game before family gathering
- Prepare all images beforehand
- Keep audio at comfortable level
- Use larger screen if possible

### For Editing:
- Keep backup of Excel file
- Test changes immediately
- Add questions gradually
- Use clear, simple language

### For Hosting:
- Read questions clearly
- Give contestants time to think
- Encourage participation
- Keep game pace fun

## 🔧 Troubleshooting

### Questions won't load?
- Check `questions.xlsx` is in `data/` folder
- Open browser console (F12) for errors
- Try refreshing page (Ctrl+R)

### Images not showing?
- Verify filename matches exactly (case-sensitive)
- Check image is in `images/questions/`
- Try refreshing with Ctrl+Shift+R

### Audio not playing?
- Ensure files are named `correct.mp3` and `wrong.mp3`
- Check browser volume isn't muted
- Try clicking page first (browser policy)

### Changes not appearing?
- Make sure you saved Excel file
- Hard refresh browser (Ctrl+Shift+R)
- Clear browser cache if needed

**More help?** See `USER_GUIDE.md` for detailed troubleshooting.

## 📖 Documentation

- **USER_GUIDE.md** - Complete guide for using and customizing
- **audio/README.md** - Audio file instructions
- **images/questions/README.md** - Image requirements and list

## 🎯 System Requirements

- **Browser**: Chrome, Firefox, Safari, or Edge (latest version)
- **OS**: Windows, Mac, or Linux
- **Excel**: Microsoft Excel or Google Sheets for editing
- **No Internet Required**: Runs completely offline

## 🏗️ Technical Details

- **Frontend Only**: No backend or database required
- **Libraries Used**:
  - SheetJS (xlsx.js) - Excel file reading
- **Pure JavaScript**: No frameworks needed
- **Responsive CSS**: Works on various screen sizes

## 📝 License

This is a personal project for family use. Feel free to modify and customize for your own family trivia nights!

## 🎉 Credits

Created as a family-friendly trivia game for entertainment and education.

---

## Quick Start Checklist

- [ ] Extract all files
- [ ] Open `index.html` in browser
- [ ] Test the game with sample questions
- [ ] (Optional) Edit `questions.xlsx` to add your questions
- [ ] (Optional) Add images to `images/questions/`
- [ ] (Optional) Add sounds to `audio/`
- [ ] Enjoy your trivia game!

---

**Have fun with your Family Trivia Night! 🎮🎊**

For detailed instructions, see **USER_GUIDE.md**
