export const ui = {
    clearElement(element) {
        while (element.firstChild) {
            element.removeChild(element.firstChild);
        }
    },
    createElement(tag, attributes = {}, textContent = '') {
        const el = document.createElement(tag);
        for (const key in attributes) {
            if (key === 'className') {
                el.className = attributes[key];
            } else {
                el.setAttribute(key, attributes[key]);
            }
        }
        if (textContent) {
            el.textContent = textContent;
        }
        return el;
    },
    showElement(element) {
        if (element) element.style.display = '';
    },
    hideElement(element) {
        if (element) element.style.display = 'none';
    }
};
