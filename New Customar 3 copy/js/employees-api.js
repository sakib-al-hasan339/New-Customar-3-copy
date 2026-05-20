/**
 * Employee Management – API integration for Tailor ERP
 * Connects the Employee UI to the Node.js / MongoDB backend.
 */
(function () {
  const API_BASE = 'http://localhost:5001/api';

  let empCache = [];
  let empProfileImage = '';
  let empIdDocumentImage = '';
  let empIsLoading = false;

  const $ = (sel) => document.querySelector(sel);

  function empFormatNum(n) {
    return Number(n || 0).toLocaleString(undefined, {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    });
  }

  function empTodayStr() {
    return new Date().toISOString().slice(0, 10);
  }

  function empShowToast(message, type = 'success') {
    if (typeof window.showToast === 'function') {
      window.showToast(message, type);
    } else {
      alert(message);
    }
  }

  function empBuildEmail(phone) {
    const digits = String(phone || '').replace(/\D/g, '') || Date.now();
    return `emp.${digits}@tailor-erp.local`;
  }

  /** Map MongoDB employee → legacy localStorage shape used elsewhere in the app */
  function empToLegacy(emp) {
    return {
      id: emp._id,
      name: emp.fullName,
      mobile: emp.phoneNumber,
      rate: emp.salary,
      role: emp.role,
      status: emp.status,
      production: emp.production || [],
      payments: (emp.payments || []).map((p) => ({
        amount: p.amount,
        date: p.date,
        note: p.note || '',
      })),
    };
  }

  function empSyncLocalStore() {
    if (typeof window.store === 'undefined') return;
    window.store.set('employees', empCache.map(empToLegacy));
  }

  async function empApiRequest(path, options = {}) {
    const res = await fetch(`${API_BASE}${path}`, {
      headers: { 'Content-Type': 'application/json', ...options.headers },
      ...options,
    });

    let data = {};
    try {
      data = await res.json();
    } catch {
      data = { message: 'Invalid server response' };
    }

    if (!res.ok) {
      const msg =
        data.message ||
        (data.errors && data.errors.map((e) => e.message).join(', ')) ||
        'Request failed';
      throw new Error(msg);
    }

    return data;
  }

  function empSetLoading(loading) {
    empIsLoading = loading;
    const btn = $('#emp-save-btn');
    if (!btn) return;
    btn.disabled = loading;
    btn.style.opacity = loading ? '0.7' : '';
    btn.textContent = loading ? 'Saving...' : 'Save Employee Profile';
  }

  async function emp_fetchEmployees() {
    const result = await empApiRequest('/employees');
    empCache = result.data || [];
    empSyncLocalStore();
    return empCache;
  }

  function emp_getTotals(emp) {
    const production = emp.production || [];
    const payments = emp.payments || [];
    const totalPieces = production.reduce((s, p) => s + Number(p.pieces || 0), 0);
    const totalEarned = totalPieces * Number(emp.salary || 0);
    const totalPaid = payments.reduce((s, p) => s + Number(p.amount || 0), 0);
    const balance = totalEarned - totalPaid;
    return { totalPieces, totalEarned, totalPaid, balance };
  }

  function emp_statusBadge(status) {
    const map = {
      active: 'bg-tertiary/20 text-tertiary',
      inactive: 'bg-on-surface-variant/20 text-on-surface-variant',
      'on-leave': 'bg-warning/20 text-warning',
    };
    const cls = map[status] || map.active;
    const label = (status || 'active').replace('-', ' ');
    return `<span class="text-[10px] uppercase font-label-bold px-sm py-xs rounded-full ${cls}">${label}</span>`;
  }

  function emp_renderDirectory() {
    const list = $('#emp-directory-list');
    if (!list) return;

    const roleFilter = $('#emp-filter-role')?.value || '';
    const statusFilter = $('#emp-filter-status')?.value || '';
    const search = ($('#emp-search-input')?.value || '').trim().toLowerCase();

    let filtered = [...empCache];

    if (roleFilter) filtered = filtered.filter((e) => e.role === roleFilter);
    if (statusFilter) filtered = filtered.filter((e) => e.status === statusFilter);
    if (search) {
      filtered = filtered.filter(
        (e) =>
          (e.fullName || '').toLowerCase().includes(search) ||
          (e.phoneNumber || '').toLowerCase().includes(search) ||
          (e.employeeId || '').toLowerCase().includes(search) ||
          (e.role || '').toLowerCase().includes(search)
      );
    }

    if (!filtered.length) {
      list.innerHTML = `
        <div style="text-align:center; padding:40px; color:var(--muted)">
          <span class="material-symbols-outlined" style="font-size:32px; display:block; margin-bottom:12px;">groups</span>
          <p>No employees found. Add your first employee using the form.</p>
        </div>`;
      return;
    }

    list.innerHTML = filtered
      .map((emp) => {
        const { totalPieces, totalEarned, totalPaid, balance } = emp_getTotals(emp);
        const avatar = emp.profileImage
          ? `<img src="${emp.profileImage}" alt="" class="w-12 h-12 rounded-full object-cover border border-white/10"/>`
          : `<div class="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center text-primary font-bold">${(emp.fullName || '?').charAt(0)}</div>`;

        return `
        <div class="tw-glass-card rounded-lg p-md flex flex-col sm:flex-row gap-md items-start sm:items-center justify-between border border-white/5 hover:border-primary/30 transition-all">
          <div class="flex items-center gap-md flex-1 min-w-0">
            ${avatar}
            <div class="min-w-0">
              <div class="flex items-center gap-sm flex-wrap">
                <h4 class="font-body-md font-semibold text-on-surface truncate">${emp.fullName}</h4>
                ${emp_statusBadge(emp.status)}
              </div>
              <p class="font-body-sm text-on-surface-variant mt-xs">${emp.role} · ${emp.employeeId}</p>
              <p class="font-body-sm text-on-surface-variant">${emp.phoneNumber}</p>
            </div>
          </div>
          <div class="grid grid-cols-2 sm:grid-cols-4 gap-md text-center w-full sm:w-auto">
            <div><p class="text-[10px] uppercase text-on-surface-variant">Rate</p><p class="font-semibold text-on-surface">SAR ${empFormatNum(emp.salary)}</p></div>
            <div><p class="text-[10px] uppercase text-on-surface-variant">Pieces</p><p class="font-semibold text-on-surface">${totalPieces}</p></div>
            <div><p class="text-[10px] uppercase text-on-surface-variant">Paid</p><p class="font-semibold text-tertiary">SAR ${empFormatNum(totalPaid)}</p></div>
            <div><p class="text-[10px] uppercase text-on-surface-variant">Balance</p><p class="font-semibold ${balance > 0 ? 'text-error' : 'text-on-surface'}">SAR ${empFormatNum(balance)}</p></div>
          </div>
          <div class="flex gap-xs shrink-0">
            <button type="button" class="tw-btn-secondary px-sm py-xs rounded-lg text-sm" onclick="emp_editEmployee('${emp._id}')" title="Edit">
              <span class="material-symbols-outlined text-[18px]">edit</span>
            </button>
            <button type="button" class="tw-btn-secondary px-sm py-xs rounded-lg text-sm text-error" onclick="emp_deleteEmployee('${emp._id}')" title="Delete">
              <span class="material-symbols-outlined text-[18px]">delete</span>
            </button>
          </div>
        </div>`;
      })
      .join('');
  }

  function emp_updateSummary() {
    const total = empCache.length;
    const active = empCache.filter((e) => e.status === 'active').length;
    let totalOutstanding = 0;
    let owingCount = 0;
    let paidThisMonth = 0;
    const now = new Date();
    const month = now.getMonth();
    const year = now.getFullYear();

    empCache.forEach((emp) => {
      const { balance } = emp_getTotals(emp);
      if (balance > 0) {
        totalOutstanding += balance;
        owingCount += 1;
      }
      (emp.payments || []).forEach((p) => {
        try {
          const d = new Date(p.date);
          if (d.getMonth() === month && d.getFullYear() === year) {
            paidThisMonth += Number(p.amount || 0);
          }
        } catch {
          /* ignore invalid dates */
        }
      });
    });

    const elTotal = $('#emp-total-staff');
    const elActive = $('#emp-active-count');
    const elOutstanding = $('#emp-total-outstanding');
    const elOwing = $('#emp-owing-count');
    const elPaid = $('#emp-paid-month');

    if (elTotal) elTotal.textContent = String(total);
    if (elActive) elActive.textContent = String(active);
    if (elOutstanding) elOutstanding.textContent = `SAR ${empFormatNum(totalOutstanding)}`;
    if (elOwing) elOwing.textContent = String(owingCount);
    if (elPaid) elPaid.textContent = `SAR ${empFormatNum(paidThisMonth)}`;
  }

  function emp_renderPaySelect() {
    const select = $('#emp-pay-select');
    if (!select) return;
    select.innerHTML =
      '<option value="">Select employee...</option>' +
      empCache
        .map(
          (e) =>
            `<option value="${e._id}">${e.fullName} (${e.role})</option>`
        )
        .join('');
  }

  function emp_renderAttendance() {
    const list = $('#emp-attendance-list');
    const dateEl = $('#emp-attendance-date');
    if (dateEl) {
      dateEl.textContent = new Date().toLocaleDateString(undefined, {
        weekday: 'long',
        year: 'numeric',
        month: 'long',
        day: 'numeric',
      });
    }
    if (!list) return;

    const activeStaff = empCache.filter((e) => e.status === 'active');
    if (!activeStaff.length) {
      list.innerHTML =
        '<p class="text-on-surface-variant text-center py-md">No active staff to track.</p>';
      return;
    }

    list.innerHTML = activeStaff
      .map(
        (e) => `
      <div class="flex items-center justify-between py-sm border-b border-white/5 last:border-0">
        <div class="flex items-center gap-sm">
          <span class="material-symbols-outlined text-tertiary text-sm">person</span>
          <span class="font-body-sm text-on-surface">${e.fullName}</span>
        </div>
        <span class="text-[10px] uppercase font-label-bold text-tertiary bg-tertiary/10 px-sm py-xs rounded-full">Present</span>
      </div>`
      )
      .join('');
  }

  function emp_renderRecentPayments() {
    const container = $('#emp-recent-payments');
    if (!container) return;

    const allPayments = [];
    empCache.forEach((emp) => {
      (emp.payments || []).forEach((p) => {
        allPayments.push({
          ...p,
          employeeName: emp.fullName,
          employeeId: emp._id,
        });
      });
    });

    allPayments.sort((a, b) => new Date(b.date) - new Date(a.date));

    if (!allPayments.length) {
      container.innerHTML =
        '<div style="text-align:center; padding:20px; color:var(--muted)">No payments recorded yet.</div>';
      return;
    }

    container.innerHTML = allPayments
      .slice(0, 15)
      .map(
        (p) => `
      <div class="flex justify-between items-center py-sm border-b border-white/5 last:border-0">
        <div>
          <p class="font-body-sm font-semibold text-on-surface">${p.employeeName}</p>
          <p class="text-[11px] text-on-surface-variant">${p.date} · ${p.type || 'salary'}</p>
        </div>
        <span class="font-semibold text-tertiary">SAR ${empFormatNum(p.amount)}</span>
      </div>`
      )
      .join('');
  }

  function emp_refreshUI() {
    emp_renderDirectory();
    emp_updateSummary();
    emp_renderPaySelect();
    emp_renderAttendance();
    emp_renderRecentPayments();
  }

  function emp_resetForm() {
    const fields = ['emp-name', 'emp-mobile', 'emp-rate', 'emp-edit-id'];
    fields.forEach((id) => {
      const el = document.getElementById(id);
      if (el) el.value = '';
    });
    const role = $('#emp-role');
    const status = $('#emp-status');
    const hire = $('#emp-hire-date');
    if (role) role.selectedIndex = 0;
    if (status) status.value = 'active';
    if (hire) hire.value = empTodayStr();

    empProfileImage = '';
    empIdDocumentImage = '';

    ['emp-profile', 'emp-id'].forEach((prefix) => {
      const preview = $(`#${prefix}-preview`);
      const placeholder = $(`#${prefix}-placeholder`);
      const label = $(`#${prefix}-label`);
      const input = $(`#${prefix}-upload`);
      if (preview) {
        preview.style.display = 'none';
        preview.src = '';
      }
      if (placeholder) placeholder.style.display = '';
      if (label) label.style.display = '';
      if (input) input.value = '';
    });

    const title = $('#emp-form-title');
    const cancel = $('#emp-cancel-btn');
    if (title) title.textContent = 'Add New Employee';
    if (cancel) cancel.classList.add('hidden');
  }

  function emp_readFileAsDataURL(file) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => resolve(reader.result);
      reader.onerror = reject;
      reader.readAsDataURL(file);
    });
  }

  window.emp_handleProfileUpload = async function (input) {
    const file = input?.files?.[0];
    if (!file) return;
    if (file.size > 2 * 1024 * 1024) {
      empShowToast('Profile image must be under 2MB', 'error');
      input.value = '';
      return;
    }
    try {
      empProfileImage = await emp_readFileAsDataURL(file);
      const preview = $('#emp-profile-preview');
      const placeholder = $('#emp-profile-placeholder');
      const label = $('#emp-profile-label');
      if (preview) {
        preview.src = empProfileImage;
        preview.style.display = 'block';
      }
      if (placeholder) placeholder.style.display = 'none';
      if (label) label.style.display = 'none';
    } catch {
      empShowToast('Failed to read profile image', 'error');
    }
  };

  window.emp_handleIdUpload = async function (input) {
    const file = input?.files?.[0];
    if (!file) return;
    if (file.size > 2 * 1024 * 1024) {
      empShowToast('ID document must be under 2MB', 'error');
      input.value = '';
      return;
    }
    try {
      empIdDocumentImage = await emp_readFileAsDataURL(file);
      const preview = $('#emp-id-preview');
      const placeholder = $('#emp-id-placeholder');
      const label = $('#emp-id-label');
      if (preview) {
        preview.src = empIdDocumentImage;
        preview.style.display = 'block';
      }
      if (placeholder) placeholder.style.display = 'none';
      if (label) label.style.display = 'none';
    } catch {
      empShowToast('Failed to read ID document', 'error');
    }
  };

  function emp_validateForm() {
    const fullName = ($('#emp-name')?.value || '').trim();
    const phoneNumber = ($('#emp-mobile')?.value || '').trim();
    const role = $('#emp-role')?.value || '';
    const salary = Number($('#emp-rate')?.value || 0);

    if (!fullName) {
      empShowToast('Full name is required', 'error');
      return null;
    }
    if (!phoneNumber) {
      empShowToast('Mobile number is required', 'error');
      return null;
    }
    if (!role) {
      empShowToast('Please select a role', 'error');
      return null;
    }
    if (salary < 0 || Number.isNaN(salary)) {
      empShowToast('Please enter a valid per-piece rate', 'error');
      return null;
    }

    return {
      fullName,
      email: empBuildEmail(phoneNumber),
      phoneNumber,
      address: '',
      salary,
      role,
      joinDate: $('#emp-hire-date')?.value || empTodayStr(),
      profileImage: empProfileImage,
      idDocumentImage: empIdDocumentImage,
      status: $('#emp-status')?.value || 'active',
      notes: '',
    };
  }

  window.emp_saveEmployee = async function () {
    if (empIsLoading) return;

    const payload = emp_validateForm();
    if (!payload) return;

    const editId = ($('#emp-edit-id')?.value || '').trim();

    empSetLoading(true);
    try {
      if (editId) {
        await empApiRequest(`/employees/${editId}`, {
          method: 'PUT',
          body: JSON.stringify(payload),
        });
        empShowToast('Employee updated successfully');
      } else {
        await empApiRequest('/employees', {
          method: 'POST',
          body: JSON.stringify(payload),
        });
        empShowToast('Employee added successfully');
      }

      await emp_fetchEmployees();
      emp_resetForm();
      emp_refreshUI();
    } catch (err) {
      empShowToast(err.message || 'Failed to save employee', 'error');
    } finally {
      empSetLoading(false);
    }
  };

  window.emp_editEmployee = function (id) {
    const emp = empCache.find((e) => e._id === id);
    if (!emp) {
      empShowToast('Employee not found', 'error');
      return;
    }

    $('#emp-edit-id').value = emp._id;
    $('#emp-name').value = emp.fullName || '';
    $('#emp-mobile').value = emp.phoneNumber || '';
    $('#emp-role').value = emp.role || '';
    $('#emp-rate').value = emp.salary ?? '';
    $('#emp-status').value = emp.status || 'active';

    const hire = $('#emp-hire-date');
    if (hire && emp.joinDate) {
      try {
        hire.value = new Date(emp.joinDate).toISOString().slice(0, 10);
      } catch {
        hire.value = empTodayStr();
      }
    }

    empProfileImage = emp.profileImage || '';
    empIdDocumentImage = emp.idDocumentImage || '';

    if (empProfileImage) {
      const preview = $('#emp-profile-preview');
      if (preview) {
        preview.src = empProfileImage;
        preview.style.display = 'block';
      }
      $('#emp-profile-placeholder').style.display = 'none';
      $('#emp-profile-label').style.display = 'none';
    }

    if (empIdDocumentImage) {
      const preview = $('#emp-id-preview');
      if (preview) {
        preview.src = empIdDocumentImage;
        preview.style.display = 'block';
      }
      $('#emp-id-placeholder').style.display = 'none';
      $('#emp-id-label').style.display = 'none';
    }

    $('#emp-form-title').textContent = 'Edit Employee';
    $('#emp-cancel-btn')?.classList.remove('hidden');
    emp_scrollToForm();
  };

  window.emp_cancelEdit = function () {
    emp_resetForm();
  };

  window.emp_deleteEmployee = async function (id) {
    if (!confirm('Delete this employee permanently?')) return;

    try {
      await empApiRequest(`/employees/${id}`, { method: 'DELETE' });
      empShowToast('Employee deleted');
      await emp_fetchEmployees();
      emp_refreshUI();
    } catch (err) {
      empShowToast(err.message || 'Delete failed', 'error');
    }
  };

  window.emp_processPayment = async function () {
    const empId = $('#emp-pay-select')?.value;
    const amount = Number($('#emp-pay-amount')?.value || 0);
    const type = $('#emp-pay-type')?.value || 'salary';

    if (!empId || amount <= 0) {
      empShowToast('Select employee and enter a valid amount', 'error');
      return;
    }

    try {
      await empApiRequest(`/employees/${empId}/payments`, {
        method: 'POST',
        body: JSON.stringify({
          amount,
          type,
          date: empTodayStr(),
          note: type,
        }),
      });
      empShowToast('Payment processed successfully');
      $('#emp-pay-amount').value = '';
      await emp_fetchEmployees();
      emp_refreshUI();
    } catch (err) {
      empShowToast(err.message || 'Payment failed', 'error');
    }
  };

  window.emp_scrollToForm = function () {
    $('#emp-form-card')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  window.emp_initPage = async function () {
    const hire = $('#emp-hire-date');
    if (hire && !hire.value) hire.value = empTodayStr();

    try {
      await emp_fetchEmployees();
      emp_refreshUI();
    } catch (err) {
      empShowToast(
        'Could not load employees. Is the backend running on port 5001?',
        'error'
      );
      console.error('[Employees API]', err);
    }
  };
})();
