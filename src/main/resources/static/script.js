
const API_URL = "/api/students";

const tableBody = document.getElementById("studentTableBody");
const studentModal = document.getElementById("studentModal");
const studentForm = document.getElementById("studentForm");
const searchInput = document.getElementById("searchInput");
const departmentFilter = document.getElementById("departmentFilter");
const messageBox = document.getElementById("message");

let students = [];
let editingStudentId = null;
let messageTimer = null;

// Prevent HTML injection when displaying student information.
function escapeHTML(value) {
    return String(value ?? "").replace(/[&<>"']/g, character => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
    })[character]);
}

// Common API request function.
async function apiRequest(url, options = {}) {
    const response = await fetch(url, {
        ...options,
        headers: {
            "Content-Type": "application/json",
            ...options.headers
        }
    });

    if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));

        const fieldErrors = errorData.fieldErrors
            ? Object.values(errorData.fieldErrors).join(", ")
            : "";

        throw new Error(
            fieldErrors ||
            errorData.message ||
            errorData.error ||
            `Request failed: ${response.status}`
        );
    }

    if (response.status === 204) {
        return null;
    }

    return response.json();
}

// Display success and error messages.
function showMessage(message, type = "success") {
    clearTimeout(messageTimer);

    messageBox.textContent = message;
    messageBox.className = `message ${type}`;

    messageTimer = setTimeout(() => {
        messageBox.className = "message hidden";
    }, 4000);
}

// Load students from Spring Boot backend.
async function loadStudents() {
    tableBody.innerHTML = `
        <tr>
            <td colspan="7" class="empty-state">
                Loading students...
            </td>
        </tr>
    `;

    try {
        students = await apiRequest(API_URL);

        updateDashboard();
        updateDepartmentOptions();
        applyFilters();

    } catch (error) {
        students = [];

        updateDashboard();
        updateDepartmentOptions();

        tableBody.innerHTML = `
            <tr>
                <td colspan="7" class="empty-state">
                    Unable to load students: ${escapeHTML(error.message)}
                </td>
            </tr>
        `;

        showMessage(error.message, "error");
    }
}

// Update dashboard statistics for all four academic years.
function updateDashboard() {
    document.getElementById("totalStudents").textContent = students.length;

    for (let year = 1; year <= 4; year++) {
        const count = students.filter(
            student => Number(student.yearOfStudy) === year
        ).length;

        document.getElementById(`year${year}`).textContent = count;
    }
}

// Generate department options dynamically from database records.
function updateDepartmentOptions() {
    const selectedDepartment = departmentFilter.value;

    const departmentMap = new Map();

    students.forEach(student => {
        const originalName = (student.department || "").trim();

        if (originalName) {
            const normalizedName = originalName.toLowerCase();

            if (!departmentMap.has(normalizedName)) {
                departmentMap.set(normalizedName, originalName);
            }
        }
    });

    const departments = [...departmentMap.entries()]
        .sort((a, b) => a[1].localeCompare(b[1]));

    departmentFilter.innerHTML = "";

    const defaultOption = document.createElement("option");
    defaultOption.value = "";
    defaultOption.textContent = "All Departments";

    departmentFilter.appendChild(defaultOption);

    departments.forEach(([normalizedName, originalName]) => {
        const option = document.createElement("option");

        option.value = normalizedName;
        option.textContent = originalName;

        departmentFilter.appendChild(option);
    });

    if (departmentMap.has(selectedDepartment.toLowerCase())) {
        departmentFilter.value = selectedDepartment.toLowerCase();
    } else {
        departmentFilter.value = "";
    }
}

// Apply search and department filters.
function applyFilters() {
    const searchText = searchInput.value.trim().toLowerCase();
    const selectedDepartment = departmentFilter.value.toLowerCase();

    const filteredStudents = students.filter(student => {
        const matchesName = (student.fullName || "")
            .toLowerCase()
            .includes(searchText);

        const matchesDepartment = !selectedDepartment ||
            (student.department || "").trim().toLowerCase() === selectedDepartment;

        return matchesName && matchesDepartment;
    });

    renderStudents(filteredStudents);
}

// Display student records in the table.
function renderStudents(list) {
    document.getElementById("recordCount").textContent =
        `${list.length} record${list.length === 1 ? "" : "s"}`;

    if (list.length === 0) {
        tableBody.innerHTML = `
            <tr>
                <td colspan="7" class="empty-state">
                    No students found.
                </td>
            </tr>
        `;
        return;
    }

    tableBody.innerHTML = list.map(student => `
        <tr>
            <td>${escapeHTML(student.id)}</td>

            <td class="student-name">
                ${escapeHTML(student.fullName)}
            </td>

            <td>${escapeHTML(student.email)}</td>

            <td>${escapeHTML(student.phoneNumber || "-")}</td>

            <td>${escapeHTML(student.department)}</td>

            <td>
                <span class="year-badge">
                    Year ${escapeHTML(student.yearOfStudy)}
                </span>
            </td>

            <td>
                <button class="action-btn edit-btn"
                    data-action="edit"
                    data-id="${escapeHTML(student.id)}">
                    Edit
                </button>

                <button class="action-btn delete-btn"
                    data-action="delete"
                    data-id="${escapeHTML(student.id)}">
                    Delete
                </button>
            </td>
        </tr>
    `).join("");
}

// Open Add Student modal.
function openAddModal() {
    editingStudentId = null;
    studentForm.reset();

    document.getElementById("modalTitle").textContent = "Add New Student";
    document.getElementById("saveBtn").textContent = "Save Student";

    studentModal.classList.remove("hidden");
}

// Open Edit Student modal.
function openEditModal(student) {
    editingStudentId = student.id;

    document.getElementById("modalTitle").textContent = "Edit Student";
    document.getElementById("saveBtn").textContent = "Update Student";

    document.getElementById("fullName").value = student.fullName;
    document.getElementById("email").value = student.email;
    document.getElementById("phoneNumber").value = student.phoneNumber || "";
    document.getElementById("department").value = student.department;
    document.getElementById("yearOfStudy").value = student.yearOfStudy;

    studentModal.classList.remove("hidden");
}

// Close modal.
function closeModal() {
    studentModal.classList.add("hidden");
    studentForm.reset();
    editingStudentId = null;
}

// Button event listeners.
document.getElementById("addStudentBtn")
    .addEventListener("click", openAddModal);

document.getElementById("closeModalBtn")
    .addEventListener("click", closeModal);

document.getElementById("cancelBtn")
    .addEventListener("click", closeModal);

// Close modal when clicking outside it.
studentModal.addEventListener("click", event => {
    if (event.target === studentModal) {
        closeModal();
    }
});

// Search and department filter events.
searchInput.addEventListener("input", applyFilters);
departmentFilter.addEventListener("change", applyFilters);

// Reset search and filters.
document.getElementById("resetBtn").addEventListener("click", () => {
    searchInput.value = "";
    departmentFilter.value = "";

    applyFilters();
});

// Add and update student form submission.
studentForm.addEventListener("submit", async event => {
    event.preventDefault();

    const student = {
        fullName: document.getElementById("fullName").value.trim(),
        email: document.getElementById("email").value.trim(),
        phoneNumber: document.getElementById("phoneNumber").value.trim(),
        department: document.getElementById("department").value.trim(),
        yearOfStudy: Number(document.getElementById("yearOfStudy").value)
    };

    if (
        !student.fullName ||
        !student.email ||
        !student.department ||
        !Number.isInteger(student.yearOfStudy) ||
        student.yearOfStudy < 1 ||
        student.yearOfStudy > 4
    ) {
        showMessage("Please enter valid student information.", "error");
        return;
    }

    const saveButton = document.getElementById("saveBtn");
    saveButton.disabled = true;

    try {
        if (editingStudentId !== null) {
            await apiRequest(`${API_URL}/${editingStudentId}`, {
                method: "PUT",
                body: JSON.stringify(student)
            });

            closeModal();
            await loadStudents();

            showMessage("Student updated successfully!");

        } else {
            await apiRequest(API_URL, {
                method: "POST",
                body: JSON.stringify(student)
            });

            closeModal();
            await loadStudents();

            showMessage("Student added successfully!");
        }

    } catch (error) {
        showMessage(error.message, "error");

    } finally {
        saveButton.disabled = false;
    }
});

// Handle Edit and Delete actions.
tableBody.addEventListener("click", async event => {
    const button = event.target.closest("button[data-action]");

    if (!button) return;

    const studentId = Number(button.dataset.id);
    const action = button.dataset.action;

    const student = students.find(item => item.id === studentId);

    if (!student) return;

    if (action === "edit") {
        openEditModal(student);
        return;
    }

    if (action === "delete") {
        const confirmed = confirm(
            `Are you sure you want to delete ${student.fullName}?`
        );

        if (!confirmed) return;

        button.disabled = true;

        try {
            await apiRequest(`${API_URL}/${studentId}`, {
                method: "DELETE"
            });

            await loadStudents();

            showMessage("Student deleted successfully!");

        } catch (error) {
            showMessage(error.message, "error");
            button.disabled = false;
        }
    }
});

// Start the application by loading database records.
loadStudents();
