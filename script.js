// Sample data for testing - remove this later
if (!localStorage.getItem('applications')) {
    const sampleData = [
        { id: 1, company: 'Google', position: 'Junior Developer', date: '2026-01-15', status: 'Rejected' },
        { id: 2, company: 'Microsoft', position: 'Frontend Dev', date: '2026-02-10', status: 'Interview' },
        { id: 3, company: 'Amazon', position: 'Web Developer', date: '2026-02-20', status: 'Applied' },
        { id: 4, company: 'Netflix', position: 'UI Developer', date: '2026-03-05', status: 'Offer' },
        { id: 5, company: 'Meta', position: 'React Developer', date: '2026-03-18', status: 'Applied' },
        { id: 6, company: 'Takealot', position: 'Junior Dev', date: '2026-04-02', status: 'Interview' },
        { id: 7, company: 'Vodacom', position: 'Web Dev', date: '2026-04-15', status: 'Rejected' },
        { id: 8, company: 'FNB', position: 'Frontend Dev', date: '2026-05-01', status: 'Applied' }
    ];
    localStorage.setItem('applications', JSON.stringify(sampleData));
}
// Load applications from Job Tracker localStorage
const applications = JSON.parse(localStorage.getItem('applications')) || [];

const noData = document.getElementById('noData');

// If no data, show message and hide charts
if (applications.length === 0) {
    noData.style.display = 'block';
    document.querySelector('.stats').style.display = 'none';
    document.querySelectorAll('.charts-row').forEach(row => row.style.display = 'none');
} else {
    noData.style.display = 'none';
    updateStats();
    renderStatusChart();
    renderMonthChart();
    renderActivityChart();
}

// ---- STATS ----
function updateStats() {
    const total = applications.length;
    const interviews = applications.filter(a => a.status === 'Interview' || a.status === 'Offer').length;
    const offers = applications.filter(a => a.status === 'Offer').length;
    const pending = applications.filter(a => a.status === 'Applied').length;

    document.getElementById('totalApps').textContent = total;
    document.getElementById('interviewRate').textContent = total > 0 ? Math.round((interviews / total) * 100) + '%' : '0%';
    document.getElementById('offerRate').textContent = total > 0 ? Math.round((offers / total) * 100) + '%' : '0%';
    document.getElementById('pendingApps').textContent = pending;
}

// ---- STATUS DOUGHNUT CHART ----
function renderStatusChart() {
    const statuses = ['Applied', 'Interview', 'Offer', 'Rejected'];
    const counts = statuses.map(s => applications.filter(a => a.status === s).length);

    const ctx = document.getElementById('statusChart').getContext('2d');
    new Chart(ctx, {
        type: 'doughnut',
        data: {
            labels: statuses,
            datasets: [{
                data: counts,
                backgroundColor: ['#4a90e2', '#f0a500', '#27ae60', '#e74c3c'],
                borderWidth: 2,
                borderColor: '#fff'
            }]
        },
        options: {
            responsive: true,
            plugins: {
                legend: {
                    position: 'bottom'
                }
            }
        }
    });
}

// ---- APPLICATIONS BY MONTH BAR CHART ----
function renderMonthChart() {
    const monthNames = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun',
                        'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    const monthlyCounts = new Array(12).fill(0);
    applications.forEach(app => {
        if (app.date) {
            const month = new Date(app.date).getMonth();
            monthlyCounts[month]++;
        }
    });
    const ctx = document.getElementById('monthChart').getContext('2d');
    new Chart(ctx, {
        type: 'bar',
        data: {
            labels: monthNames,
            datasets: [{
                label: 'Applications',
                data: monthlyCounts,
                backgroundColor: '#4a90e2',
                borderRadius: 6
            }]
        },
        options: {
            responsive: true,
            plugins: { legend: { display: false } },
            scales: { y: { beginAtZero: true, ticks: { stepSize: 1 } } }
        }
    });
}

// ---- ACTIVITY LINE CHART ----
function renderActivityChart() {
    const sorted = [...applications]
        .filter(a => a.date)
        .sort((a, b) => new Date(a.date) - new Date(b.date));
    const labels = sorted.map(a => a.date);
    const data = sorted.map((_, index) => index + 1);
    const ctx = document.getElementById('activityChart').getContext('2d');
    new Chart(ctx, {
        type: 'line',
        data: {
            labels: labels,
            datasets: [{
                label: 'Total Applications',
                data: data,
                borderColor: '#4a90e2',
                backgroundColor: 'rgba(74, 144, 226, 0.1)',
                borderWidth: 2,
                fill: true,
                tension: 0.4,
                pointBackgroundColor: '#4a90e2'
            }]
        },
        options: {
            responsive: true,
            plugins: { legend: { display: false } },
            scales: { y: { beginAtZero: true, ticks: { stepSize: 1 } } }
        }
    });
}