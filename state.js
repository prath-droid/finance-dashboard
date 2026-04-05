
const State = (() => {

 
  const DEFAULTS = {
    role        : "viewer",           
    darkMode    : false,
    transactions: MOCK_TRANSACTIONS,
    nextId      : MOCK_TRANSACTIONS.length + 1,
  };

  
  function load() {
    try {
      const raw = localStorage.getItem("fintrack_state");
      if (!raw) return { ...DEFAULTS, transactions: [...MOCK_TRANSACTIONS] };
      const parsed = JSON.parse(raw);
      return {
        ...DEFAULTS,
        ...parsed,
        transactions: (parsed.transactions && parsed.transactions.length > 0)
          ? parsed.transactions
          : [...MOCK_TRANSACTIONS],
      };
    } catch (e) {
      return { ...DEFAULTS, transactions: [...MOCK_TRANSACTIONS] };
    }
  }


  let _state = load();

  function persist() {
    localStorage.setItem("fintrack_state", JSON.stringify(_state));
  }

  // ── Public API ────────────────────────────────────────────
  return {

   
    get(key) {
      return _state[key];
    },

  
    getRole()   { return _state.role; },
    isAdmin()   { return _state.role === "admin"; },
    setRole(r)  { _state.role = r; persist(); },

    
    isDark()        { return _state.darkMode; },
    setDark(val)    { _state.darkMode = val; persist(); },
    toggleDark()    {
      _state.darkMode = !_state.darkMode;
      persist();
      return _state.darkMode;
    },

    
    getTransactions() {
      return [..._state.transactions];
    },

    addTransaction(tx) {
      const newTx = { ...tx, id: _state.nextId };
      _state.nextId += 1;
      _state.transactions.push(newTx);
      persist();
      return newTx;
    },

    updateTransaction(id, updates) {
      const idx = _state.transactions.findIndex(t => t.id === id);
      if (idx === -1) return false;
      _state.transactions[idx] = { ..._state.transactions[idx], ...updates };
      persist();
      return true;
    },

    deleteTransaction(id) {
      const before = _state.transactions.length;
      _state.transactions = _state.transactions.filter(t => t.id !== id);
      persist();
      return _state.transactions.length < before;
    },

    
    reset() {
      _state = { ...DEFAULTS, transactions: [...MOCK_TRANSACTIONS] };
      persist();
    },
  };

})();


(function applyThemeEarly() {
  if (State.isDark()) {
    document.documentElement.setAttribute("data-theme", "dark");
  }
}());
