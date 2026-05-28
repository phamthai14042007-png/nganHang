function showSection(id) {
  document.querySelectorAll('.section').forEach(section => {
    section.classList.remove('active-section');
  });

  document.getElementById(id).classList.add('active-section');

  document.querySelectorAll('.menu-btn').forEach(btn => {
    btn.classList.remove('active');
  });

  event.target.classList.add('active');
}

// ================= LOCAL STORAGE =================

let customers = JSON.parse(localStorage.getItem('customers')) || [];
let branches = JSON.parse(localStorage.getItem('branches')) || [];
let accounts = JSON.parse(localStorage.getItem('accounts')) || [];
let transactions = JSON.parse(localStorage.getItem('transactions')) || [];
let employees = JSON.parse(localStorage.getItem('employees')) || [];

// ================= KHÁCH HÀNG =================

function addCustomer() {
  const customer = {
    MaKH: document.getElementById('MaKH').value,
    HoTen: document.getElementById('HoTen').value,
    NSinh: document.getElementById('NSinh').value,
    SDT: document.getElementById('SDT').value,
    CCCD: document.getElementById('CCCD').value,
    DChi: document.getElementById('DChi').value,
    Email: document.getElementById('Email').value
  };

  customers.push(customer);
  localStorage.setItem('customers', JSON.stringify(customers));

  renderCustomers();
  updateStats();
  document.getElementById('MaKH').value = '';
  document.getElementById('HoTen').value = '';
  document.getElementById('NSinh').value = '';
  document.getElementById('SDT').value = '';
  document.getElementById('CCCD').value = '';
  document.getElementById('DChi').value = '';
  document.getElementById('Email').value = '';
}

// ================= RENDER KHÁCH HÀNG =================

function renderCustomers() {
  const table = document.getElementById('customerTable');
  table.innerHTML = '';

  customers.forEach(c => {
    table.innerHTML += `
      <tr>
        <td><input type="checkbox"></td>
        <td>${c.MaKH}</td>
        <td>${c.HoTen}</td>
        <td>${c.NSinh}</td>
        <td>${c.SDT}</td>
        <td>${c.CCCD}</td>
        <td>${c.DChi}</td>
        <td>${c.Email}</td>
      </tr>
    `;
  });
}

// ================= CHI NHÁNH =================

function addBranch() {
  const branch = {
    MaCN: document.getElementById('MaCN').value,
    TenCN: document.getElementById('TenCN').value,
    DChiCN: document.getElementById('DChiCN').value,
    Hline: document.getElementById('Hline').value
  };

  branches.push(branch);

  localStorage.setItem('branches', JSON.stringify(branches));

  renderBranches();
  document.getElementById('MaCN').value = '';
  document.getElementById('TenCN').value = '';
  document.getElementById('DChiCN').value = '';
  document.getElementById('Hline').value = '';
}

function renderBranches() {
  const table = document.getElementById('branchTable');

  table.innerHTML = '';

  branches.forEach(b => {
    table.innerHTML += `
      <tr>
        <td><input type="checkbox"></td>
        <td>${b.MaCN}</td>
        <td>${b.TenCN}</td>
        <td>${b.DChiCN}</td>
        <td>${b.Hline}</td>
      </tr>
    `;
  });
}

// ================= TÀI KHOẢN =================

function addAccount() {
  const account = {
    STK: document.getElementById('STK').value,
    LoaiTK: document.getElementById('LoaiTK').value,
    SD: document.getElementById('SD').value,
    NMTK: document.getElementById('NMTK').value,
    MaKH: document.getElementById('TK_MaKH').value,
    MaCN: document.getElementById('TK_MaCN').value
  };

  accounts.push(account);

  localStorage.setItem('accounts', JSON.stringify(accounts));

  renderAccounts();

  updateStats();
  clearInputs([
    'STK',
    'LoaiTK',
    'SD',
    'NMTK',
    'TK_MaKH',
    'TK_MaCN'
  ]);
}

function renderAccounts() {
  const table = document.getElementById('accountTable');

  table.innerHTML = '';

  accounts.forEach(a => {
    table.innerHTML += `
      <tr>
        <td><input type="checkbox"></td>
        <td>${a.STK}</td>
        <td>${a.LoaiTK}</td>
        <td>${Number(a.SD).toLocaleString()} VNĐ</td>
        <td>${a.NMTK}</td>
        <td>${a.MaKH}</td>
        <td>${a.MaCN}</td>
      </tr>
    `;
  });
}

// ================= GIAO DỊCH =================

function addTransaction() {
  const gd = {
    MaGD: document.getElementById('MaGD').value,
    TGian: document.getElementById('TGian').value,
    LoaiGD: document.getElementById('LoaiGD').value,
    SoTK: document.getElementById('SoTK').value,
    SoTien: document.getElementById('SoTien').value,
    SoDu: document.getElementById('SoDuGD').value,
    StaffID: document.getElementById('StaffID').value
  };

  transactions.push(gd);

  localStorage.setItem('transactions', JSON.stringify(transactions));

  renderTransactions();

  updateStats();
  clearInputs([
    'MaGD',
    'TGian',
    'LoaiGD',
    'SoTK',
    'SoTien',
    'SoDuGD',
    'StaffID'
  ]);
}

function renderTransactions() {
  const table = document.getElementById('transactionTable');

  table.innerHTML = '';

  transactions.forEach(t => {
    table.innerHTML += `
      <tr>
        <td><input type="checkbox"></td>
        <td>${t.MaGD}</td>
        <td>${t.TGian}</td>
        <td>${t.LoaiGD}</td>
        <td>${t.SoTK}</td>
        <td>${Number(t.SoTien).toLocaleString()} VNĐ</td>
        <td>${Number(t.SoDu).toLocaleString()} VNĐ</td>
        <td>${t.StaffID}</td>
      </tr>
    `;
  });
}

// ================= NHÂN VIÊN =================

function addEmployee() {
  const nv = {
    MaNV: document.getElementById('MaNV').value,
    HoTen: document.getElementById('NV_HoTen').value,
    ChucVu: document.getElementById('ChucVu').value,
    SDThoai: document.getElementById('SDThoai').value,
    MaCN: document.getElementById('NV_MaCN').value
  };

  employees.push(nv);

  localStorage.setItem('employees', JSON.stringify(employees));

  renderEmployees();
}

function renderEmployees() {
  const table = document.getElementById('employeeTable');

  table.innerHTML = '';

  employees.forEach(e => {
    table.innerHTML += `
      <tr>
        <td><input type="checkbox"></td>
        <td>${e.MaNV}</td>
        <td>${e.HoTen}</td>
        <td>${e.ChucVu}</td>
        <td>${e.SDThoai}</td>
        <td>${e.MaCN}</td>
      </tr>
    `;
  });
}

// ================= XÓA =================

function deleteSelected(tableId) {

  // KHÁCH HÀNG
  if (tableId === 'customerTable') {

    const table = document.getElementById(tableId);
    const rows = table.querySelectorAll('tr');

    customers = customers.filter((c, index) => {
      const checked = rows[index]
        .querySelector('input[type="checkbox"]')
        .checked;

      return !checked;
    });

    localStorage.setItem(
      'customers',
      JSON.stringify(customers)
    );

    renderCustomers();
    updateStats();
  }

  // CHI NHÁNH
  else if (tableId === 'branchTable') {

    const table = document.getElementById(tableId);
    const rows = table.querySelectorAll('tr');

    branches = branches.filter((b, index) => {
      const checked = rows[index]
        .querySelector('input[type="checkbox"]')
        .checked;

      return !checked;
    });

    localStorage.setItem(
      'branches',
      JSON.stringify(branches)
    );

    renderBranches();
  }

  // TÀI KHOẢN
  else if (tableId === 'accountTable') {

    const table = document.getElementById(tableId);
    const rows = table.querySelectorAll('tr');

    accounts = accounts.filter((a, index) => {
      const checked = rows[index]
        .querySelector('input[type="checkbox"]')
        .checked;

      return !checked;
    });

    localStorage.setItem(
      'accounts',
      JSON.stringify(accounts)
    );

    renderAccounts();
    updateStats();
  }

  // GIAO DỊCH
  else if (tableId === 'transactionTable') {

    const table = document.getElementById(tableId);
    const rows = table.querySelectorAll('tr');

    transactions = transactions.filter((t, index) => {
      const checked = rows[index]
        .querySelector('input[type="checkbox"]')
        .checked;

      return !checked;
    });

    localStorage.setItem(
      'transactions',
      JSON.stringify(transactions)
    );

    renderTransactions();
    updateStats();
  }

  // NHÂN VIÊN
  else if (tableId === 'employeeTable') {

    const table = document.getElementById(tableId);
    const rows = table.querySelectorAll('tr');

    employees = employees.filter((e, index) => {
      const checked = rows[index]
        .querySelector('input[type="checkbox"]')
        .checked;

      return !checked;
    });

    localStorage.setItem(
      'employees',
      JSON.stringify(employees)
    );

    renderEmployees();
  }
}
// ================= THỐNG KÊ =================

function updateStats() {
  document.getElementById('totalKH').innerText = customers.length;

  document.getElementById('totalTK').innerText = accounts.length;

  document.getElementById('totalGD').innerText = transactions.length;

  let total = 0;

  accounts.forEach(acc => {
    total += Number(acc.SD);
  });

  document.getElementById('tongSoDu').innerText =
    total.toLocaleString() + ' VNĐ';
}
// ================= THẺ NGÂN HÀNG =================

let cards = JSON.parse(localStorage.getItem('cards')) || [];

function addCard() {
  alert("Đã thêm thẻ ngân hàng!");
}

// ================= LOẠI GIAO DỊCH =================

let typeTransactions =
  JSON.parse(localStorage.getItem('typeTransactions')) || [];

function addLoaiGD() {
  alert("Đã thêm loại giao dịch!");
}

// ================= LOẠI THẺ =================

let cardTypes =
  JSON.parse(localStorage.getItem('cardTypes')) || [];

function addLoaiThe() {
  alert("Đã thêm loại thẻ!");
}

// ================= TIẾT KIỆM =================

let savings =
  JSON.parse(localStorage.getItem('savings')) || [];

function addSaving() {
  alert("Đã thêm khoản tiết kiệm!");
}

// ================= KHOẢN VAY =================

let loans =
  JSON.parse(localStorage.getItem('loans')) || [];

function addLoan() {
  alert("Đã thêm khoản vay!");
}
// ================= INIT =================

renderCustomers();
renderBranches();
renderAccounts();
renderTransactions();
renderEmployees();
updateStats();