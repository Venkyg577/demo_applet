# 📚 Documentation Overview

## 🎯 **What This Project Is**

**Subtraction Applet** - An interactive educational tool for teaching 3-digit subtraction using the short stacking method with borrow-through-zero.

**Example**: 503 − 289 → 214

## 📁 **Project Structure**

```
Subtraction_Applet/
├── index.html              # 🇺🇸 English version
├── index-id.html           # 🇮🇩 Indonesian version
├── src/
│   ├── components/         # 🧩 Modular UI Components
│   ├── core/               # ⚙️ Core application logic
│   └── system/             # 🔧 System files
├── assets/                 # 🎨 Media files
├── css/                    # 🎨 Stylesheets
└── docs/                   # 📚 This documentation
```

## 🚀 **Quick Start**

### **English Version**
```bash
open index.html
```

### **Indonesian Version**
```bash
open index-id.html
```

### **Development Server**
```bash
python3 -m http.server 8000
# Then open http://localhost:8000
```

## 🌍 **Language Support**

- **English**: `index.html` (lang="en")
- **Indonesian**: `index-id.html` (lang="id")
- **Automatic**: Language detected from HTML lang attribute
- **No Toggle**: Change language by using different HTML file

## ✨ **Key Features**

- ✅ **Offline Ready**: Works without internet
- ✅ **Responsive**: 16:9 aspect ratio scaling
- ✅ **Multi-language**: English & Indonesian
- ✅ **Interactive**: Audio feedback & animations
- ✅ **Educational**: Step-by-step subtraction learning
- ✅ **Modular**: Clean component architecture

## 📖 **Documentation Files**

| **File** | **Purpose** |
|----------|-------------|
| **OVERVIEW.md** | This summary (you are here) |
| **README.md** | Detailed technical implementation |
| **LANGUAGE_SETUP.md** | Language system guide |
| **CURSOR_RULES.md** | Development guidelines |
| **Learning_Applet_Subtraction_PRD.md** | Product requirements |

## 🎯 **Learning Flow**

1. **Introduction** → Welcome and right-to-left hint
2. **Place Order MCQ** → Which place to subtract first?
3. **Interactive Steps** → Tap, borrow, compute
4. **Final Answer** → Complete subtraction with visual feedback
5. **Restart** → Try new problems

## 🛠️ **Technical Stack**

- **Frontend**: Vanilla JavaScript + Mini React
- **Styling**: CSS3 with responsive scaling
- **Audio**: HTML5 Audio API
- **Architecture**: Modular component system

## 🔧 **Development**

- **No Build Process**: Pure HTML, CSS, JavaScript
- **Modular Components**: Each feature in separate files
- **Responsive Design**: Works on all screen sizes
- **Offline First**: No external dependencies

---

**Need more details?** Check the specific documentation files above!

