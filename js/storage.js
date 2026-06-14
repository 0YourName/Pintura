const PROFILES_KEY = 'pintura_profiles';
const PAYMENTS_KEY = 'pintura_payments';

export const storage = {
    // --- PROFILES ---
    getProfiles() {
        const data = localStorage.getItem(PROFILES_KEY);
        if (!data) return [];
        try {
            return JSON.parse(data);
        } catch (e) {
            return [];
        }
    },
    saveProfiles(profiles) {
        localStorage.setItem(PROFILES_KEY, JSON.stringify(profiles));
    },
    addProfile(name) {
        const profiles = this.getProfiles();
        if (profiles.length >= 5) {
            throw new Error('Maximum of 5 profiles reached.');
        }
        const newProfile = {
            id: Date.now().toString(),
            name: name
        };
        profiles.push(newProfile);
        this.saveProfiles(profiles);
        return newProfile;
    },
    getProfileById(id) {
        return this.getProfiles().find(p => p.id === id);
    },

    // --- PAYMENTS ---
    getPayments() {
        const data = localStorage.getItem(PAYMENTS_KEY);
        if (!data) return [];
        try {
            return JSON.parse(data);
        } catch (e) {
            return [];
        }
    },
    savePayments(payments) {
        localStorage.setItem(PAYMENTS_KEY, JSON.stringify(payments));
    },
    addPayment(paymentData) {
        const payments = this.getPayments();
        const newPayment = {
            id: 'p-' + Date.now().toString(),
            ...paymentData
        };
        payments.push(newPayment);
        this.savePayments(payments);
        return newPayment;
    },
    updatePayment(id, updatedData) {
        const payments = this.getPayments();
        const index = payments.findIndex(p => p.id === id);
        if (index !== -1) {
            payments[index] = { ...payments[index], ...updatedData };
            this.savePayments(payments);
            return payments[index];
        }
        throw new Error('Payment not found');
    },
    deletePayment(id) {
        let payments = this.getPayments();
        payments = payments.filter(p => p.id !== id);
        this.savePayments(payments);
    }
};
