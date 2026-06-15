// department.js - Department page behaviors

let currentDeptIndex = parseInt(localStorage.getItem("currentDept"), 10);
let selectedDevice = null;
let selectedType = null;
let selectedDeviceIndex = null;

function saveDepartments() {
    localStorage.setItem('departments', JSON.stringify(departments));
}

function loadDepartmentPage() {
    const dept = departments[currentDeptIndex];
    if (!dept) {
        document.body.innerHTML = '<h2>No Department Found</h2>';
        return;
    }

    const title = document.getElementById('deptTitle');
    if (title) title.innerText = dept.name;

    renderDevices();
}

function addPC() {
    const input = document.getElementById('pcInput');
    if (!input || !input.value.trim()) return;

    const dept = departments[currentDeptIndex];
    dept.pcs.push({ name: input.value.trim(), ip: '', mac: '', history: [] });
    input.value = '';

    saveDepartments();
    renderDevices();
}

function addPrinter() {
    const input = document.getElementById('printerInput');
    if (!input || !input.value.trim()) return;

    const dept = departments[currentDeptIndex];
    dept.printers.push({ name: input.value.trim(), ip: '', mac: '', history: [] });
    input.value = '';

    saveDepartments();
    renderDevices();
}

function renderDevices() {
    const dept = departments[currentDeptIndex];
    const list = document.getElementById('deviceList');
    if (!dept || !list) return;

    list.innerHTML = '';

    dept.pcs.forEach((pc, i) => {
        const el = document.createElement('div');
        el.className = 'subcard';
        el.textContent = '🖥 ' + pc.name;
        el.onclick = () => openDevice('pc', i);
        list.appendChild(el);
    });

    dept.printers.forEach((pr, i) => {
        const el = document.createElement('div');
        el.className = 'subcard';
        el.textContent = '🖨 ' + pr.name;
        el.onclick = () => openDevice('printer', i);
        list.appendChild(el);
    });
}

function openDevice(type, index) {
    const dept = departments[currentDeptIndex];
    selectedType = type;
    selectedDeviceIndex = index;
    selectedDevice = (type === 'pc') ? dept.pcs[index] : dept.printers[index];
    showDevicePanel();
}

function showDevicePanel() {
    const panel = document.getElementById('devicePanel');
    if (!panel || !selectedDevice) return;

    const deptName = departments[currentDeptIndex].name;
    const historyHtml = selectedDevice.history.length
        ? selectedDevice.history.map(h => `<div class="subcard">${h}</div>`).join('')
        : '<div class="subcard">No trouble history yet.</div>';

    panel.innerHTML = `
        <div class="card device-detail-card">
            <div class="detail-header">
                <div>
                    <h3>${selectedDevice.name}</h3>
                    <p class="meta">${selectedType.toUpperCase()} • ${deptName}</p>
                </div>
                <div class="detail-actions">
                    <button class="secondary no-print" onclick="closeDevicePanel()">Back to Devices</button>
                    <button class="secondary no-print" onclick="exportDevicePDF()">Export to PDF</button>
                </div>
            </div>

            <div class="detail-fields">
                <label>IP Address</label>
                <input id="ipInput" placeholder="IP Address" value="${selectedDevice.ip || ''}">
                <label>MAC Address</label>
                <input id="macInput" placeholder="MAC Address" value="${selectedDevice.mac || ''}">
                <label>Trouble History</label>
                <input id="historyInput" placeholder="Add Trouble History">
                <button onclick="saveDevice()">Save Changes</button>
            </div>

            <hr>
            <div class="history-section">
                <b>History:</b>
                ${historyHtml}
            </div>
        </div>
    `;
}

function saveDevice() {
    if (!selectedDevice) return;
    const ip = document.getElementById('ipInput')?.value || '';
    const mac = document.getElementById('macInput')?.value || '';
    const historyText = document.getElementById('historyInput')?.value || '';

    selectedDevice.ip = ip;
    selectedDevice.mac = mac;
    if (historyText.trim()) selectedDevice.history.push(historyText.trim());

    saveDepartments();
    renderDevices();
    showDevicePanel();
}

function exportDevicePDF() {
    if (!selectedDevice) return;
    document.body.classList.add('print-preview');
    window.print();
    window.onafterprint = () => {
        document.body.classList.remove('print-preview');
        window.onafterprint = null;
    };
}

function closeDevicePanel() {
    selectedDevice = null;
    selectedType = null;
    selectedDeviceIndex = null;
    const panel = document.getElementById('devicePanel');
    if (panel) panel.innerHTML = '';
}

function goBack() {
    window.location.href = 'index.html';
}

if (window.location.pathname.includes('department.html')) {
    if (typeof departments === 'undefined') {
        departments = JSON.parse(localStorage.getItem('departments')) || [];
    }
    loadDepartmentPage();
}