const { useState, useEffect, useRef } = React;

const StatCard = ({ label, value, trend, trendUp }) => (
    <div className="stat-card">
        <div className="stat-label">{label}</div>
        <div className="stat-value">{value}</div>
        <div className={`stat-trend ${trendUp ? 'trend-up' : 'trend-down'}`}>
            {trendUp ? '↑' : '↓'} {trend}
            <span style={{ color: 'var(--text-muted)', marginLeft: '4px' }}>vs last month</span>
        </div>
    </div>
);

const Dashboard = () => {
    const lineChartRef = useRef(null);
    const pieChartRef = useRef(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        // Simulate loading
        setTimeout(() => setLoading(false), 800);

        const ctxLine = document.getElementById('lineChart');
        const ctxPie = document.getElementById('pieChart');

        if (ctxLine) {
            new Chart(ctxLine, {
                type: 'line',
                data: {
                    labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul'],
                    datasets: [{
                        label: 'Active Users',
                        data: [1200, 1900, 1700, 2500, 2800, 3200, 4100],
                        borderColor: '#38bdf8',
                        backgroundColor: 'rgba(56, 189, 248, 0.1)',
                        fill: true,
                        tension: 0.4
                    }]
                },
                options: {
                    responsive: true,
                    maintainAspectRatio: false,
                    plugins: { legend: { display: false } },
                    scales: {
                        y: { grid: { color: '#334155' }, ticks: { color: '#94a3b8' } },
                        x: { grid: { display: false }, ticks: { color: '#94a3b8' } }
                    }
                }
            });
        }

        if (ctxPie) {
            new Chart(ctxPie, {
                type: 'doughnut',
                data: {
                    labels: ['Direct', 'Organic', 'Referral', 'Social'],
                    datasets: [{
                        data: [40, 30, 20, 10],
                        backgroundColor: ['#38bdf8', '#818cf8', '#c084fc', '#fb7185'],
                        borderWidth: 0
                    }]
                },
                options: {
                    responsive: true,
                    maintainAspectRatio: false,
                    plugins: { legend: { position: 'bottom', labels: { color: '#94a3b8', padding: 20 } } }
                }
            });
        }
    }, []);

    if (loading) {
        return <div style={{ display: 'flex', height: '100vh', alignItems: 'center', justifyContent: 'center', color: 'var(--accent)', fontSize: '1.5rem' }}>Loading Analytics...</div>;
    }

    const users = [
        { id: 1, name: 'Alex Rivera', email: 'alex@example.com', status: 'Active', plan: 'Pro' },
        { id: 2, name: 'Sarah Chen', email: 'sarah@example.com', status: 'Active', plan: 'Free' },
        { id: 3, name: 'Mike Johnson', email: 'mike@example.com', status: 'Churned', plan: 'Pro' },
        { id: 4, name: 'Emma Wilson', email: 'emma@example.com', status: 'Active', plan: 'Enterprise' },
        { id: 5, name: 'David Kim', email: 'david@example.com', status: 'Active', plan: 'Free' },
    ];

    return (
        <div className="app-container">
            <aside className="sidebar">
                <div className="logo"><span>📊</span> InsightAnalytics</div>
                <ul className="nav-links">
                    <li className="nav-item active">🏠 Dashboard</li>
                    <li className="nav-item">👥 User Base</li>
                    <li className="nav-item">📈 Conversion</li>
                    <li className="nav-item">⚙️ Settings</li>
                </ul>
            </aside>
            
            <main className="main-content">
                <header className="header">
                    <div>
                        <h1>Overview</h1>
                        <p style={{ color: 'var(--text-muted)' }}>Welcome back, Admin. Here is what's happening today.</p>
                    </div>
                    <div className="user-profile">
                        <div className="avatar">AD</div>
                        <span>Admin User</span>
                    </div>
                </header>

                <div className="stats-grid">
                    <StatCard label="Total Users" value="12,842" trend="12%" trendUp={true} />
                    <StatCard label="Avg. Session" value="4m 32s" trend="5%" trendUp={false} />
                    <StatCard label="Bounce Rate" value="42.3%" trend="2.1%" trendUp={false} />
                    <StatCard label="Conversion" value="3.4%" trend="0.8%" trendUp={true} />
                </div>

                <div className="charts-grid">
                    <div className="chart-container">
                        <div className="chart-title">User Growth</div>
                        <canvas id="lineChart"></canvas>
                    </div>
                    <div className="chart-container">
                        <div className="chart-title">Traffic Sources</div>
                        <canvas id="pieChart"></canvas>
                    </div>
                </div>

                <div className="table-container">
                    <div style={{ padding: '1.5rem', fontWeight: 600, fontSize: '1.1rem' }}>Recent User Activity</div>
                    <table>
                        <thead>
                            <tr>
                                <th>User</th>
                                <th>Email</th>
                                <th>Plan</th>
                                <th>Status</th>
                            </tr>
                        </thead>
                        <tbody>
                            {users.map(user => (
                                <tr key={user.id}>
                                    <td>{user.name}</td>
                                    <td>{user.email}</td>
                                    <td>{user.plan}</td>
                                    <td>
                                        <span className={`badge ${user.status === 'Active' ? 'badge-active' : 'badge-churned'}`}>
                                            {user.status}
                                        </span>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </main>
        </div>
    );
};

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<Dashboard />);