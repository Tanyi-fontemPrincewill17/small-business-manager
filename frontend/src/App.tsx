import InventoryPage from './features/inventory/InventoryPage'
import SalesPage from './features/sales/SalesPage'
import { useState } from 'react'
import './App.css'

const navigation = [
  { name: 'Dashboard', icon: '▦' },
  { name: 'Sales', icon: '↗' },
  { name: 'Inventory', icon: '▤' },
  { name: 'Customers', icon: '♙' },
  { name: 'Payments', icon: '◇' },
  { name: 'Debts', icon: '◷' },
  { name: 'Reports', icon: '▥' },
]

const transactions = [
  { customer: 'John Mensah', item: 'Rice · 2 bags', amount: '45,000 FCFA', status: 'Paid' },
  { customer: 'Mary Asante', item: 'Cooking oil · 3 bottles', amount: '18,000 FCFA', status: 'Part-paid' },
  { customer: 'Peter Nfor', item: 'Sugar · 1 bag', amount: '32,000 FCFA', status: 'Debt' },
  { customer: 'Grace Etta', item: 'Soap · 5 pieces', amount: '7,500 FCFA', status: 'Paid' },
]

function App() {
  const [activePage, setActivePage] = useState('Dashboard')

  return (
    <div className="app-layout">
      <aside className="sidebar">
        <div className="brand">
          <div className="brand-icon">S</div>
          <div>
            <strong>SmallBiz</strong>
            <span>Business Manager</span>
          </div>
        </div>

        <div className="menu-label">WORKSPACE</div>

        <nav className="navigation">
          {navigation.map((item) => (
            <button
              key={item.name}
              className={`nav-item ${activePage === item.name ? 'active' : ''}`}
              onClick={() => setActivePage(item.name)}
            >
              <span className="nav-icon">{item.icon}</span>
              {item.name}
            </button>
          ))}
        </nav>

        <div className="sidebar-bottom">
          <div className="connection-status">
            <span className="online-dot" />
            <div>
              <strong>Offline ready</strong>
              <small>Your data is stored locally</small>
            </div>
          </div>
          <button className="nav-item settings-button" onClick={() => setActivePage('Settings')}>
            <span className="nav-icon">⚙</span>
            Settings
          </button>
        </div>
      </aside>

      <main className="main-content">
        <header className="topbar">
          <div>
            <div className="breadcrumb">Workspace / {activePage}</div>
            <h1>{activePage === 'Dashboard' ? 'Business overview' : activePage}</h1>
          </div>
          <div className="topbar-right">
            <span className="today-label">My business</span>
            <div className="avatar">PB</div>
          </div>
        </header>

        {activePage === 'Dashboard' ? (
          <>
            <section className="welcome-section">
              <div>
                <h2>Welcome back!</h2>
                <p>Here's what's happening with your business today.</p>
              </div>
              <span className="date-label">{new Date().toLocaleDateString()}</span>
            </section>

            <section className="stats-grid">
              <article className="stat-card">
                <div className="stat-heading">
                  <span>Total sales</span>
                  <span className="stat-icon purple">↗</span>
                </div>
                <strong className="stat-value">245,000 FCFA</strong>
                <span className="stat-note">Today's recorded sales</span>
              </article>

              <article className="stat-card">
                <div className="stat-heading">
                  <span>Payments received</span>
                  <span className="stat-icon green">✓</span>
                </div>
                <strong className="stat-value">180,000 FCFA</strong>
                <span className="stat-note">Money collected today</span>
              </article>

              <article className="stat-card">
                <div className="stat-heading">
                  <span>Outstanding debts</span>
                  <span className="stat-icon orange">◷</span>
                </div>
                <strong className="stat-value">65,000 FCFA</strong>
                <span className="stat-note">Awaiting customer payment</span>
              </article>

              <article className="stat-card">
                <div className="stat-heading">
                  <span>Inventory items</span>
                  <span className="stat-icon blue">▤</span>
                </div>
                <strong className="stat-value">128</strong>
                <span className="stat-note">Items currently recorded</span>
              </article>
            </section>

            <section className="dashboard-grid">
              <article className="panel transactions-panel">
                <div className="panel-heading">
                  <div>
                    <h3>Recent transactions</h3>
                    <p>Your latest recorded sales</p>
                  </div>
                  <button className="text-button" onClick={() => setActivePage('Sales')}>
                    View all
                  </button>
                </div>

                <div className="transaction-list">
                  {transactions.map((transaction) => (
                    <div className="transaction-row" key={transaction.customer}>
                      <div className="customer-avatar">
                        {transaction.customer.charAt(0)}
                      </div>
                      <div className="transaction-info">
                        <strong>{transaction.customer}</strong>
                        <span>{transaction.item}</span>
                      </div>
                      <div className="transaction-payment">
                        <strong>{transaction.amount}</strong>
                        <span className={`status ${transaction.status.toLowerCase()}`}>
                          {transaction.status}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </article>

              <article className="panel stock-panel">
                <div className="panel-heading">
                  <div>
                    <h3>Stock overview</h3>
                    <p>Inventory requiring attention</p>
                  </div>
                  <button className="text-button" onClick={() => setActivePage('Inventory')}>
                    Inventory
                  </button>
                </div>

                <div className="stock-alert">
                  <div className="stock-alert-icon">!</div>
                  <div>
                    <strong>Low stock alert</strong>
                    <p>Some items are running low.</p>
                  </div>
                </div>

                <div className="stock-item">
                  <div><strong>Cooking oil</strong><span>5 bottles remaining</span></div>
                  <span className="stock-warning">Low</span>
                </div>
                <div className="stock-item">
                  <div><strong>Rice</strong><span>18 bags remaining</span></div>
                  <span className="stock-good">Good</span>
                </div>
                <div className="stock-item">
                  <div><strong>Sugar</strong><span>3 bags remaining</span></div>
                  <span className="stock-warning">Low</span>
                </div>
              </article>
            </section>

            <footer className="dashboard-footer">
              <span>Small Business Manager</span>
              <span>Offline-first business management</span>
            </footer>
          </>
      ) : activePage === 'Inventory' ? (
        <InventoryPage />
      ) : activePage === 'Sales' ? (
        <SalesPage />
      ) : (
        <section className="coming-soon panel">
          <div className="coming-soon-icon">✦</div>
          <h2>{activePage}</h2>
          <p>This section is part of the application plan and will be developed next.</p>
          <button className="primary-button" onClick={() => setActivePage('Dashboard')}>
            Return to dashboard
          </button>
        </section>
      )}
      </main>
    </div>
  )
}

export default App
