// ====================================
// LANGUAGE SUPPORT FOR SUBTRACTION APPLET
// ====================================

// Language definitions
const LANGUAGES = {
    en: {
        // Step 0 translations
        'introWelcome': 'We have a subtraction challenge! Let\'s solve it!',
        'rtolHint': 'We always start subtracting from right to left.',
        'whichPlaceFirst': 'We always start subtracting from right to left.',
        'hundreds': 'Hundreds',
        'tens': 'Tens',
        'units': 'Units',
        'rtolAffirm': 'You are right – we go from right to left!',
        'incorrectTryAgain': 'No, that\'s not right! Try again.',
        'tapMinusUnits': 'Tap on the "minus" sign to subtract the numbers in the <strong>units</strong> place!',
        
        // MCQ step translations
        'cantTake9From3': 'We can\'t take 9 away from 3. What should we do next?',
        'writeZeroMoveOn': 'Write zero and move on',
        'borrowFromTens': 'Borrow from the tens place',
        'swapDigits': 'Swap 3 and 9',
        
        // MCQ option translations
        'opt1': '1',
        'opt2': '2',
        'opt3': '3',
        'opt4': '4',
        
        // Tens borrowing step translations
        'tapTensToBorrow': 'We need to borrow from the <strong>tens</strong> place!',
        'tensIsZero': 'We can\'t borrow from 0. Which place do we borrow from now?',
        
        // Hundreds borrowing step translations
        'tapHundredsToBorrow': 'Let\'s go to the <strong>hundreds</strong> place to borrow!',
        'splitHundreds': 'In order to borrow 1, we need to split 5 as <strong>4 + 1</strong>.',
        'tensBecomesQuestion': 'After borrowing from the hundreds place, the number at tens place becomes:',
        'tensBecomes': 'After borrowing from the hundreds place, the number at tens place becomes:',
        'opt4': '4',
        'opt10': '10', 
        'opt40': '40',
        
        // Tens borrowing step translations
        'borrowFromTensPlace': 'Now we have enough to borrow from the <strong>tens</strong> place!',
        'splitTens': 'In order to borrow 1, we need to split 10 as <strong>9 + 1</strong>.',
        
        // Units becomes MCQ translations
        'unitsBecomes': 'After borrowing from the tens place, the number at units place becomes:',
        'opt9': '9',
        'opt13': '13',
        
        // Final subtraction step translations
        'tapMinusUnitsNowSubtract': 'Ah! Looks like now we can subtract the <strong>units</strong> place!',
        
        // Computation MCQ translations
        'computeU': '13 - 9 =',
        'opt2': '2',
        'opt3': '3',
        
        // Tens place translations
        'tapMinusTens': 'Let\'s now subtract the <strong>tens</strong> place.',
        'computeT': '9 - 8 =',
        'opt1': '1',
        
        // Hundreds place translations
        'tapMinusHundreds': 'Let\'s now subtract the <strong>hundreds</strong> place.',
        'computeH': '4 - 2 =',
        
        // Final step translations
        'finalCongrats': 'Yes! You have completed the subtraction! That\'s your final answer!',
        'tryNew': 'Click on Try New for the next subtraction challenge.',
        
        // Feedback translations
        'wrongZero3minus9': 'No, that\'s not right, 3 - 9 is not 0! Try again.',
        'wrongSwapDigits': 'No, if we swap, the original numbers will change. Try again.',
        'cantBorrowFromZero': 'No, tens digit is 0, we can\'t borrow! Try again.',
        'borrowForUnitsNotFromUnits': 'No, we have to borrow for units place, not from units place. Try again.',
        
        // UI Messages
        'clickNextToContinue': 'Click Next to continue',
        'clickOnNextToProceed': 'Click on Next to proceed.',
        'tapOnHighlightedElement': 'Tap on the highlighted element',
        'followInstructions': 'Follow the instructions',
        'tryAgain': 'Try again!',
        'correct': 'Correct!',
        'good': 'Good!',
        'tapMinusSignToSubtract': 'Tap on the "minus" sign to subtract!',
        'tapDigitAtTensPlaceToBorrow': 'Tap on the digit at the tens place to borrow!',
        'tapDigitAtHundredsPlaceToBorrow': 'Tap on the digit at the hundreds place to borrow!',
        
        // App Title and Navigation
        'appTitle': 'Short Stacking Method',
        'nextButton': 'Next',
        'tryNewButton': 'Try New',
        
        // MCQ Messages
        'selectAnAnswer': 'Select an answer',
        'feedbackWillAppear': 'Feedback will appear here',
        
        // Feedback Messages
        'borrowFromNextPlace': 'Yes, we borrow from the next place.',
        'borrowFromNextPlaceLeft': 'Yes, we borrow from the next place to the left.',
        'notRightTryAgain': 'No, that\'s not right! Try again.',
        'incorrectTryAgain': 'No, that\'s incorrect. Try again.',
        'exactlyCorrect': 'Exactly! You are correct!',
        'hundredsToTens': 'Yes, 1 Hundreds = 10 Tens.',
        'tensToUnits': 'Yes, 1 Tens = 10 Units. 3 Units + 10 Units = 13 Units',
        
        // Mathematical Terms
        'minusSign': 'minus'
    },
    
    id: {
        // Step 0 translations
        'introWelcome': 'Kami memiliki tantangan pengurangan! Mari kita selesaikan!',
        'rtolHint': 'Kami selalu mulai mengurangi dari kanan ke kiri.',
        'whichPlaceFirst': 'Kami selalu mulai mengurangi dari kanan ke kiri.',
        'hundreds': 'Ratusan',
        'tens': 'Puluhan',
        'units': 'Satuan',
        'rtolAffirm': 'Anda benar – kami pergi dari kanan ke kiri!',
        'incorrectTryAgain': 'Tidak, itu tidak benar! Coba lagi.',
        'tapMinusUnits': 'Ketuk pada tanda "minus" untuk mengurangi angka di tempat <strong>satuan</strong>!',
        
        // MCQ step translations
        'cantTake9From3': 'Kami tidak bisa mengambil 9 dari 3. Apa yang harus kita lakukan selanjutnya?',
        'writeZeroMoveOn': 'Tulis nol dan lanjutkan',
        'borrowFromTens': 'Pinjam dari tempat puluhan',
        'swapDigits': 'Swap 3 dan 9',
        
        // MCQ option translations
        'opt1': '1',
        'opt2': '2',
        'opt3': '3',
        'opt4': '4',
        
        // Tens borrowing step translations
        'tapTensToBorrow': 'Kami perlu meminjam dari tempat <strong>puluhan</strong>!',
        'tensIsZero': 'Kami tidak bisa meminjam dari 0. Dari tempat mana kita meminjam sekarang?',
        
        // Hundreds borrowing step translations
        'tapHundredsToBorrow': 'Mari kita pergi ke tempat <strong>ratusan</strong> untuk meminjam!',
        'splitHundreds': 'Untuk meminjam 1, kita perlu membagi 5 menjadi <strong>4 + 1</strong>.',
        'tensBecomesQuestion': 'Setelah meminjam dari tempat ratusan, angka di tempat puluhan menjadi:',
        'tensBecomes': 'Setelah meminjam dari tempat ratusan, angka di tempat puluhan menjadi:',
        'opt4': '4',
        'opt10': '10', 
        'opt40': '40',
        
        // Tens borrowing step translations
        'borrowFromTensPlace': 'Sekarang kita punya cukup untuk meminjam dari tempat <strong>puluhan</strong>!',
        'splitTens': 'Untuk meminjam 1, kita perlu membagi 10 menjadi <strong>9 + 1</strong>.',
        
        // Units becomes MCQ translations
        'unitsBecomes': 'Setelah meminjam dari tempat puluhan, angka di tempat satuan menjadi:',
        'opt9': '9',
        'opt13': '13',
        
        // Final subtraction step translations
        'tapMinusUnitsNowSubtract': 'Ah! Sepertinya sekarang kita bisa mengurangi tempat <strong>satuan</strong>!',
        
        // Computation MCQ translations
        'computeU': '13 - 9 =',
        'opt2': '2',
        'opt3': '3',
        
        // Tens place translations
        'tapMinusTens': 'Mari kita sekarang mengurangi tempat <strong>puluhan</strong>.',
        'computeT': '9 - 8 =',
        'opt1': '1',
        
        // Hundreds place translations
        'tapMinusHundreds': 'Mari kita sekarang mengurangi tempat <strong>ratusan</strong>.',
        'computeH': '4 - 2 =',
        
        // Final step translations
        'finalCongrats': 'Ya! Anda telah menyelesaikan pengurangan! Itu jawaban akhir Anda!',
        'tryNew': 'Klik pada Coba Baru untuk tantangan pengurangan berikutnya.',
        
        // Feedback translations
        'wrongZero3minus9': 'Tidak, itu tidak benar, 3 - 9 bukan 0! Coba lagi.',
        'wrongSwapDigits': 'Tidak, jika kita menukar, angka asli akan berubah. Coba lagi.',
        'cantBorrowFromZero': 'Tidak, digit puluhan adalah 0, kita tidak bisa meminjam! Coba lagi.',
        'borrowForUnitsNotFromUnits': 'Tidak, kita harus meminjam untuk tempat satuan, bukan dari tempat satuan. Coba lagi.',
        
        // UI Messages
        'clickNextToContinue': 'Klik Berikutnya untuk melanjutkan',
        'clickOnNextToProceed': 'Klik pada Berikutnya untuk melanjutkan.',
        'tapOnHighlightedElement': 'Ketuk pada elemen yang disorot',
        'followInstructions': 'Ikuti petunjuk',
        'tryAgain': 'Coba lagi!',
        'correct': 'Benar!',
        'good': 'Bagus!',
        'tapMinusSignToSubtract': 'Ketuk pada tanda "minus" untuk mengurangi!',
        'tapDigitAtTensPlaceToBorrow': 'Ketuk pada digit di tempat puluhan untuk meminjam!',
        'tapDigitAtHundredsPlaceToBorrow': 'Ketuk pada digit di tempat ratusan untuk meminjam!',
        
        // App Title and Navigation
        'appTitle': 'Metode Short Stacking',
        'nextButton': 'Berikutnya',
        'tryNewButton': 'Coba Baru',
        
        // MCQ Messages
        'selectAnAnswer': 'Pilih jawaban',
        'feedbackWillAppear': 'Umpan balik akan muncul di sini',
        
        // Feedback Messages
        'borrowFromNextPlace': 'Ya, kita meminjam dari tempat berikutnya.',
        'borrowFromNextPlaceLeft': 'Ya, kita meminjam dari tempat berikutnya ke kiri.',
        'notRightTryAgain': 'Tidak, itu tidak benar! Coba lagi.',
        'incorrectTryAgain': 'Tidak, itu tidak benar. Coba lagi.',
        'exactlyCorrect': 'Tepat sekali! Anda benar!',
        'hundredsToTens': 'Ya, 1 Ratusan = 10 Puluhan.',
        'tensToUnits': 'Ya, 1 Puluhan = 10 Satuan. 3 Satuan + 10 Satuan = 13 Satuan',
        
        // Mathematical Terms
        'minusSign': 'minus'
    }
};

// Language detection function
function detectLanguage() {
    // Check HTML lang attribute first
    const htmlLang = document.documentElement.lang || document.documentElement.getAttribute('lang');
    if (htmlLang && LANGUAGES[htmlLang]) {
        return htmlLang;
    }
    
    // Check for lang attribute in body
    const bodyLang = document.body.lang || document.body.getAttribute('lang');
    if (bodyLang && LANGUAGES[bodyLang]) {
        return bodyLang;
    }
    
    // Check for lang attribute in any element
    const langElement = document.querySelector('[lang]');
    if (langElement && LANGUAGES[langElement.lang || langElement.getAttribute('lang')]) {
        const detectedLang = langElement.lang || langElement.getAttribute('lang');
        return detectedLang;
    }
    
    // Default to English if no language detected
    return 'en';
}

// Translation function
function getTranslatedText(key, language = null) {
    const currentLang = language || detectLanguage();
    
    if (!LANGUAGES[currentLang]) {
        return LANGUAGES.en[key] || key;
    }
    
    const translation = LANGUAGES[currentLang][key];
    if (!translation) {
        return LANGUAGES.en[key] || key;
    }
    
    return translation;
}

// Get current language
function getCurrentLanguage() {
    return detectLanguage();
}

// Export for use in other modules
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { LANGUAGES, detectLanguage, getTranslatedText, getCurrentLanguage };
} else {
    window.LANGUAGES = LANGUAGES;
    window.detectLanguage = detectLanguage;
    window.getTranslatedText = getTranslatedText;
    window.getCurrentLanguage = getCurrentLanguage;
}
