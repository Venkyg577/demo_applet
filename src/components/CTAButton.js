// ====================================
// CTA BUTTON COMPONENT
// ====================================

/**
 * Call-to-Action Button Component
 * Handles button creation, styling, and click events
 */
class CTAButton {
    constructor(container, text, onClick) {
        this.container = container;
        this.text = text;
        this.onClick = onClick;
        this.disabled = false;
        this.elements = {};

        this.render();
    }

    /**
     * Render the button component
     */
    render() {
        this.container.innerHTML = '';

        const button = document.createElement('button');
        button.className = 'next cta-button';
        button.textContent = this.text;
        button.disabled = this.disabled;

        button.addEventListener('click', () => {
            if (!this.disabled && this.onClick) {
                // Play click sound
                if (window.globalAudioManager) {
                    window.globalAudioManager.playClick();
                }
                this.onClick();
            }
        });

        this.container.appendChild(button);
        this.elements.button = button;
    }

    /**
     * Update button text
     * @param {string} text - New button text
     */
    setText(text) {
        this.text = text;
        if (this.elements.button) {
            this.elements.button.textContent = text;
        }
    }

    /**
     * Enable or disable the button
     * @param {boolean} enabled - Whether button should be enabled
     */
    setEnabled(enabled) {
        this.disabled = !enabled;
        if (this.elements.button) {
            this.elements.button.disabled = this.disabled;
        }
    }

    /**
     * Set click callback function
     * @param {Function} callback - Function to call on click
     */
    setOnClick(callback) {
        this.onClick = callback;
    }

    /**
     * Get button element reference
     * @returns {HTMLElement|null} Button element
     */
    getButton() {
        return this.elements.button;
    }

    /**
     * Destroy component and clean up
     */
    destroy() {
        if (this.elements.button) {
            this.elements.button.removeEventListener('click', this.onClick);
            this.elements.button.remove();
        }
        this.elements = {};
        this.onClick = null;
    }
}

// Export to global scope for non-ES6 loading
window.CTAButtonClass = CTAButton;
