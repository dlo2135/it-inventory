
let departments = JSON.parse(localStorage.getItem("departments")) || [];

/* =========================
   SAVE DATA
========================= */
function save() {
    localStorage.setItem("departments", JSON.stringify(departments));
}

/* =========================
   INIT
========================= */
renderDepartments();

/* =========================
   ADD DEPARTMENT
========================= */
function addDepartment() {
    let name = document.getElementById("deptName").value;

    if (!name.trim()) return;

    departments.push({
        name,
        pcs: [],
        printers: []
    });

    document.getElementById("deptName").value = "";

    save();
    renderDepartments();
}

/* =========================
   RENDER DEPARTMENTS
========================= */
function renderDepartments() {

    let list = document.getElementById("deptList");
    if (!list) return;
    list.innerHTML = "";

    departments.forEach((dept, index) => {

        list.innerHTML += `
            <div class="card">

                <h3 style="cursor:pointer; color:blue;"
                    onclick="openDepartment(${index})">
                    ${dept.name}
                </h3>

                <button onclick="deleteDepartment(${index})">
                    Delete Department
                </button>

            </div>
        `;
    });

    updateDashboard();
}

/* =========================
   OPEN DEPARTMENT PAGE
========================= */
function openDepartment(index) {
    localStorage.setItem("currentDept", index);
    window.location.href = "department.html";
}

/* =========================
   DELETE DEPARTMENT
========================= */
function deleteDepartment(index) {
    if (confirm("Delete this department?")) {
        departments.splice(index, 1);
        save();
        renderDepartments();
    }
}

/* =========================
   DASHBOARD
========================= */
function updateDashboard() {

    let totalDepartments = departments.length;
    let totalPCs = 0;
    let totalPrinters = 0;

    departments.forEach(dept => {
        totalPCs += dept.pcs.length;
        totalPrinters += dept.printers.length;
    });

    document.getElementById("totalDepartments").innerText =
        "Departments: " + totalDepartments;

    document.getElementById("totalPCs").innerText =
        "Total PCs: " + totalPCs;

    document.getElementById("totalPrinters").innerText =
        "Total Printers: " + totalPrinters;
}

/* =========================
   EXPORT TO EXCEL (CSV)
========================= */
function exportToCSV() {

    let rows = [];
    rows.push(["Department", "Type", "Name", "IP Address", "MAC Address"]);

    departments.forEach(dept => {

        dept.pcs.forEach(pc => {
            rows.push([
                dept.name,
                "PC",
                pc.name,
                pc.ip || "",
                pc.mac || ""
            ]);
        });

        dept.printers.forEach(pr => {
            rows.push([
                dept.name,
                "Printer",
                pr.name,
                pr.ip || "",
                pr.mac || ""
            ]);
        });

    });

    let csv = "";

    rows.forEach(row => {
        csv += row.join(",") + "\n";
    });

    let blob = new Blob([csv], { type: "text/csv" });
    let url = URL.createObjectURL(blob);

    let a = document.createElement("a");
    a.href = url;
    a.download = "IT_Inventory.csv";
    a.click();

    URL.revokeObjectURL(url);
}

function exportToPDF() {
    window.print();
}

/* =========================
   LOGOUT
========================= */
function logout() {
    localStorage.removeItem("loggedIn");
    window.location.href = "login.html";
}