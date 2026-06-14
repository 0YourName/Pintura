import { ui } from './ui.js';
import { initProfiles, renderProfilesList } from './profiles.js';
import { initDashboard, renderDashboard } from './dashboard.js';
import { storage } from './storage.js';

export const appState = {
    currentProfileId: null
};

export const router = {
    views: {
        profiles: document.getElementById('profiles-view'),
        dashboard: document.getElementById('dashboard-view'),
        history: document.getElementById('history-view')
    },
    navigate(viewName) {
        for (const key in this.views) {
            ui.hideElement(this.views[key]);
        }
        if (this.views[viewName]) {
            ui.showElement(this.views[viewName]);
        }
        this.updateHeader();
    },
    updateHeader() {
        const infoEl = document.getElementById('header-profile-info');
        if (appState.currentProfileId) {
            const profile = storage.getProfileById(appState.currentProfileId);
            infoEl.textContent = `Perfil Ativo: ${profile ? profile.name : 'Desconhecido'}`;
        } else {
            infoEl.textContent = '';
        }
    }
};

function init() {
    initProfiles();
    initDashboard();

    // Default to profiles view
    router.navigate('profiles');
}

document.addEventListener('DOMContentLoaded', init);
