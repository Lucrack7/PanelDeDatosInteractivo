// Función para generar datos de muestra
function generateSampleData(days) {
    const data = [];
    const labels = [];
    for (let i = 0; i < days; i++) {
        const date = new Date();
        date.setDate(date.getDate() - (days - 1 - i));
        labels.push(date.toISOString().split('T')[0]);
        data.push(Math.floor(Math.random() * 500) + 100);
    }
    return { labels, data };
}

// Datos de ejemplo para diferentes rangos de tiempo
const allData = {
    'last_7_days': generateSampleData(7),
    'last_30_days': generateSampleData(30),
    'last_90_days': generateSampleData(90),
    'this_year': generateSampleData(365),
};

const categoryData = {
    'all': [1500, 2200, 1800],
    'electronics': [800, 600, 400],
    'clothing': [500, 1200, 700],
    'home_goods': [200, 400, 700],
};

let revenueChart, categoryChart;

// Función para inicializar las gráficas
function initCharts() {
    const revenueCtx = document.getElementById('revenue-chart').getContext('2d');
    revenueChart = new Chart(revenueCtx, {
        type: 'line',
        data: {
            labels: [],
            datasets: [{
                label: 'Ingresos Diarios',
                data: [],
                borderColor: 'rgb(79, 70, 229)',
                backgroundColor: 'rgba(79, 70, 229, 0.2)',
                fill: true,
                tension: 0.4
            }]
        },
        options: {
            responsive: true,
            plugins: {
                legend: { display: false },
                tooltip: { mode: 'index', intersect: false }
            },
            scales: {
                x: { type: 'time', time: { unit: 'day' } },
                y: { beginAtZero: true }
            }
        }
    });

    const categoryCtx = document.getElementById('category-chart').getContext('2d');
    categoryChart = new Chart(categoryCtx, {
        type: 'doughnut',
        data: {
            labels: ['Electrónicos', 'Ropa', 'Artículos para el hogar'],
            datasets: [{
                label: 'Ventas por Categoría',
                data: [],
                backgroundColor: [
                    'rgb(234, 88, 12)',
                    'rgb(34, 197, 94)',
                    'rgb(129, 230, 217)'
                ],
                hoverOffset: 4
            }]
        },
        options: {
            responsive: true,
            plugins: {
                legend: { position: 'bottom' }
            }
        }
    });
}

// Función para actualizar las gráficas
function updateCharts() {
    const dateRange = document.getElementById('date-range').value;
    const productCategory = document.getElementById('product-category').value;

    // Actualizar gráfica de ingresos
    const selectedRevenueData = allData[dateRange];
    revenueChart.data.labels = selectedRevenueData.labels;
    revenueChart.data.datasets[0].data = selectedRevenueData.data;
    revenueChart.update();

    // Actualizar gráfica de categorías
    let selectedCategoryData;
    if (productCategory === 'all') {
        selectedCategoryData = [
            categoryData.electronics.reduce((a, b) => a + b, 0),
            categoryData.clothing.reduce((a, b) => a + b, 0),
            categoryData.home_goods.reduce((a, b) => a + b, 0),
        ];
    } else {
        selectedCategoryData = categoryData[productCategory];
    }
    categoryChart.data.datasets[0].data = selectedCategoryData;
    categoryChart.update();
}

// Lógica del modo oscuro/claro
const themeToggle = document.getElementById('theme-toggle');
const moonIcon = document.getElementById('moon-icon');
const sunIcon = document.getElementById('sun-icon');

themeToggle.addEventListener('click', () => {
    document.body.classList.toggle('dark-mode');
    if (document.body.classList.contains('dark-mode')) {
        localStorage.setItem('theme', 'dark');
        moonIcon.classList.add('hidden');
        sunIcon.classList.remove('hidden');
    } else {
        localStorage.setItem('theme', 'light');
        moonIcon.classList.remove('hidden');
        sunIcon.classList.add('hidden');
    }
    // Actualizar los colores de Chart.js
    updateChartColors();
});

function updateChartColors() {
    const isDarkMode = document.body.classList.contains('dark-mode');
    const textColor = isDarkMode ? '#e0e0e0' : '#4a4a4a';
    const gridColor = isDarkMode ? '#4a4a4a' : '#e5e7eb';

    // Actualizar Chart.js
    Chart.defaults.color = textColor;
    Chart.defaults.borderColor = gridColor;

    revenueChart.update();
    categoryChart.update();
}

// Cargar el tema guardado
if (localStorage.getItem('theme') === 'dark') {
    document.body.classList.add('dark-mode');
    moonIcon.classList.add('hidden');
    sunIcon.classList.remove('hidden');
} else {
    document.body.classList.remove('dark-mode');
    moonIcon.classList.remove('hidden');
    sunIcon.classList.add('hidden');
}

// Event listeners para los filtros
document.getElementById('date-range').addEventListener('change', updateCharts);
document.getElementById('product-category').addEventListener('change', updateCharts);
document.getElementById('region').addEventListener('change', updateCharts); // No implementado en la lógica de datos de muestra, pero se incluye para demostrar la funcionalidad

// Inicializar la aplicación
window.onload = () => {
    initCharts();
    updateCharts();
    updateChartColors();
};
