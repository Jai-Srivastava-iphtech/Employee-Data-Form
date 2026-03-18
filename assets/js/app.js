const employees = [];
const employeeFormEl = document.getElementById('employee-form');
const employeeRowsEl = document.getElementById('employeeRows');
const dirSectionEl = document.querySelector('.dir-section');
const submitBtnEl = document.getElementById('submit-btn');
const cancelEditBtnEl = document.getElementById('cancel-edit-btn');
const countEl = document.getElementById('dir-count');
let editingIndex = -1;

function escapeHtml(value) {
  return String(value || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}

function fmtDate(val) {
  if (!val) return null;
  const d = new Date(val);
  return d.toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' });
}

function fmtSalary(val) {
  if (!val) return null;
  return '₹' + Number(val).toLocaleString('en-IN');
}

function getEmployeeFromForm() {
  const fd = new FormData(employeeFormEl);
  const salaryRaw = String(fd.get('salary') || '').trim();
  const codeRaw = String(fd.get('code') || '').trim().toUpperCase();

  return {
    name: String(fd.get('name') || '').trim(),
    code: codeRaw,
    email: String(fd.get('email') || '').trim(),
    phone: String(fd.get('phone') || '').trim(),
    gender: String(fd.get('gender') || '').trim(),
    dept: String(fd.get('dept') || '').trim(),
    desig: String(fd.get('desig') || '').trim(),
    type: String(fd.get('type') || '').trim(),
    mode: String(fd.get('mode') || '').trim(),
    loc: String(fd.get('loc') || '').trim(),
    doj: String(fd.get('doj') || '').trim(),
    salary: salaryRaw ? Number(salaryRaw) : null,
    notes: String(fd.get('notes') || '').trim()
  };
}

function getErrorEl(fieldName) {
  return employeeFormEl.querySelector(`.error-text[data-for="${fieldName}"]`);
}

function setFieldError(fieldName, message) {
  const input = employeeFormEl.elements[fieldName];
  const errorEl = getErrorEl(fieldName);
  if (errorEl) {
    errorEl.textContent = message || '';
  }
  if (input) {
    input.classList.toggle('is-invalid', Boolean(message));
  }
}

function clearAllFieldErrors() {
  Array.from(employeeFormEl.elements).forEach((el) => {
    if (el && el.name) {
      el.classList.remove('is-invalid');
      setFieldError(el.name, '');
    }
  });
}

function getValidationMessage(fieldName, employee) {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (fieldName === 'name') {
    if (!employee.name) return 'Full Name is required.';
    if (employee.name.length < 2) return 'Full Name is too short.';
  }

  if (fieldName === 'code') {
    if (!employee.code) return 'Employee Code is required.';
    if (!/^EMP-\d{4}$/.test(employee.code)) return 'Use format EMP-1001.';
    if (employees.some((e, index) => e.code.toUpperCase() === employee.code.toUpperCase() && index !== editingIndex)) {
      return 'Employee Code already exists.';
    }
  }

  if (fieldName === 'email') {
    if (!employee.email) return 'Work Email is required.';
    if (!emailRegex.test(employee.email)) return 'Enter a valid work email.';
  }

  if (fieldName === 'phone') {
    if (!employee.phone) return 'Phone is required.';
    if (!/^\d{10}$/.test(employee.phone)) return 'Phone must be exactly 10 digits.';
  }

  if (fieldName === 'gender' && !employee.gender) return 'Gender is required.';
  if (fieldName === 'dept' && !employee.dept) return 'Department is required.';
  if (fieldName === 'desig' && !employee.desig) return 'Designation is required.';
  if (fieldName === 'type' && !employee.type) return 'Employment Type is required.';
  if (fieldName === 'mode' && !employee.mode) return 'Work Mode is required.';
  if (fieldName === 'loc' && !employee.loc) return 'Office Location is required.';

  if (fieldName === 'doj') {
    if (!employee.doj) return 'Date of Joining is required.';
    const chosenDate = new Date(employee.doj);
    const today = new Date();
    chosenDate.setHours(0, 0, 0, 0);
    today.setHours(0, 0, 0, 0);
    if (chosenDate > today) return 'Date of Joining cannot be in the future.';
  }

  if (fieldName === 'salary') {
    if (employee.salary === null || Number.isNaN(employee.salary)) return 'Monthly Salary is required.';
    if (employee.salary < 15000 || employee.salary > 500000) return 'Salary must be between 15000 and 500000.';
  }

  if (fieldName === 'notes' && employee.notes.length > 200) {
    return 'Additional Notes cannot exceed 200 characters.';
  }

  return '';
}

function validateField(fieldName) {
  const employee = getEmployeeFromForm();
  const message = getValidationMessage(fieldName, employee);
  setFieldError(fieldName, message);
  return !message;
}

function validateEmployee(employee) {
  const fieldsToValidate = ['name', 'code', 'email', 'phone', 'gender', 'doj', 'dept', 'desig', 'type', 'mode', 'salary', 'loc', 'notes'];
  let isValid = true;

  fieldsToValidate.forEach((fieldName) => {
    const message = getValidationMessage(fieldName, employee);
    setFieldError(fieldName, message);
    if (message) isValid = false;
  });

  return isValid;
}

function displayValue(value) {
  return value ? escapeHtml(value) : '—';
}

function updateStats() {
  countEl.innerHTML = `<strong>${employees.length}</strong> member${employees.length !== 1 ? 's' : ''}`;
}

function renderGrid() {
  updateStats();

  if (!employees.length) {
    employeeRowsEl.innerHTML = `
      <tr class="empty-row">
        <td colspan="14">No employees yet. Fill the form above to add the first record.</td>
      </tr>
    `;
    return;
  }

  employeeRowsEl.innerHTML = employees.map((employee, index) => {
    const typeBadge = employee.type
      ? `<span class="tbl-badge hi">${escapeHtml(employee.type)}</span>`
      : '—';
    const modeBadge = employee.mode
      ? `<span class="tbl-badge">${escapeHtml(employee.mode)}</span>`
      : '—';

    return `<tr>
      <td>${displayValue(employee.name)}</td>
      <td>${displayValue(employee.code)}</td>
      <td>${displayValue(employee.email)}</td>
      <td>${displayValue(employee.phone)}</td>
      <td>${displayValue(employee.gender)}</td>
      <td>${displayValue(employee.dept)}</td>
      <td>${displayValue(employee.desig)}</td>
      <td>${typeBadge}</td>
      <td>${modeBadge}</td>
      <td>${displayValue(employee.loc)}</td>
      <td>${employee.doj ? escapeHtml(fmtDate(employee.doj)) : '—'}</td>
      <td>${employee.salary ? escapeHtml(fmtSalary(employee.salary)) : '—'}</td>
      <td class="notes-cell">${displayValue(employee.notes)}</td>
      <td>
        <div class="row-actions">
          <button type="button" class="row-btn edit" data-action="edit" data-index="${index}">Edit</button>
          <button type="button" class="row-btn delete" data-action="delete" data-index="${index}">Delete</button>
        </div>
      </td>
    </tr>`;
  }).join('');
}

function setEditMode(index) {
  const employee = employees[index];
  if (!employee) return;

  editingIndex = index;
  employeeFormEl.elements.name.value = employee.name || '';
  employeeFormEl.elements.code.value = employee.code || '';
  employeeFormEl.elements.email.value = employee.email || '';
  employeeFormEl.elements.phone.value = employee.phone || '';
  employeeFormEl.elements.gender.value = employee.gender || '';
  employeeFormEl.elements.dept.value = employee.dept || '';
  employeeFormEl.elements.desig.value = employee.desig || '';
  employeeFormEl.elements.type.value = employee.type || '';
  employeeFormEl.elements.mode.value = employee.mode || '';
  employeeFormEl.elements.loc.value = employee.loc || '';
  employeeFormEl.elements.doj.value = employee.doj || '';
  employeeFormEl.elements.salary.value = employee.salary || '';
  employeeFormEl.elements.notes.value = employee.notes || '';

  submitBtnEl.textContent = 'Update Employee →';
  cancelEditBtnEl.classList.remove('hidden');
  employeeFormEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

function resetEditMode() {
  editingIndex = -1;
  submitBtnEl.textContent = 'Add to Directory →';
  cancelEditBtnEl.classList.add('hidden');
}

employeeFormEl.addEventListener('submit', function (event) {
  event.preventDefault();
  clearAllFieldErrors();
  const employee = getEmployeeFromForm();

  if (!validateEmployee(employee)) {
    return;
  }

  if (editingIndex === -1) {
    employees.push(employee);
  } else {
    employees[editingIndex] = employee;
  }
  employeeFormEl.reset();
  resetEditMode();
  renderGrid();
  dirSectionEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
});

cancelEditBtnEl.addEventListener('click', function () {
  employeeFormEl.reset();
  clearAllFieldErrors();
  resetEditMode();
});

employeeRowsEl.addEventListener('click', function (event) {
  const button = event.target.closest('button[data-action]');
  if (!button) return;

  const action = button.getAttribute('data-action');
  const index = Number(button.getAttribute('data-index'));
  if (!Number.isInteger(index) || !employees[index]) return;

  if (action === 'edit') {
    clearAllFieldErrors();
    setEditMode(index);
    return;
  }

  if (action === 'delete') {
    const confirmed = window.confirm('Delete this employee record?');
    if (!confirmed) return;

    employees.splice(index, 1);

    if (editingIndex === index) {
      employeeFormEl.reset();
      clearAllFieldErrors();
      resetEditMode();
    } else if (editingIndex > index) {
      editingIndex -= 1;
    }

    renderGrid();
  }
});

employeeFormEl.elements.code.addEventListener('input', function () {
  this.value = this.value.toUpperCase().replace(/\s+/g, '');
  validateField('code');
});

employeeFormEl.elements.phone.addEventListener('input', function () {
  this.value = this.value.replace(/\D/g, '').slice(0, 10);
  validateField('phone');
});

employeeFormEl.elements.salary.addEventListener('input', function () {
  validateField('salary');
});

['name', 'email', 'gender', 'doj', 'dept', 'desig', 'type', 'mode', 'loc', 'notes'].forEach((fieldName) => {
  const el = employeeFormEl.elements[fieldName];
  const eventName = el && el.tagName === 'SELECT' ? 'change' : 'blur';
  if (el) {
    el.addEventListener(eventName, function () {
      validateField(fieldName);
    });
  }
});
