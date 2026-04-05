
const MOCK_TRANSACTIONS = [

  // ── January 2025 ─────────────────────────────────────────
  { id: 1,  date: "2025-01-01", description: "Opening Balance",      amount: 120000, category: "Income",        type: "income"  },
  { id: 2,  date: "2025-01-03", description: "Monthly Salary",       amount:  85000, category: "Income",        type: "income"  },
  { id: 3,  date: "2025-01-05", description: "House Rent",           amount:  18000, category: "Housing",       type: "expense" },
  { id: 4,  date: "2025-01-07", description: "Grocery Shopping",     amount:   4200, category: "Food",          type: "expense" },
  { id: 5,  date: "2025-01-10", description: "Electricity Bill",     amount:   1800, category: "Utilities",     type: "expense" },
  { id: 6,  date: "2025-01-12", description: "Netflix Subscription", amount:    649, category: "Entertainment", type: "expense" },
  { id: 7,  date: "2025-01-15", description: "Freelance Project",    amount:  22000, category: "Income",        type: "income"  },
  { id: 8,  date: "2025-01-18", description: "Gym Membership",       amount:   1500, category: "Health",        type: "expense" },
  { id: 9,  date: "2025-01-20", description: "Restaurant Dinner",    amount:   2100, category: "Food",          type: "expense" },
  { id: 10, date: "2025-01-22", description: "Petrol",               amount:   3000, category: "Transport",     type: "expense" },
  { id: 11, date: "2025-01-25", description: "Online Course",        amount:   2999, category: "Education",     type: "expense" },
  { id: 12, date: "2025-01-28", description: "Mobile Recharge",      amount:    599, category: "Utilities",     type: "expense" },

  // ── February 2025 ────────────────────────────────────────
  { id: 13, date: "2025-02-01", description: "Monthly Salary",       amount:  85000, category: "Income",        type: "income"  },
  { id: 14, date: "2025-02-03", description: "House Rent",           amount:  18000, category: "Housing",       type: "expense" },
  { id: 15, date: "2025-02-05", description: "Grocery Shopping",     amount:   3800, category: "Food",          type: "expense" },
  { id: 16, date: "2025-02-08", description: "Valentine Dinner",     amount:   3500, category: "Food",          type: "expense" },
  { id: 17, date: "2025-02-10", description: "Electricity Bill",     amount:   1600, category: "Utilities",     type: "expense" },
  { id: 18, date: "2025-02-12", description: "Doctor Visit",         amount:   1200, category: "Health",        type: "expense" },
  { id: 19, date: "2025-02-14", description: "Gift Purchase",        amount:   2500, category: "Shopping",      type: "expense" },
  { id: 20, date: "2025-02-18", description: "Freelance Project",    amount:  15000, category: "Income",        type: "income"  },
  { id: 21, date: "2025-02-20", description: "Books",                amount:    850, category: "Education",     type: "expense" },
  { id: 22, date: "2025-02-22", description: "Petrol",               amount:   2800, category: "Transport",     type: "expense" },
  { id: 23, date: "2025-02-25", description: "Spotify",              amount:    119, category: "Entertainment", type: "expense" },
  { id: 24, date: "2025-02-27", description: "Insurance Premium",    amount:   5000, category: "Insurance",     type: "expense" },

  // ── March 2025 ───────────────────────────────────────────
  { id: 25, date: "2025-03-01", description: "Monthly Salary",       amount:  85000, category: "Income",        type: "income"  },
  { id: 26, date: "2025-03-03", description: "House Rent",           amount:  18000, category: "Housing",       type: "expense" },
  { id: 27, date: "2025-03-05", description: "Grocery Shopping",     amount:   4500, category: "Food",          type: "expense" },
  { id: 28, date: "2025-03-08", description: "Holi Celebration",     amount:   3000, category: "Entertainment", type: "expense" },
  { id: 29, date: "2025-03-10", description: "Electricity Bill",     amount:   2100, category: "Utilities",     type: "expense" },
  { id: 30, date: "2025-03-12", description: "Clothing Shopping",    amount:   6500, category: "Shopping",      type: "expense" },
  { id: 31, date: "2025-03-15", description: "Freelance Project",    amount:  30000, category: "Income",        type: "income"  },
  { id: 32, date: "2025-03-18", description: "Gym Membership",       amount:   1500, category: "Health",        type: "expense" },
  { id: 33, date: "2025-03-20", description: "Restaurant Lunch",     amount:   1400, category: "Food",          type: "expense" },
  { id: 34, date: "2025-03-22", description: "Petrol",               amount:   3200, category: "Transport",     type: "expense" },
  { id: 35, date: "2025-03-25", description: "Netflix Subscription", amount:    649, category: "Entertainment", type: "expense" },
  { id: 36, date: "2025-03-28", description: "Mobile Recharge",      amount:    599, category: "Utilities",     type: "expense" },

  // ── April 2025 ───────────────────────────────────────────
  { id: 37, date: "2025-04-01", description: "Monthly Salary",       amount:  85000, category: "Income",        type: "income"  },
  { id: 38, date: "2025-04-02", description: "House Rent",           amount:  18000, category: "Housing",       type: "expense" },
  { id: 39, date: "2025-04-05", description: "Grocery Shopping",     amount:   4100, category: "Food",          type: "expense" },
  { id: 40, date: "2025-04-08", description: "Electricity Bill",     amount:   1900, category: "Utilities",     type: "expense" },
  { id: 41, date: "2025-04-10", description: "Medical Test",         amount:   2200, category: "Health",        type: "expense" },
  { id: 42, date: "2025-04-12", description: "Freelance Project",    amount:  18000, category: "Income",        type: "income"  },
  { id: 43, date: "2025-04-15", description: "Movie Tickets",        amount:    800, category: "Entertainment", type: "expense" },
  { id: 44, date: "2025-04-18", description: "Petrol",               amount:   2900, category: "Transport",     type: "expense" },
  { id: 45, date: "2025-04-20", description: "Online Shopping",      amount:   4800, category: "Shopping",      type: "expense" },
  { id: 46, date: "2025-04-22", description: "Insurance Premium",    amount:   5000, category: "Insurance",     type: "expense" },
  { id: 47, date: "2025-04-25", description: "Restaurant Dinner",    amount:   1800, category: "Food",          type: "expense" },
  { id: 48, date: "2025-04-28", description: "Mobile Recharge",      amount:    599, category: "Utilities",     type: "expense" },

  // ── May 2025 ─────────────────────────────────────────────
  { id: 49, date: "2025-05-01", description: "Monthly Salary",       amount:  85000, category: "Income",        type: "income"  },
  { id: 50, date: "2025-05-03", description: "House Rent",           amount:  18000, category: "Housing",       type: "expense" },
  { id: 51, date: "2025-05-05", description: "Grocery Shopping",     amount:   4700, category: "Food",          type: "expense" },
  { id: 52, date: "2025-05-08", description: "Electricity Bill",     amount:   2300, category: "Utilities",     type: "expense" },
  { id: 53, date: "2025-05-10", description: "Gym Membership",       amount:   1500, category: "Health",        type: "expense" },
  { id: 54, date: "2025-05-12", description: "Travel - Goa Trip",    amount:  14000, category: "Travel",        type: "expense" },
  { id: 55, date: "2025-05-15", description: "Freelance Project",    amount:  25000, category: "Income",        type: "income"  },
  { id: 56, date: "2025-05-18", description: "Petrol",               amount:   3100, category: "Transport",     type: "expense" },
  { id: 57, date: "2025-05-20", description: "Netflix Subscription", amount:    649, category: "Entertainment", type: "expense" },
  { id: 58, date: "2025-05-22", description: "Clothing Shopping",    amount:   3200, category: "Shopping",      type: "expense" },
  { id: 59, date: "2025-05-25", description: "Restaurant Lunch",     amount:   1600, category: "Food",          type: "expense" },
  { id: 60, date: "2025-05-28", description: "Mobile Recharge",      amount:    599, category: "Utilities",     type: "expense" },

  // ── June 2025 ────────────────────────────────────────────
  { id: 61, date: "2025-06-01", description: "Monthly Salary",       amount:  90000, category: "Income",        type: "income"  },
  { id: 62, date: "2025-06-02", description: "House Rent",           amount:  18000, category: "Housing",       type: "expense" },
  { id: 63, date: "2025-06-05", description: "Grocery Shopping",     amount:   5100, category: "Food",          type: "expense" },
  { id: 64, date: "2025-06-08", description: "Electricity Bill",     amount:   2600, category: "Utilities",     type: "expense" },
  { id: 65, date: "2025-06-10", description: "Freelance Project",    amount:  20000, category: "Income",        type: "income"  },
  { id: 66, date: "2025-06-12", description: "Medical Checkup",      amount:   1800, category: "Health",        type: "expense" },
  { id: 67, date: "2025-06-15", description: "Gym Membership",       amount:   1500, category: "Health",        type: "expense" },
  { id: 68, date: "2025-06-18", description: "Petrol",               amount:   3300, category: "Transport",     type: "expense" },
  { id: 69, date: "2025-06-20", description: "Online Course",        amount:   4999, category: "Education",     type: "expense" },
  { id: 70, date: "2025-06-22", description: "Restaurant Dinner",    amount:   2400, category: "Food",          type: "expense" },
  { id: 71, date: "2025-06-25", description: "Netflix Subscription", amount:    649, category: "Entertainment", type: "expense" },
  { id: 72, date: "2025-06-28", description: "Mobile Recharge",      amount:    599, category: "Utilities",     type: "expense" },
];

const CATEGORIES = [
  "Income", "Housing", "Food", "Utilities",
  "Health", "Transport", "Entertainment",
  "Shopping", "Education", "Insurance", "Travel"
];
