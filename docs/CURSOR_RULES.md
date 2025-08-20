# 🧠 CURSOR MEMORY & RULES
# Educational Applet Development Guidelines

## 🎯 **CRITICAL: NEVER DEVIATE FROM THESE RULES**

### **Project Context**
- **Project**: Short Stacking Method (Subtraction L3) Educational Applet
- **Purpose**: Teach 3-digit subtraction with borrow-through-zero
- **Target**: Ages 7-10, TV-first, multi-platform
- **Status**: ✅ **COMPLETED** - All functionality implemented and working

### **🏗️ ARCHITECTURE RULES (NEVER BREAK)**

#### **1. Grid System Foundation**
- **Base Resolution**: 1920×1080 (16:9 aspect ratio)
- **Scaling Method**: CSS transform with JavaScript scale calculation
- **Responsive Behavior**: ✅ **IMPLEMENTED** - Maintains exact 16:9 proportions at ALL resolutions
- **No Viewport Units**: ✅ **IMPLEMENTED** - Uses only fixed pixels and CSS variables inside wrapper

#### **2. Layout Contract (EXACT PROPORTIONS)**
```
Header: 12.5% height (background #2A4E80)
Content: 87.5% height
├── Left Panel: 25% width (background #285A96)
│   ├── Upper Half: 50% height (empty)
│   └── Functional: 50% height
│       ├── Dialogue Box: 78% width, ~160px height
│       └── Character: 60% height, bottom-aligned
└── Right Panel: 75% width (background #122032)
    ├── Top Row: 10% height
    ├── Middle Row: 80% height
    │   ├── Problem Board: 50% width (left)
    │   └── Interaction Panel: 50% width (right)
    └── Bottom Row: 10% height
        └── CTA Button: 140×52px, right-aligned
```

#### **3. Responsive Scaling Rules**
```javascript
// ALWAYS use this scaling approach:
const scale = Math.min(window.innerWidth / 1920, window.innerHeight / 1080);
// Apply to .responsive-wrapper with transform: scale(scale)
// NEVER use vw/vh units inside the wrapper
```

#### **4. Component Positioning Rules**
- **Problem Board**: Left half of middle row, centered
- **MCQ Panel**: Right half of middle row, centered
- **Dialogue Box**: 78% width, centered in functional area
- **Character**: Bottom-aligned in functional area
- **CTA Button**: Bottom-right, 140×52px base size

### **🎨 VISUAL DESIGN RULES**

#### **Color Palette (NEVER CHANGE)**
```css
:root {
    --header-bg: #2A4E80;      /* Header background */
    --left-bg: #285A96;        /* Left panel background */
    --right-bg: #122032;       /* Right panel background */
    --dialogue-bg: #fff;       /* Dialogue box background */
    --green: #46A06E;          /* Success/selected states */
    --next-bg: #FFA500;        /* CTA button background */
    --h: #FFD700;              /* Hundreds place color */
    --t: #FF6464;              /* Tens place color */
    --u: #64B4FF;              /* Units place color */
}
```

#### **Typography Rules**
- **Title**: 36px base (scaled)
- **Question**: 22px base (scaled)
- **Body**: 20px base (scaled)
- **Small**: 16px base (scaled)
- **Font Family**: Arial, Helvetica, sans-serif

### **🔧 TECHNICAL RULES**

#### **1. File Structure (CURRENT)**
```
Subtraction_Applet/
├── index.html              ← Main entry point (English)
├── index-id.html           ← Indonesian version
├── src/
│   ├── components/         ← Modular UI Components
│   │   ├── Character.js    ← Character system
│   │   ├── CTAButton.js    ← Button component
│   │   ├── MCQPanel.js     ← Question panel
│   │   └── index.js        ← Component exports
│   ├── core/               ← Core application logic
│   │   ├── app.js          ← Main app initialization
│   │   ├── step-manager.js ← Step progression logic
│   │   ├── audio-manager.js← Sound effects
│   │   ├── languages.js    ← Internationalization
│   │   └── lesson-script.js← Lesson content
│   └── system/             ← System files
│       ├── mini-react.js   ← Lightweight React implementation
│       ├── scaling-system.js← Responsive scaling
│       └── components.js   ← Main component definitions
├── assets/                  ← Media files
├── css/                    ← Stylesheets
└── docs/                   ← Documentation
```

#### **2. JavaScript Module Rules**
- **Load Order**: Must follow exact sequence in index.html
- **Global Scope**: All modules must be available on window object
- **Dependencies**: Utils → Grid → State → Components → App
- **No External Libraries**: Pure vanilla JavaScript only

#### **3. CSS Rules**
- **CSS Variables**: Use for all sizing, colors, spacing
- **Grid Units**: All measurements must use grid-based calculations
- **Animations**: CSS-based with JavaScript control
- **No Flexbox/Grid**: Use absolute positioning for precise control

### **📱 RESPONSIVENESS RULES**

#### **1. Resolution Handling**
- **1920×1080**: Base design (100% scale)
- **1280×720**: Scale down proportionally
- **2560×1440**: Scale up proportionally
- **Mobile/Tablet**: Letterbox with 16:9 center

#### **2. Scaling Behavior**
```css
.responsive-wrapper {
    width: 1920px;
    height: 1080px;
    position: absolute;
    top: 50%;
    left: 50%;
    transform: scale(var(--scaleFactor)) translate(-50%, -50%);
    transform-origin: top left;
}
```

#### **3. Breakpoint Rules**
- **Mobile**: < 300px width
- **Tablet**: 300px - 400px width
- **Desktop**: 400px - 600px width
- **Ultrawide**: > 600px width

### **🎭 ANIMATION RULES**

#### **1. Animation Types**
- **Fade In/Out**: 300ms ease
- **Slide Effects**: 400ms ease
- **Scale Effects**: 300ms ease
- **Bounce Effects**: 600ms ease
- **Highlight Effects**: 1000ms ease

#### **2. Animation Control**
- **Enable/Disable**: Respect APP_CONFIG.ANIMATION_ENABLED
- **Performance**: Use CSS transforms, not layout properties
- **Smooth**: 60fps target, no stuttering

### **🚫 ABSOLUTE NO-NO's**

1. **NEVER use vw/vh units** inside the responsive wrapper
2. **NEVER change the 16:9 aspect ratio**
3. **NEVER modify the color palette**
4. **NEVER change the grid precision (128×72)**
5. **NEVER add external dependencies**
6. **NEVER use Flexbox or CSS Grid** for main layout
7. **NEVER deviate from the exact layout proportions**
8. **NEVER change the file structure or load order**

### **✅ WHAT TO ALWAYS DO**

1. **ALWAYS maintain 16:9 aspect ratio**
2. **ALWAYS use grid-based positioning**
3. **ALWAYS scale proportionally**
4. **ALWAYS use CSS variables for sizing**
5. **ALWAYS test on multiple resolutions**
6. **ALWAYS follow the exact layout contract**
7. **ALWAYS use absolute positioning for components**
8. **ALWAYS maintain the color scheme**

### **🎯 CURRENT STATUS**

**✅ COMPLETED**: The applet is fully functional with:
1. **✅ Perfect scaling** at all resolutions
2. **✅ Exact positioning** of all components
3. **✅ Consistent behavior** across devices
4. **✅ No layout shifts** during scaling
5. **✅ MCQ functionality** working perfectly
6. **✅ Audio integration** complete
7. **✅ Multi-language support** (EN/ID)
8. **✅ Modular component architecture**

### **🔍 DEBUGGING RULES**

1. **Grid Overlay**: Enable for positioning verification
2. **Console Logging**: Use Utils.log for debugging
3. **Resolution Testing**: Test on 1920×1080, 1280×720, 2560×1440
4. **Visual Inspection**: Ensure no cropping or overflow

---

**⚠️ REMEMBER: These rules are SACRED. Any deviation will break the applet's core functionality and visual consistency. ⚠️**

**🎯 GOAL: Create a pixel-perfect, resolution-independent educational applet that maintains exact proportions at all screen sizes.**
