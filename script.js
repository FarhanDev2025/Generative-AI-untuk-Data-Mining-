// Loading Animation
window.addEventListener('load', () => {
    const loader = document.getElementById('loader');
    loader.style.opacity = '0';
    setTimeout(() => {
        loader.style.display = 'none';
        
        // Initialize AOS after loading is done to ensure correct calculations
        AOS.init({
            duration: 1000,
            once: true,
            offset: 100
        });
    }, 500);
});

// Dark Mode Toggle
const darkModeToggle = document.getElementById('darkModeToggle');
const htmlEl = document.documentElement;
const icon = darkModeToggle.querySelector('i');

// Check local storage for theme preference
const currentTheme = localStorage.getItem('theme');
if (currentTheme) {
    htmlEl.setAttribute('data-theme', currentTheme);
    if (currentTheme === 'light') {
        icon.classList.remove('fa-moon');
        icon.classList.add('fa-sun');
    }
}

darkModeToggle.addEventListener('click', () => {
    let theme = htmlEl.getAttribute('data-theme');
    if (theme === 'dark') {
        htmlEl.setAttribute('data-theme', 'light');
        localStorage.setItem('theme', 'light');
        icon.classList.remove('fa-moon');
        icon.classList.add('fa-sun');
    } else {
        htmlEl.setAttribute('data-theme', 'dark');
        localStorage.setItem('theme', 'dark');
        icon.classList.remove('fa-sun');
        icon.classList.add('fa-moon');
    }
});

// Back to Top Button
const backToTopBtn = document.getElementById("backToTopBtn");

window.onscroll = function() {
    scrollFunction();
};

function scrollFunction() {
    if (document.body.scrollTop > 300 || document.documentElement.scrollTop > 300) {
        backToTopBtn.style.display = "block";
    } else {
        backToTopBtn.style.display = "none";
    }
}

backToTopBtn.addEventListener('click', () => {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
});

// Smooth Scrolling for Navbar links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const targetId = this.getAttribute('href');
        if (targetId === '#') return;
        
        const targetElement = document.querySelector(targetId);
        if (targetElement) {
            targetElement.scrollIntoView({
                behavior: 'smooth'
            });
        }
    });
});

// Dashboard Charts Data (Chart.js)
// Global Chart settings
Chart.defaults.color = '#888';
Chart.defaults.font.family = 'Inter';

// 1. Sales Chart (Line)
const ctxSales = document.getElementById('salesChart').getContext('2d');
new Chart(ctxSales, {
    type: 'line',
    data: {
        labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
        datasets: [{
            label: 'Prediksi Penjualan (Juta)',
            data: [65, 59, 80, 81, 95, 110],
            borderColor: '#4361ee',
            backgroundColor: 'rgba(67, 97, 238, 0.2)',
            borderWidth: 2,
            tension: 0.4,
            fill: true
        }]
    },
    options: {
        responsive: true,
        plugins: {
            title: { display: true, text: 'Grafik Penjualan' }
        }
    }
});

// 2. Cluster Chart (Scatter)
const ctxCluster = document.getElementById('clusterChart').getContext('2d');
new Chart(ctxCluster, {
    type: 'scatter',
    data: {
        datasets: [{
            label: 'Cluster A',
            data: [{x: -10, y: 0}, {x: -8, y: 3}, {x: -5, y: 5}, {x: -7, y: -3}],
            backgroundColor: '#7209b7'
        },
        {
            label: 'Cluster B',
            data: [{x: 5, y: 5}, {x: 8, y: 2}, {x: 10, y: 8}, {x: 7, y: 9}],
            backgroundColor: '#4cc9f0'
        }]
    },
    options: {
        responsive: true,
        plugins: {
            title: { display: true, text: 'Grafik Cluster' }
        }
    }
});

// 3. Prediction Chart (Bar)
const ctxPrediction = document.getElementById('predictionChart').getContext('2d');
new Chart(ctxPrediction, {
    type: 'bar',
    data: {
        labels: ['Q1', 'Q2', 'Q3', 'Q4'],
        datasets: [{
            label: 'Pertumbuhan (%)',
            data: [12, 19, 15, 25],
            backgroundColor: '#f72585',
            borderRadius: 5
        }]
    },
    options: {
        responsive: true,
        plugins: {
            title: { display: true, text: 'Grafik Prediksi' }
        }
    }
});

// 4. Distribution Chart (Radar)
const ctxDistribution = document.getElementById('distributionChart').getContext('2d');
new Chart(ctxDistribution, {
    type: 'radar',
    data: {
        labels: ['Usia', 'Pendapatan', 'Loyalitas', 'Pembelian', 'Interaksi'],
        datasets: [{
            label: 'Segmen Premium',
            data: [80, 90, 70, 85, 60],
            backgroundColor: 'rgba(76, 201, 240, 0.4)',
            borderColor: '#4cc9f0',
            pointBackgroundColor: '#4cc9f0'
        }]
    },
    options: {
        responsive: true,
        plugins: {
            title: { display: true, text: 'Distribusi Data' }
        },
        scales: {
            r: {
                angleLines: { color: 'rgba(255,255,255,0.1)' },
                grid: { color: 'rgba(255,255,255,0.1)' }
            }
        }
    }
});

// 5. Demographics (Pie Chart)
const ctxPie = document.getElementById('pieChart').getContext('2d');
new Chart(ctxPie, {
    type: 'doughnut',
    data: {
        labels: ['Retail', 'Tech', 'Finance', 'Health'],
        datasets: [{
            data: [30, 40, 20, 10],
            backgroundColor: ['#4361ee', '#7209b7', '#f72585', '#4cc9f0'],
            borderWidth: 0
        }]
    },
    options: {
        responsive: true,
        plugins: {
            title: { display: true, text: 'Kategori Industri' },
            legend: { position: 'bottom' }
        },
        cutout: '70%'
    }
});
