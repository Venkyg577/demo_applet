// ====================================
// SIMPLIFIED AUDIO MANAGER
// Handles sound effects with minimal complexity
// ====================================

class SimpleAudio {
    // Play click sound for interactive elements
    static click() {
        new Audio('assets/click.mp3').play().catch(() => {});
    }

    // Play correct answer sound
    static correct() {
        new Audio('assets/correct.mp3').play().catch(() => {});
    }

    // Play wrong answer sound
    static wrong() {
        new Audio('assets/wrong.mp3').play().catch(() => {});
    }
}

// Create global instance for backward compatibility
window.globalAudioManager = {
    playClick: () => SimpleAudio.click(),
    playCorrect: () => SimpleAudio.correct(),
    playWrong: () => SimpleAudio.wrong()
};

// Export for use in other modules
if (typeof module !== 'undefined' && module.exports) {
    module.exports = SimpleAudio;
}
