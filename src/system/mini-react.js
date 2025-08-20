// ====================================
// MINI REACT - Lightweight React-like Implementation
// Provides React.createElement, useState, useEffect for offline use
// ====================================

// Global React-like object
window.React = {};
window.ReactDOM = {};

// Simple state management
class MiniState {
    constructor(initialValue) {
        this.value = initialValue;
        this.listeners = [];
    }
    
    get() {
        return this.value;
    }
    
    set(newValue) {
        this.value = newValue;
        this.listeners.forEach(listener => listener(newValue));
    }
    
    subscribe(listener) {
        this.listeners.push(listener);
        return () => {
            const index = this.listeners.indexOf(listener);
            if (index > -1) {
                this.listeners.splice(index, 1);
            }
        };
    }
}

// Component state storage
const componentStates = new Map();
let currentComponentId = 0;

// React.useState implementation
React.useState = function(initialValue) {
    const componentId = currentComponentId;
    if (!componentStates.has(componentId)) {
        componentStates.set(componentId, new MiniState(initialValue));
    }
    
    const state = componentStates.get(componentId);
    return [state.get(), state.set.bind(state)];
};

// React.useEffect implementation
React.useEffect = function(effect, dependencies) {
    const componentId = currentComponentId;
    
    // Simple effect implementation - runs after render
    setTimeout(() => {
        try {
            effect();
        } catch (error) {
            console.warn('Effect error:', error);
        }
    }, 0);
    
    // Return cleanup function
    return () => {
        // Cleanup logic could go here
    };
};

// React.createElement implementation
React.createElement = function(type, props, ...children) {
    // Handle function components
    if (typeof type === 'function') {
        currentComponentId++;
        const component = type(props, children);
        return component;
    }
    
    // Handle DOM elements
    if (typeof type === 'string') {
        const element = document.createElement(type);
        
        // Set properties
        if (props) {
            Object.keys(props).forEach(key => {
                if (key === 'className') {
                    element.className = props[key];
                } else if (key === 'style' && typeof props[key] === 'object') {
                    Object.assign(element.style, props[key]);
                } else if (key.startsWith('on') && typeof props[key] === 'function') {
                    element.addEventListener(key.toLowerCase().substring(2), props[key]);
                } else if (key !== 'children') {
                    element.setAttribute(key, props[key]);
                }
            });
        }
        
        // Add children
        children.forEach(child => {
            if (typeof child === 'string' || typeof child === 'number') {
                element.appendChild(document.createTextNode(child));
            } else if (child instanceof HTMLElement) {
                element.appendChild(child);
            }
        });
        
        return element;
    }
    
    return null;
};

// ReactDOM.createRoot implementation
ReactDOM.createRoot = function(container) {
    return {
        render: function(element) {
            // Clear container
            container.innerHTML = '';
            
            // Render element
            if (element instanceof HTMLElement) {
                container.appendChild(element);
            } else if (typeof element === 'string') {
                container.textContent = element;
            }
        }
    };
};

// Component wrapper for function components
function createComponent(componentFunction, props, children) {
    try {
        return componentFunction(props, children);
    } catch (error) {
        console.error('Component error:', error);
        return document.createElement('div');
    }
}


