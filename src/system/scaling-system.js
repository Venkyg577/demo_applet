// ====================================
// SCALING SYSTEM - EXACT 16:9 RESPONSIVE SCALING
// Implements the fixed-canvas + uniform transform approach
// ====================================

class ScalingSystem {
    constructor() {
        this.baseWidth = 1920;
        this.baseHeight = 1080;
        this.currentScale = 1;
        this.isInitialized = false;
        
        this.init();
    }
    
    init() {
        // Set initial scale
        this.updateScaleFactor();
        
        // Set up event listeners
        window.addEventListener('resize', this.onResize.bind(this));
        window.addEventListener('load', this.onLoad.bind(this));
        
        this.isInitialized = true;

    }
    
    // Compute and apply the scale factor
    updateScaleFactor() {
        const scaleW = window.innerWidth / this.baseWidth;
        const scaleH = window.innerHeight / this.baseHeight;
        const scale = Math.min(scaleW, scaleH);
        
        // Store current scale
        this.currentScale = scale;
        
        // Apply to CSS variable
        document.documentElement.style.setProperty('--scaleFactor', String(scale));
        

        
        return scale;
    }
    
    // Handle resize events
    onResize() {
        this.updateScaleFactor();
        // If you draw overlays/lines, recompute them here
        // e.g., this.drawAllConnectors();
    }
    
    // Handle load events
    onLoad() {
        this.updateScaleFactor();
        // initUI(); drawAllConnectors();
    }
    
    // Get current scale factor
    getScaleFactor() {
        return this.currentScale;
    }
    
    // Convert screen coordinates to unscaled 1920×1080 coordinates
    // Use this for SVG connectors or any absolute overlay
    convertScreenToUnscaled(screenX, screenY, container = null) {
        const scale = this.currentScale;
        
        if (!container) {
            container = document.querySelector('.responsive-wrapper');
        }
        
        if (!container) {
            console.warn('⚠️ No container found for coordinate conversion');
            return { x: screenX, y: screenY };
        }
        
        const containerRect = container.getBoundingClientRect();
        
        // Convert to unscaled coordinates
        const x = (screenX - containerRect.left) / scale;
        const y = (screenY - containerRect.top) / scale;
        
        return { x, y };
    }
    
    // Convert unscaled coordinates to screen coordinates
    convertUnscaledToScreen(unscaledX, unscaledY, container = null) {
        const scale = this.currentScale;
        
        if (!container) {
            container = document.querySelector('.responsive-wrapper');
        }
        
        if (!container) {
            console.warn('⚠️ No container found for coordinate conversion');
            return { x: unscaledX, y: unscaledY };
        }
        
        const containerRect = container.getBoundingClientRect();
        
        // Convert to screen coordinates
        const x = containerRect.left + (unscaledX * scale);
        const y = containerRect.top + (unscaledY * scale);
        
        return { x, y };
    }
    
    // Draw line between two elements (for SVG connectors)
    drawLineBetween(element1, element2, svgElement) {
        const scale = this.currentScale;
        
        if (!svgElement) {
            console.warn('⚠️ No SVG element provided for line drawing');
            return;
        }
        
        const svgRect = svgElement.getBoundingClientRect();
        const rect1 = element1.getBoundingClientRect();
        const rect2 = element2.getBoundingClientRect();
        
        // Convert to unscaled coordinates
        const x1 = (rect1.left + rect1.width / 2 - svgRect.left) / scale;
        const y1 = (rect1.top + rect1.height / 2 - svgRect.top) / scale;
        const x2 = (rect2.left + rect2.width / 2 - svgRect.left) / scale;
        const y2 = (rect2.top + rect2.height / 2 - svgRect.top) / scale;
        
        // Find or create the line element
        let line = svgElement.querySelector('#connector-line');
        if (!line) {
            line = document.createElementNS('http://www.w3.org/2000/svg', 'line');
            line.setAttribute('id', 'connector-line');
            line.setAttribute('stroke', 'white');
            line.setAttribute('stroke-width', '3');
            svgElement.appendChild(line);
        }
        
        // Set line coordinates
        line.setAttribute('x1', x1);
        line.setAttribute('y1', y1);
        line.setAttribute('x2', x2);
        line.setAttribute('y2', y2);
        

    }
    
    // Get scale information for debugging
    getScaleInfo() {
        return {
            baseWidth: this.baseWidth,
            baseHeight: this.baseHeight,
            currentScale: this.currentScale,
            viewportWidth: window.innerWidth,
            viewportHeight: window.innerHeight,
            scaleW: window.innerWidth / this.baseWidth,
            scaleH: window.innerHeight / this.baseHeight
        };
    }
    
    // Test the scaling system
    testScaling() {
        const info = this.getScaleInfo();
        // Test coordinate conversion
        const testScreen = { x: 100, y: 100 };
        const testUnscaled = this.convertScreenToUnscaled(testScreen.x, testScreen.y);
        const testScreenBack = this.convertUnscaledToScreen(testUnscaled.x, testUnscaled.y);
        
        return info;
    }
}

// Create global instance
const scalingSystem = new ScalingSystem();

// Make available globally
window.ScalingSystem = ScalingSystem;
window.scalingSystem = scalingSystem;

// Export for module systems
if (typeof module !== 'undefined' && module.exports) {
    module.exports = ScalingSystem;
}
