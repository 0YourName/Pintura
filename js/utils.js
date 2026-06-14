export const utils = {
    abbreviateName(fullName) {
        if (!fullName) return '';
        const parts = fullName.trim().split(/\s+/);
        if (parts.length <= 1) return fullName;

        const prepositions = ['de', 'da', 'do', 'das', 'dos'];
        const first = parts[0];
        let abbreviated = first;

        for (let i = 1; i < parts.length; i++) {
            const part = parts[i];
            if (prepositions.includes(part.toLowerCase())) {
                continue;
            }
            abbreviated += ' ' + part.charAt(0).toUpperCase() + '.';
        }
        return abbreviated;
    },
    formatCurrency(value) {
        return parseFloat(value).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
    },
    formatDate(dateStr) {
        if (!dateStr) return '';
        const [year, month, day] = dateStr.split('-');
        if (!year || !month || !day) return dateStr;
        return `${day}/${month}/${year}`;
    }
};
