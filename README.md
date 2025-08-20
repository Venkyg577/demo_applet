# Subtraction Applet - Short Stacking Method

An interactive educational applet for teaching subtraction using the short stacking method.

## 🚀 Quick Start

### English Version
```bash
open index.html
```

### Indonesian Version  
```bash
open index-id.html
```

### Development Server
```bash
python3 -m http.server 8000
# Then open http://localhost:8000
```

## 📁 Project Structure

```
Subtraction_Applet/
├── docs/                          # 📚 All documentation
│   ├── README.md                  # Detailed documentation
│   ├── LANGUAGE_SETUP.md          # Internationalization guide
│   ├── CURSOR_RULES.md            # Development rules
│   ├── QUICK_START.md             # Setup instructions
│   └── Learning_Applet_Subtraction_PRD.md
├── src/                           # 💻 Source code
│   ├── components/                # 🧩 Modular UI Components
│   │   ├── Character.js           # Character system
│   │   ├── CTAButton.js           # Button component
│   │   ├── MCQPanel.js            # Question panel
│   │   └── index.js               # Component exports
│   ├── core/                      # ⚙️ Core application logic
│   │   ├── app.js                 # Main app initialization
│   │   ├── step-manager.js        # Step progression logic
│   │   ├── audio-manager.js       # Sound effects
│   │   ├── languages.js           # Internationalization
│   │   └── lesson-script.js       # Lesson content
│   └── system/                    # 🔧 System files
│       ├── mini-react.js          # Lightweight React implementation
│       ├── scaling-system.js      # Responsive scaling
│       └── components.js          # Main component definitions
├── assets/                        # 🎨 Media files
├── css/                          # 🎨 Stylesheets
├── index.html                    # 🇺🇸 English version
└── index-id.html                 # 🇮🇩 Indonesian version
```

## 🌍 Language Support

- **English**: `index.html`
- **Indonesian**: `index-id.html`

## 📖 Documentation

All detailed documentation is in the `docs/` folder:
- [Setup Guide](docs/README.md)
- [Language Setup](docs/LANGUAGE_SETUP.md)
- [Development Rules](docs/CURSOR_RULES.md)
- [Quick Start](docs/QUICK_START.md)

## ✨ Features

- ✅ **Offline Ready**: Works without internet
- ✅ **Responsive**: 16:9 aspect ratio scaling
- ✅ **Multi-language**: English & Indonesian
- ✅ **Interactive**: Audio feedback & animations
- ✅ **Educational**: Step-by-step subtraction learning

## 🛠️ Technical Stack

- **Frontend**: Vanilla JavaScript + Mini React
- **Styling**: CSS3 with responsive scaling
- **Audio**: HTML5 Audio API
- **Architecture**: Modular component system

