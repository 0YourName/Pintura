import { storage } from './storage.js';
import { ui } from './ui.js';
import { appState, router } from './main.js';

export function initProfiles() {
    // T010: Implement initialization logic in src/js/storage.js to create default "Marcos" profile if empty
    let profiles = storage.getProfiles();
    if (profiles.length === 0) {
        storage.addProfile('Marcos');
    }

    const form = document.getElementById('create-profile-form');
    form.addEventListener('submit', handleCreateProfile);

    renderProfilesList();
}

export function renderProfilesList() {
    const listEl = document.getElementById('profiles-list');
    ui.clearElement(listEl);

    const profiles = storage.getProfiles();
    
    profiles.forEach(profile => {
        const btn = ui.createElement('button', { className: 'profile-btn' }, profile.name);
        btn.addEventListener('click', () => {
            appState.currentProfileId = profile.id;
            // Transition to dashboard
            router.navigate('dashboard');
            // Assuming dashboard.js exports a function to refresh its data
            import('./dashboard.js').then(module => module.renderDashboard());
        });
        listEl.appendChild(btn);
    });
}

function handleCreateProfile(e) {
    e.preventDefault();
    const input = document.getElementById('new-profile-name');
    const errorMsg = document.getElementById('profile-error-message');
    const name = input.value.trim();
    
    if (!name) return;

    try {
        storage.addProfile(name);
        input.value = '';
        errorMsg.textContent = '';
        renderProfilesList();
    } catch (err) {
        errorMsg.textContent = err.message;
    }
}
