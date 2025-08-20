# 🌍 Language Support for Subtraction Applet

## Overview
The Subtraction Applet now supports both English and Indonesian languages. The language is automatically detected from the HTML `lang` attribute, making it easy to switch between languages without any code changes.

## 🚀 How to Use

### 1. **English Version (Default)**
Use the existing `index.html` file:
```html
<html lang="en">
```

### 2. **Indonesian Version**
Use the new `index-id.html` file:
```html
<html lang="id">
```

### 3. **Custom Language Switching**
Simply change the `lang` attribute in your HTML file:
```html
<!-- For English -->
<html lang="en">

<!-- For Indonesian -->
<html lang="id">
```

## 📁 Files Structure

```
js/
├── languages.js          # 🌍 Centralized language definitions
├── step-manager.js       # 📚 Updated to use language system
├── components.js         # 🔧 Components with language support
└── app.js               # 🎯 Main app with language detection

index.html               # 🇺🇸 English version (lang="en")
index-id.html            # 🇮🇩 Indonesian version (lang="id")
```

## 🔧 How It Works

### **Automatic Language Detection**
The system automatically detects the language from:
1. `<html lang="...">` attribute
2. `<body lang="...">` attribute  
3. Any element with `lang` attribute
4. Falls back to English if no language detected

### **Centralized Translations**
All text content is stored in `js/languages.js`:
```javascript
const LANGUAGES = {
    en: {
        'introWelcome': 'We have a subtraction challenge! Let\'s solve it!',
        'tryNew': 'Click on Try New for the next subtraction challenge.',
        // ... more translations
    },
    id: {
        'introWelcome': 'Kami memiliki tantangan pengurangan! Mari kita selesaikan!',
        'tryNew': 'Klik pada Coba Baru untuk tantangan pengurangan berikutnya.',
        // ... more translations
    }
};
```

### **Easy Translation Access**
Components use the global translation function:
```javascript
// Get translated text automatically based on HTML lang attribute
const message = window.getTranslatedText('tryNew');
```

## 🎯 Benefits

✅ **No Code Changes Needed** - Just change HTML lang attribute  
✅ **Automatic Detection** - Language is detected automatically  
✅ **Centralized Management** - All translations in one file  
✅ **Easy Maintenance** - Add new languages or update existing ones  
✅ **Fallback Support** - Gracefully handles missing translations  
✅ **Offline Ready** - No external dependencies  

## 🔄 Adding New Languages

To add a new language (e.g., Filipino):

1. **Add language to `js/languages.js`:**
```javascript
const LANGUAGES = {
    en: { /* English translations */ },
    id: { /* Indonesian translations */ },
    fil: { /* Filipino translations */ }
};
```

2. **Create HTML file with lang attribute:**
```html
<html lang="fil">
    <!-- Your app content -->
</html>
```

3. **That's it!** The app will automatically use Filipino translations.

## 🧪 Testing

### **Test English Version:**
```bash
# Open index.html in browser
# Should display all text in English
```

### **Test Indonesian Version:**
```bash
# Open index-id.html in browser  
# Should display all text in Indonesian
```

### **Console Logging:**
Check browser console for language detection messages:
```
🌍 Language detected from HTML: en
🌍 Language detected from HTML: id
```

## 📝 Translation Keys

The system uses consistent translation keys across all components:

- **Step Instructions**: `introWelcome`, `rtolHint`, `whichPlaceFirst`
- **UI Messages**: `clickNextToContinue`, `tryAgain`, `correct`
- **Feedback**: `good`, `incorrectTryAgain`, `followInstructions`
- **Place Values**: `hundreds`, `tens`, `units`
- **Actions**: `tapMinusUnits`, `borrowFromTens`, `splitHundreds`

## 🚨 Troubleshooting

### **Language Not Detected**
- Ensure HTML has `lang` attribute: `<html lang="en">`
- Check browser console for language detection messages
- Verify `js/languages.js` is loaded before other scripts

### **Missing Translations**
- Check `js/languages.js` for missing keys
- Console will show warnings for missing translations
- System falls back to English for missing keys

### **Script Loading Order**
Ensure scripts load in this order:
1. `js/languages.js` (Language system)
2. `js/step-manager.js` (Uses language system)
3. `js/components.js` (Uses language system)
4. `js/app.js` (Main app)

## 🎉 Summary

The new language system provides:
- **Simple Setup**: Just change HTML lang attribute
- **Automatic Detection**: No manual language switching needed
- **Easy Maintenance**: All translations in one place
- **Scalable**: Easy to add new languages
- **Robust**: Fallback support and error handling

**To switch languages, simply change `<html lang="en">` to `<html lang="id">` and the entire applet will automatically display in Indonesian!**
