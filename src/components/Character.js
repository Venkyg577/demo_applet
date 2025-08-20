// ====================================
// CHARACTER COMPONENT
// ====================================

/**
 * Dialogue Box Component
 * Handles text display and animations
 */
class DialogueBox {
    constructor(container, message) {
        this.container = container;
        this.message = message;
        this.elements = {};
        this.render();
    }

    /**
     * Render the dialogue box
     */
    render() {
        this.container.innerHTML = '';

        const dialogue = document.createElement('div');
        dialogue.className = 'dialogue-box';
        dialogue.textContent = this.message;

        this.container.appendChild(dialogue);
        this.elements.dialogue = dialogue;
    }

    /**
     * Update the dialogue message
     * @param {string} message - New message to display
     */
    updateMessage(message) {
        this.message = message;
        if (this.elements.dialogue) {
            this.elements.dialogue.textContent = message;
        }
    }

    /**
     * Animate the dialogue box with fade effect
     */
    animate() {
        if (this.elements.dialogue) {
            this.elements.dialogue.style.animation = 'none';
            setTimeout(() => {
                this.elements.dialogue.style.animation = 'dialogueFade 0.5s ease';
            }, 10);
        }
    }

    /**
     * Get dialogue element reference
     * @returns {HTMLElement|null} Dialogue element
     */
    getDialogue() {
        return this.elements.dialogue;
    }

    /**
     * Destroy component and clean up
     */
    destroy() {
        if (this.elements.dialogue) {
            this.elements.dialogue.remove();
        }
        this.elements = {};
    }
}

/**
 * Character Image Component
 * Handles character image display and updates
 */
class CharacterImage {
    constructor(container, imageSrc, altText = 'Character') {
        this.container = container;
        this.imageSrc = imageSrc;
        this.altText = altText;
        this.elements = {};
        this.render();
    }

    /**
     * Render the character image
     */
    render() {
        this.container.innerHTML = '';

        const character = document.createElement('img');
        character.className = 'character-image';
        character.src = this.imageSrc;
        character.alt = this.altText;

        this.container.appendChild(character);
        this.elements.character = character;
    }

    /**
     * Change the character image
     * @param {string} newSrc - New image source
     */
    changeImage(newSrc) {
        this.imageSrc = newSrc;
        if (this.elements.character) {
            this.elements.character.src = newSrc;
        }
    }

    /**
     * Get character element reference
     * @returns {HTMLElement|null} Character image element
     */
    getCharacter() {
        return this.elements.character;
    }

    /**
     * Destroy component and clean up
     */
    destroy() {
        if (this.elements.character) {
            this.elements.character.remove();
        }
        this.elements = {};
    }
}

/**
 * Main Character Component
 * Combines DialogueBox and CharacterImage for complete character functionality
 */
class Character {
    constructor(container, options = {}) {
        this.container = container;
        this.options = {
            imageSrc: options.imageSrc || 'assets/character.png',
            altText: options.altText || 'Character',
            initialMessage: options.initialMessage || '',
            showDialogue: options.showDialogue !== false,
            showImage: options.showImage !== false
        };

        this.dialogueBox = null;
        this.characterImage = null;
        this.elements = {};

        this.render();
    }

    /**
     * Render the complete character component
     */
    render() {
        this.container.innerHTML = '';

        // Create main character container
        const characterContainer = document.createElement('div');
        characterContainer.className = 'character-container';
        characterContainer.style.cssText = `
            display: flex;
            flex-direction: column;
            align-items: center;
            gap: 20px;
        `;

        // Create character image if enabled
        if (this.options.showImage) {
            const imageContainer = document.createElement('div');
            imageContainer.className = 'character-image-container';
            this.characterImage = new CharacterImage(imageContainer, this.options.imageSrc, this.options.altText);
            characterContainer.appendChild(imageContainer);
        }

        // Create dialogue box if enabled
        if (this.options.showDialogue && this.options.initialMessage) {
            const dialogueContainer = document.createElement('div');
            dialogueContainer.className = 'character-dialogue-container';
            this.dialogueBox = new DialogueBox(dialogueContainer, this.options.initialMessage);
            characterContainer.appendChild(dialogueContainer);
        }

        this.container.appendChild(characterContainer);
        this.elements.container = characterContainer;
    }

    /**
     * Update the character's dialogue message
     * @param {string} message - New message to display
     */
    updateMessage(message) {
        if (this.dialogueBox) {
            this.dialogueBox.updateMessage(message);
        } else if (this.options.showDialogue) {
            // Create dialogue box if it doesn't exist
            const dialogueContainer = document.createElement('div');
            dialogueContainer.className = 'character-dialogue-container';
            this.dialogueBox = new DialogueBox(dialogueContainer, message);
            this.elements.container.appendChild(dialogueContainer);
        }
    }

    /**
     * Change the character's image
     * @param {string} newSrc - New image source
     */
    changeImage(newSrc) {
        if (this.characterImage) {
            this.characterImage.changeImage(newSrc);
        } else if (this.options.showImage) {
            // Create character image if it doesn't exist
            const imageContainer = document.createElement('div');
            imageContainer.className = 'character-image-container';
            this.characterImage = new CharacterImage(imageContainer, newSrc, this.options.altText);
            this.elements.container.insertBefore(imageContainer, this.elements.container.firstChild);
        }
    }

    /**
     * Animate the dialogue box
     */
    animateDialogue() {
        if (this.dialogueBox) {
            this.dialogueBox.animate();
        }
    }

    /**
     * Show or hide the dialogue box
     * @param {boolean} show - Whether to show the dialogue box
     */
    setDialogueVisible(show) {
        if (this.dialogueBox && this.dialogueBox.getDialogue()) {
            this.dialogueBox.getDialogue().style.display = show ? 'block' : 'none';
        }
    }

    /**
     * Show or hide the character image
     * @param {boolean} show - Whether to show the character image
     */
    setImageVisible(show) {
        if (this.characterImage && this.characterImage.getCharacter()) {
            this.characterImage.getCharacter().style.display = show ? 'block' : 'none';
        }
    }

    /**
     * Get dialogue box reference
     * @returns {DialogueBox|null} Dialogue box instance
     */
    getDialogueBox() {
        return this.dialogueBox;
    }

    /**
     * Get character image reference
     * @returns {CharacterImage|null} Character image instance
     */
    getCharacterImage() {
        return this.characterImage;
    }

    /**
     * Destroy component and clean up
     */
    destroy() {
        if (this.dialogueBox) {
            this.dialogueBox.destroy();
        }
        if (this.characterImage) {
            this.characterImage.destroy();
        }
        if (this.elements.container) {
            this.elements.container.remove();
        }
        this.elements = {};
        this.dialogueBox = null;
        this.characterImage = null;
    }
}

// Export to global scope for non-ES6 loading
window.CharacterClass = Character;
window.DialogueBoxClass = DialogueBox;
window.CharacterImageClass = CharacterImage;
