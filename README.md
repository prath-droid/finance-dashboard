FinTrack - Personal Finance Dashboard
This is my frontend assignment project. I built a finance dashboard where you can track your income, expenses and get a basic idea of your spending habits. No backend, no login, just frontend with some mock data I made up.

What I used:

HTML, CSS, JavaScript
Bootstrap 5 for layout and components
React 18 (loaded via CDN, no npm needed)
ApexCharts for the graphs
Bootstrap Icons for icons
localStorage to save data between sessions

I didn't use any build tools like Webpack or Vite. Everything runs directly in the browser by just opening the HTML file.

Folder Structure
All files are in the same folder, no subfolders.
finance-dashboard/
├── index.html
├── transactions.html
├── insights.html
├── style.css
├── data.js
├── state.js
├── utils.js
└── README.md

Pages
index.html — the main dashboard page
shows 4 summary cards (balance, income, expenses, savings rate), a bar chart comparing monthly income vs expenses, a donut chart for category wise spending, and the 8 most recent transactions.
transactions.html — full transaction list
has all 72 transactions in a table. you can search, filter by type/category/date, sort by clicking any column header, and paginate through records. if you switch to admin mode you also get add, edit and delete buttons.
insights.html — spending analysis
shows some insight cards like top spending category and average monthly expense, a net balance trend chart, category breakdown with progress bars, a stacked bar chart for top 5 categories per month, and a month comparison table.

Mock Data
I created 72 transactions from January 2025 to June 2025. The categories I used are:
Income, Housing, Food, Utilities, Health, Transport, Entertainment, Shopping, Education, Insurance, Travel
Salary is 85,000/month (goes to 90,000 in June), with additional freelance income each month. Rent is 18,000 fixed. Rest are variable expenses.

Role Based UI
I simulated two roles using a dropdown in the navbar:

Viewer - can only see the data, no edit options
Admin - gets add, edit and delete buttons on the transactions page

The role is saved in localStorage so it stays even if you refresh the page.

Dark Mode
I tried implementing dark mode using a CSS data-theme attribute on the html element and toggling it with JavaScript. The toggle button is there in the navbar and the CSS variables for dark mode are written as well. It works partially .

How to Run
Easiest way - just open index.html in your browser. But sometimes charts won't load on file:// protocol.
Better way - use VS Code with the Live Server extension:

Install Live Server extension in VS Code
Open the project folder
Right click on index.html
Click "Open with Live Server"
It opens at localhost:5500


Colors I used
NameHexOlive
 Leaf#606c38Black
  Forest#283618
  Cornsilk#fefae0
  Sunlit
   Clay#dda15e
   Copperwood#bc6c25


Notes

The localStorage key is fintrack_state. If something breaks just clear your browser storage and it resets to the original mock data.
React is used via CDN with Babel Standalone so JSX works without any build step. I know this isn't how you'd do it in production but it works fine for this project.
state.js handles all the data logic and localStorage syncing.
utils.js has shared functions like formatting rupees, computing summaries and wiring up the navbar.