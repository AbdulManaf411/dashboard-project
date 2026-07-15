// ============================================
//   DARK MODE
// ============================================
const themeToggleBtns = [
    document.getElementById('desktopThemeToggle'),
    document.getElementById('mobileThemeToggle')
];

function initTheme() {
    const savedTheme = localStorage.getItem('theme');
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;

    if (savedTheme === 'dark' || (!savedTheme && prefersDark)) {
        document.documentElement.classList.add('dark');
    }
}

function toggleTheme() {
    const isDark = document.documentElement.classList.toggle('dark');
    localStorage.setItem('theme', isDark ? 'dark' : 'light');
    updateChartsTheme();
}

themeToggleBtns.forEach(btn => {
    if (btn) btn.addEventListener('click', toggleTheme);
});

initTheme();

// ============================================
//   SIDEBAR
// ============================================
const mobileMenuBtn = document.getElementById('mobileMenuBtn');
const closeSidebarBtn = document.getElementById('closeSidebar');
const sidebar = document.getElementById('sidebar');
const sidebarOverlay = document.getElementById('sidebarOverlay');

function openSidebar() {
    sidebar.classList.add('open');
    sidebarOverlay.classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeSidebarFn() {
    sidebar.classList.remove('open');
    sidebarOverlay.classList.remove('active');
    document.body.style.overflow = '';
}

if (mobileMenuBtn) mobileMenuBtn.addEventListener('click', openSidebar);
if (closeSidebarBtn) closeSidebarBtn.addEventListener('click', closeSidebarFn);
if (sidebarOverlay) sidebarOverlay.addEventListener('click', closeSidebarFn);

// Close sidebar on window resize to desktop
window.addEventListener('resize', () => {
    if (window.innerWidth >= 1024) {
        closeSidebarFn();
    }
});

// ============================================
//   ORDERS TABLE DATA
// ============================================
const orders = [
    {
        id: '#ORD-7523',
        customer: 'Semran',
        avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=50&h=50&fit=crop&crop=face',
        product: 'MacBook Pro M3',
        amount: '$2,499',
        status: 'completed',
        date: 'Jul 14, 2026'
    },
    {
        id: '#ORD-7522',
        customer: 'Sohail',
        avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=50&h=50&fit=crop&crop=face',
        product: 'iPhone 16 Pro',
        amount: '$1,199',
        status: 'pending',
        date: 'Jul 13, 2026'
    },
    {
        id: '#ORD-7521',
        customer: 'Rani',
        avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=50&h=50&fit=crop&crop=face',
        product: 'AirPods Max',
        amount: '$549',
        status: 'shipped',
        date: 'Jul 13, 2026'
    },
    {
        id: '#ORD-7520',
        customer: 'Zain Malik',
        avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=50&h=50&fit=crop&crop=face',
        product: 'iPad Air',
        amount: '$899',
        status: 'completed',
        date: 'Jul 12, 2026'
    },
    {
        id: '#ORD-7519',
        customer: 'Leesa',
        avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=50&h=50&fit=crop&crop=face',
        product: 'Apple Watch Ultra',
        amount: '$799',
        status: 'cancelled',
        date: 'Jul 12, 2026'
    }
];

const statusClasses = {
    completed: 'status-completed',
    pending: 'status-pending',
    shipped: 'status-shipped',
    cancelled: 'status-cancelled'
};

function renderTable() {
    const tbody = document.getElementById('ordersTableBody');
    if (!tbody) return;

    tbody.innerHTML = orders.map(order => `
        <tr>
            <td><span class="order-id">${order.id}</span></td>
            <td>
                <div class="customer-cell">
                    <img src="${order.avatar}" alt="" class="customer-avatar" loading="lazy">
                    <span class="customer-name">${order.customer}</span>
                </div>
            </td>
            <td>${order.product}</td>
            <td class="amount-cell">${order.amount}</td>
            <td>
                <span class="status-badge ${statusClasses[order.status]}">
                    ${order.status.charAt(0).toUpperCase() + order.status.slice(1)}
                </span>
            </td>
            <td class="text-right">${order.date}</td>
        </tr>
    `).join('');
}

renderTable();

// ============================================
//   CHARTS
// ============================================
let revenueChart = null;
let trafficChart = null;

function getChartColors() {
    const isDark = document.documentElement.classList.contains('dark');
    return {
        grid: isDark ? 'rgba(255, 255, 255, 0.06)' : 'rgba(0, 0, 0, 0.05)',
        text: isDark ? '#94a3b8' : '#6b7280',
        tooltipBg: isDark ? '#1e293b' : '#ffffff',
        tooltipText: isDark ? '#f1f5f9' : '#111827',
        tooltipBorder: isDark ? '#334155' : '#e5e7eb'
    };
}

function initCharts() {
    const colors = getChartColors();

    // Revenue Line Chart
    const revenueCanvas = document.getElementById('revenueChart');
    if (!revenueCanvas) return;

    const revenueCtx = revenueCanvas.getContext('2d');
    const revenueGradient = revenueCtx.createLinearGradient(0, 0, 0, 300);
    revenueGradient.addColorStop(0, 'rgba(99, 102, 241, 0.25)');
    revenueGradient.addColorStop(1, 'rgba(99, 102, 241, 0)');

    revenueChart = new Chart(revenueCtx, {
        type: 'line',
        data: {
            labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
            datasets: [{
                label: 'Revenue',
                data: [42000, 48000, 45000, 52000, 58000, 64000],
                borderColor: '#6366f1',
                backgroundColor: revenueGradient,
                borderWidth: 3,
                fill: true,
                tension: 0.4,
                pointRadius: 5,
                pointHoverRadius: 8,
                pointBackgroundColor: '#6366f1',
                pointBorderColor: '#ffffff',
                pointBorderWidth: 2,
                pointHoverBackgroundColor: '#ffffff',
                pointHoverBorderColor: '#6366f1',
                pointHoverBorderWidth: 3
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: { display: false },
                tooltip: {
                    backgroundColor: colors.tooltipBg,
                    titleColor: colors.tooltipText,
                    bodyColor: colors.tooltipText,
                    borderColor: colors.tooltipBorder,
                    borderWidth: 1,
                    padding: 12,
                    cornerRadius: 8,
                    displayColors: false,
                    callbacks: {
                        label: (ctx) => '$' + ctx.parsed.y.toLocaleString()
                    }
                }
            },
            scales: {
                x: {
                    grid: { display: false },
                    ticks: {
                        color: colors.text,
                        font: { size: 12, family: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif' }
                    }
                },
                y: {
                    grid: {
                        color: colors.grid,
                        borderDash: [5, 5]
                    },
                    ticks: {
                        color: colors.text,
                        font: { size: 12 },
                        callback: (val) => '$' + (val / 1000) + 'k'
                    },
                    beginAtZero: true,
                    border: { display: false }
                }
            },
            interaction: {
                intersect: false,
                mode: 'index'
            },
            animation: {
                duration: 1000,
                easing: 'easeOutQuart'
            }
        }
    });

    // Traffic Doughnut Chart
    const trafficCanvas = document.getElementById('trafficChart');
    if (!trafficCanvas) return;

    const trafficCtx = trafficCanvas.getContext('2d');

    trafficChart = new Chart(trafficCtx, {
        type: 'doughnut',
        data: {
            labels: ['Direct', 'Social', 'Organic', 'Referral'],
            datasets: [{
                data: [42, 28, 20, 10],
                backgroundColor: ['#6366f1', '#a855f7', '#10b981', '#f59e0b'],
                borderWidth: 0,
                hoverOffset: 8
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            cutout: '72%',
            plugins: {
                legend: { display: false },
                tooltip: {
                    backgroundColor: colors.tooltipBg,
                    titleColor: colors.tooltipText,
                    bodyColor: colors.tooltipText,
                    borderColor: colors.tooltipBorder,
                    borderWidth: 1,
                    padding: 12,
                    cornerRadius: 8,
                    callbacks: {
                        label: (ctx) => ctx.label + ': ' + ctx.parsed + '%'
                    }
                }
            },
            animation: {
                animateRotate: true,
                duration: 1200,
                easing: 'easeOutQuart'
            }
        }
    });
}

function updateChartsTheme() {
    if (!revenueChart || !trafficChart) return;

    const colors = getChartColors();

    // Update tooltip styles
    [revenueChart, trafficChart].forEach(chart => {
        chart.options.plugins.tooltip.backgroundColor = colors.tooltipBg;
        chart.options.plugins.tooltip.titleColor = colors.tooltipText;
        chart.options.plugins.tooltip.bodyColor = colors.tooltipText;
        chart.options.plugins.tooltip.borderColor = colors.tooltipBorder;
    });

    // Update axis styles
    revenueChart.options.scales.x.ticks.color = colors.text;
    revenueChart.options.scales.y.ticks.color = colors.text;
    revenueChart.options.scales.y.grid.color = colors.grid;

    revenueChart.update('none'); // Update without animation for instant theme switch
    trafficChart.update('none');
}

// Initialize charts when DOM is ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initCharts);
} else {
    initCharts();
}

// ============================================
//   SCROLL ANIMATIONS (Intersection Observer)
// ============================================
function initScrollAnimations() {
    const statCards = document.querySelectorAll('.stat-card');

    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry, index) => {
            if (entry.isIntersecting) {
                // Staggered animation delay
                setTimeout(() => {
                    entry.target.classList.add('visible');
                }, index * 100);
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    });

    statCards.forEach(card => observer.observe(card));
}

// Initialize animations when DOM is ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initScrollAnimations);
} else {
    initScrollAnimations();
}

// ============================================
//   NAV ITEM ACTIVE STATE
// ============================================
const navItems = document.querySelectorAll('.nav-item');
navItems.forEach(item => {
    item.addEventListener('click', (e) => {
        e.preventDefault();
        navItems.forEach(n => n.classList.remove('active'));
        item.classList.add('active');

        // Close mobile sidebar after selection
        if (window.innerWidth < 1024) {
            closeSidebarFn();
        }
    });
});

// ============================================
//   KEYBOARD SHORTCUTS
// ============================================
document.addEventListener('keydown', (e) => {
    // ESC to close sidebar
    if (e.key === 'Escape') {
        closeSidebarFn();
    }

    // Ctrl/Cmd + K to focus search
    if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
        e.preventDefault();
        const searchInput = document.querySelector('.search-box input');
        if (searchInput) searchInput.focus();
    }
});

// ============================================
//   CHART SELECT INTERACTION
// ============================================
const chartSelect = document.querySelector('.chart-select');
if (chartSelect) {
    chartSelect.addEventListener('change', (e) => {
        // Simulate data update based on selection
        const period = e.target.value;
        let newData, newLabels;

        if (period === 'Last Year') {
            newLabels = ['Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec', 'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'];
            newData = [38000, 42000, 39000, 45000, 48000, 52000, 42000, 48000, 45000, 52000, 58000, 64000];
        } else if (period === 'All Time') {
            newLabels = ['2021', '2022', '2023', '2024', '2025', '2026'];
            newData = [120000, 180000, 250000, 320000, 450000, 580000];
        } else {
            newLabels = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'];
            newData = [42000, 48000, 45000, 52000, 58000, 64000];
        }

        if (revenueChart) {
            revenueChart.data.labels = newLabels;
            revenueChart.data.datasets[0].data = newData;
            revenueChart.update();
        }
    });
}

// ============================================
//   PAGINATION INTERACTION
// ============================================
const paginationBtns = document.querySelectorAll('.pagination-btn');
paginationBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        if (btn.disabled) return;

        paginationBtns.forEach(b => {
            b.classList.remove('pagination-btn-active');
        });

        if (!btn.textContent.includes('Prev') && !btn.textContent.includes('Next')) {
            btn.classList.add('pagination-btn-active');
        }
    });
});