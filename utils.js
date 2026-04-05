

function formatINR(amount) {
  return "₹" + Number(amount).toLocaleString("en-IN");
}


function formatDate(dateStr) {
  const d = new Date(dateStr + "T00:00:00");
  return d.toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" });
}


function monthKey(dateStr) {
  return dateStr.slice(0, 7);
}

function monthLabel(key) {
  const [y, m] = key.split("-");
  const d = new Date(+y, +m - 1, 1);
  return d.toLocaleDateString("en-IN", { month: "short", year: "numeric" });
}

function computeSummary(transactions) {
  let income  = 0;
  let expense = 0;
  transactions.forEach(tx => {
    if (tx.type === "income")  income  += tx.amount;
    if (tx.type === "expense") expense += tx.amount;
  });
  return {
    income,
    expense,
    balance : income - expense,
    savings : income > 0 ? (((income - expense) / income) * 100).toFixed(1) : "0.0",
  };
}


function expenseByCategory(transactions) {
  const map = {};
  transactions
    .filter(tx => tx.type === "expense")
    .forEach(tx => {
      map[tx.category] = (map[tx.category] || 0) + tx.amount;
    });
  return Object.entries(map)
    .map(([category, total]) => ({ category, total }))
    .sort((a, b) => b.total - a.total);
}


function summaryByMonth(transactions) {
  const map = {};
  transactions.forEach(tx => {
    const key = monthKey(tx.date);
    if (!map[key]) map[key] = { month: key, income: 0, expense: 0 };
    if (tx.type === "income")  map[key].income  += tx.amount;
    if (tx.type === "expense") map[key].expense += tx.amount;
  });
  return Object.values(map).sort((a, b) => a.month.localeCompare(b.month));
}


function showToast(message, type = "success") {
  let container = document.getElementById("toast-container");
  if (!container) {
    container = document.createElement("div");
    container.id = "toast-container";
    document.body.appendChild(container);
  }

  const toast = document.createElement("div");
  toast.className = "toast-msg";
  toast.style.borderLeftColor = type === "error" ? "#c0392b" : "var(--sunlit-clay)";
  toast.innerHTML = `<i class="bi bi-${type === "error" ? "x-circle" : "check-circle"} me-2"></i>${message}`;
  container.appendChild(toast);


  setTimeout(() => {
    toast.remove();
  }, 3000);
}


function applyTheme(isDark) {
  if (isDark) {
    document.documentElement.setAttribute("data-theme", "dark");
  } else {
    document.documentElement.removeAttribute("data-theme");
  }

  
  const btns = document.querySelectorAll(".dark-toggle");
  btns.forEach(btn => {
    btn.innerHTML = isDark
      ? '<i class="bi bi-sun-fill me-1"></i>Light'
      : '<i class="bi bi-moon-fill me-1"></i>Dark';
  });
}


function applyRole(role) {
  const badge = document.getElementById("roleBadge");
  if (badge) {
    badge.textContent  = role === "admin" ? "Admin" : "Viewer";
    badge.className    = `role-badge ${role}`;
  }

  
  document.querySelectorAll(".admin-only").forEach(el => {
    el.style.display = role === "admin" ? "" : "none";
  });
}


function initNavbar() {

  const darkBtn = document.querySelector(".dark-toggle");
  if (darkBtn) {
    applyTheme(State.isDark());
    darkBtn.addEventListener("click", () => {
      const isDark = State.toggleDark();
      applyTheme(isDark);
    });
  }

  const roleSelect = document.getElementById("roleSelect");
  if (roleSelect) {
    roleSelect.value = State.getRole();
    applyRole(State.getRole());
    roleSelect.addEventListener("change", () => {
      State.setRole(roleSelect.value);
      applyRole(roleSelect.value);
      showToast(`Switched to ${roleSelect.value} mode`);
      
      if (typeof renderPage === "function") renderPage();
    });
  }

  const sidebarToggle = document.getElementById("sidebarToggle");
  const sidebar       = document.getElementById("sidebar");
  const overlay       = document.getElementById("sidebarOverlay");

  if (sidebarToggle && sidebar) {
    sidebarToggle.addEventListener("click", () => {
      sidebar.classList.toggle("open");
      overlay && overlay.classList.toggle("visible");
    });
    overlay && overlay.addEventListener("click", () => {
      sidebar.classList.remove("open");
      overlay.classList.remove("visible");
    });
  }
}
