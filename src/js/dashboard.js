import { storage } from './storage.js';
import { ui } from './ui.js';
import { utils } from './utils.js';
import { appState, router } from './main.js';

export function initDashboard() {
    document.getElementById('nav-to-profiles').addEventListener('click', () => {
        appState.currentProfileId = null;
        router.navigate('profiles');
    });

    document.getElementById('nav-to-history').addEventListener('click', () => {
        router.navigate('history');
        renderHistoryFilters();
        renderHistoryTable();
    });

    document.getElementById('back-to-dashboard').addEventListener('click', () => {
        router.navigate('dashboard');
        renderDashboard();
    });

    document.getElementById('show-add-record-modal').addEventListener('click', () => {
        showRecordForm();
    });

    document.getElementById('cancel-record-btn').addEventListener('click', () => {
        hideRecordForm();
    });

    document.getElementById('record-form').addEventListener('submit', handleSaveRecord);

    document.getElementById('apply-filters-btn').addEventListener('click', () => {
        renderHistoryTable();
    });
}

export function renderDashboard() {
    const tbody = document.getElementById('payments-tbody');
    const emptyMsg = document.getElementById('dashboard-empty-msg');
    ui.clearElement(tbody);

    const payments = storage.getPayments();
    
    if (payments.length === 0) {
        emptyMsg.textContent = 'Nenhum registro encontrado.';
        return;
    }
    emptyMsg.textContent = '';

    payments.forEach(payment => {
        const tr = document.createElement('tr');
        
        const creator = storage.getProfileById(payment.creatorProfileId);
        const creatorName = creator ? creator.name : 'Desconhecido';

        tr.innerHTML = `
            <td>${payment.establishmentName}</td>
            <td>${payment.cityState}</td>
            <td>${utils.formatCurrency(payment.totalReceived)}</td>
            <td>${utils.abbreviateName(payment.workerName)}</td>
            <td>${utils.formatCurrency(payment.amountTransferred)}</td>
            <td>${utils.formatDate(payment.paymentDate)}</td>
            <td>${creatorName}</td>
            <td>
                <button class="edit-btn" data-id="${payment.id}">Editar</button>
                <button class="delete-btn" data-id="${payment.id}">Excluir</button>
            </td>
        `;
        tbody.appendChild(tr);
    });

    // Attach event listeners
    tbody.querySelectorAll('.edit-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const id = e.target.getAttribute('data-id');
            editRecord(id);
        });
    });

    tbody.querySelectorAll('.delete-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const id = e.target.getAttribute('data-id');
            if(confirm('Tem certeza que deseja excluir?')) {
                storage.deletePayment(id);
                renderDashboard();
            }
        });
    });
}

function showRecordForm(payment = null) {
    ui.showElement(document.getElementById('record-form'));
    document.getElementById('show-add-record-modal').style.display = 'none';

    if (payment) {
        document.getElementById('record-form-title').textContent = 'Editar Registro';
        document.getElementById('record-id').value = payment.id;
        document.getElementById('record-establishment').value = payment.establishmentName;
        document.getElementById('record-city').value = payment.cityState;
        document.getElementById('record-received').value = payment.totalReceived;
        document.getElementById('record-worker').value = payment.workerName;
        document.getElementById('record-transferred').value = payment.amountTransferred;
        document.getElementById('record-date').value = payment.paymentDate;
    } else {
        document.getElementById('record-form-title').textContent = 'Novo Registro';
        document.getElementById('record-id').value = '';
        document.getElementById('record-form').reset();
    }
}

function hideRecordForm() {
    ui.hideElement(document.getElementById('record-form'));
    document.getElementById('show-add-record-modal').style.display = '';
}

function handleSaveRecord(e) {
    e.preventDefault();
    
    const id = document.getElementById('record-id').value;
    const data = {
        establishmentName: document.getElementById('record-establishment').value,
        cityState: document.getElementById('record-city').value,
        totalReceived: parseFloat(document.getElementById('record-received').value),
        workerName: document.getElementById('record-worker').value,
        amountTransferred: parseFloat(document.getElementById('record-transferred').value),
        paymentDate: document.getElementById('record-date').value
    };

    if (id) {
        storage.updatePayment(id, data);
    } else {
        data.creatorProfileId = appState.currentProfileId;
        storage.addPayment(data);
    }

    hideRecordForm();
    renderDashboard();
}

function editRecord(id) {
    const payments = storage.getPayments();
    const payment = payments.find(p => p.id === id);
    if (payment) {
        showRecordForm(payment);
    }
}

export function renderHistoryFilters() {
    const select = document.getElementById('history-employee-select');
    // Keep first option
    select.innerHTML = '<option value="">Selecione...</option>';
    
    const payments = storage.getPayments();
    const workers = new Set(payments.map(p => p.workerName));
    
    workers.forEach(w => {
        if(w) {
            const opt = document.createElement('option');
            opt.value = w;
            opt.textContent = w;
            select.appendChild(opt);
        }
    });
}

export function renderHistoryTable() {
    const tbody = document.getElementById('history-tbody');
    const emptyMsg = document.getElementById('history-empty-msg');
    ui.clearElement(tbody);

    const worker = document.getElementById('history-employee-select').value;
    const startDateStr = document.getElementById('history-start-date').value;
    const endDateStr = document.getElementById('history-end-date').value;

    let payments = storage.getPayments();

    if (worker) {
        payments = payments.filter(p => p.workerName === worker);
    } else {
        // If no worker selected, maybe show none or all? Spec says "separate view to filter payments by a specific worker".
        // Let's show none if no worker selected for better UX, or all if preferred. Let's show all.
    }

    if (startDateStr) {
        const start = new Date(startDateStr).getTime();
        payments = payments.filter(p => new Date(p.paymentDate).getTime() >= start);
    }
    
    if (endDateStr) {
        const end = new Date(endDateStr).getTime();
        payments = payments.filter(p => new Date(p.paymentDate).getTime() <= end);
    }

    if (payments.length === 0) {
        emptyMsg.textContent = 'Nenhum pagamento encontrado para este filtro.';
        return;
    }
    emptyMsg.textContent = '';

    payments.forEach(payment => {
        const tr = document.createElement('tr');
        tr.innerHTML = `
            <td>${payment.establishmentName}</td>
            <td>${payment.cityState}</td>
            <td>${utils.formatCurrency(payment.totalReceived)}</td>
            <td>${utils.abbreviateName(payment.workerName)}</td>
            <td>${utils.formatCurrency(payment.amountTransferred)}</td>
            <td>${utils.formatDate(payment.paymentDate)}</td>
        `;
        tbody.appendChild(tr);
    });
}
