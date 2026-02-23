// Funkcje sterowania maszyną
function startMachine() {
    console.log('START - Wysłano komendę do PLC');
    alert('Maszyna uruchomiona');
    // Tu będzie komunikacja z PLC Mitsubishi FX5U
}

function stopMachine() {
    console.log('STOP - Wysłano komendę do PLC');
    alert('Maszyna zatrzymana');
    // Tu będzie komunikacja z PLC Mitsubishi FX5U
}

function resetMachine() {
    console.log('RESET - Wysłano komendę do PLC');
    alert('Maszyna zresetowana');
    // Tu będzie komunikacja z PLC Mitsubishi FX5U
}

// Toggle submenu
function toggleSubmenu(event) {
    event.preventDefault();
    const menuItem = event.target.parentElement;
    const submenu = menuItem.querySelector('.submenu');
    
    if (submenu) {
        submenu.classList.toggle('open');
    }
}

// Toggle mobile menu
function toggleMobileMenu() {
    const sidebar = document.querySelector('.sidebar');
    const menuToggle = document.querySelector('.menu-toggle');
    const overlay = document.querySelector('.menu-overlay');
    
    sidebar.classList.toggle('active');
    menuToggle.classList.toggle('active');
    overlay.classList.toggle('active');
}

// Zamknij mobile menu
function closeMobileMenu() {
    const sidebar = document.querySelector('.sidebar');
    const menuToggle = document.querySelector('.menu-toggle');
    const overlay = document.querySelector('.menu-overlay');
    
    sidebar.classList.remove('active');
    menuToggle.classList.remove('active');
    overlay.classList.remove('active');
}

// Zamknij menu po kliknięciu poza nim (mobile)
document.addEventListener('click', function(event) {
    const sidebar = document.querySelector('.sidebar');
    const menuToggle = document.querySelector('.menu-toggle');
    
    if (sidebar && menuToggle && window.innerWidth <= 768) {
        if (!sidebar.contains(event.target) && !menuToggle.contains(event.target)) {
            closeMobileMenu();
        }
    }
});

// Zamknij menu po kliknięciu w link (mobile)
document.addEventListener('DOMContentLoaded', function() {
    const menuLinks = document.querySelectorAll('.sidebar a');
    menuLinks.forEach(link => {
        link.addEventListener('click', function() {
            if (window.innerWidth <= 768) {
                closeMobileMenu();
            }
        });
    });
});

// Konfiguracja wykresów
const chartConfig = {
    responsive: true,
    maintainAspectRatio: true,
    plugins: {
        legend: {
            display: false
        }
    },
    scales: {
        y: {
            grid: {
                color: '#252525'
            },
            ticks: {
                color: '#888888'
            }
        },
        x: {
            grid: {
                color: '#252525'
            },
            ticks: {
                color: '#888888'
            }
        }
    }
};

// Generowanie przykładowych danych
function generateTimeLabels(count = 10) {
    const labels = [];
    const now = new Date();
    for (let i = count - 1; i >= 0; i--) {
        const time = new Date(now - i * 60000); // Co minutę
        labels.push(time.toLocaleTimeString('pl-PL', { hour: '2-digit', minute: '2-digit' }));
    }
    return labels;
}

function generateRandomData(count = 10, min = 20, max = 80) {
    return Array.from({ length: count }, () => Math.random() * (max - min) + min);
}

// Wykres 1 - Temperatura wody wejściowej
const ctx1 = document.getElementById('tempChart1').getContext('2d');
const tempChart1 = new Chart(ctx1, {
    type: 'line',
    data: {
        labels: generateTimeLabels(),
        datasets: [{
            label: 'Temperatura °C',
            data: generateRandomData(10, 45, 55),
            borderColor: '#00ff88',
            backgroundColor: 'rgba(0, 255, 136, 0.1)',
            borderWidth: 2,
            tension: 0.4,
            fill: true,
            pointRadius: 3,
            pointBackgroundColor: '#00ff88'
        }]
    },
    options: chartConfig
});

// Wykres 2 - Temperatura wody wyjściowej
const ctx2 = document.getElementById('tempChart2').getContext('2d');
const tempChart2 = new Chart(ctx2, {
    type: 'line',
    data: {
        labels: generateTimeLabels(),
        datasets: [{
            label: 'Temperatura °C',
            data: generateRandomData(10, 65, 75),
            borderColor: '#00ff88',
            backgroundColor: 'rgba(0, 255, 136, 0.1)',
            borderWidth: 2,
            tension: 0.4,
            fill: true,
            pointRadius: 3,
            pointBackgroundColor: '#00ff88'
        }]
    },
    options: chartConfig
});

// Wykres 3 - Ciśnienie
const ctx3 = document.getElementById('pressureChart').getContext('2d');
const pressureChart = new Chart(ctx3, {
    type: 'line',
    data: {
        labels: generateTimeLabels(),
        datasets: [{
            label: 'Ciśnienie bar',
            data: generateRandomData(10, 2.5, 3.5),
            borderColor: '#00ff88',
            backgroundColor: 'rgba(0, 255, 136, 0.1)',
            borderWidth: 2,
            tension: 0.4,
            fill: true,
            pointRadius: 3,
            pointBackgroundColor: '#00ff88'
        }]
    },
    options: chartConfig
});

// Wykres 4 - Przepływ
const ctx4 = document.getElementById('flowChart').getContext('2d');
const flowChart = new Chart(ctx4, {
    type: 'line',
    data: {
        labels: generateTimeLabels(),
        datasets: [{
            label: 'Przepływ l/min',
            data: generateRandomData(10, 150, 200),
            borderColor: '#00ff88',
            backgroundColor: 'rgba(0, 255, 136, 0.1)',
            borderWidth: 2,
            tension: 0.4,
            fill: true,
            pointRadius: 3,
            pointBackgroundColor: '#00ff88'
        }]
    },
    options: chartConfig
});

// Aktualizacja danych wykresów (symulacja)
function updateCharts() {
    // Aktualizacja wykresu 1
    tempChart1.data.labels.shift();
    tempChart1.data.labels.push(new Date().toLocaleTimeString('pl-PL', { hour: '2-digit', minute: '2-digit' }));
    tempChart1.data.datasets[0].data.shift();
    tempChart1.data.datasets[0].data.push(Math.random() * 10 + 45);
    tempChart1.update('none');

    // Aktualizacja wykresu 2
    tempChart2.data.labels.shift();
    tempChart2.data.labels.push(new Date().toLocaleTimeString('pl-PL', { hour: '2-digit', minute: '2-digit' }));
    tempChart2.data.datasets[0].data.shift();
    tempChart2.data.datasets[0].data.push(Math.random() * 10 + 65);
    tempChart2.update('none');

    // Aktualizacja wykresu 3
    pressureChart.data.labels.shift();
    pressureChart.data.labels.push(new Date().toLocaleTimeString('pl-PL', { hour: '2-digit', minute: '2-digit' }));
    pressureChart.data.datasets[0].data.shift();
    pressureChart.data.datasets[0].data.push(Math.random() * 1 + 2.5);
    pressureChart.update('none');

    // Aktualizacja wykresu 4
    flowChart.data.labels.shift();
    flowChart.data.labels.push(new Date().toLocaleTimeString('pl-PL', { hour: '2-digit', minute: '2-digit' }));
    flowChart.data.datasets[0].data.shift();
    flowChart.data.datasets[0].data.push(Math.random() * 50 + 150);
    flowChart.update('none');
}

// Aktualizacja co 5 sekund
setInterval(updateCharts, 5000);

// Symulacja komunikacji z PLC (w rzeczywistości użyjesz protokołu MC Protocol lub innego)
function simulatePLCData() {
    // Tu będzie prawdziwa komunikacja z Mitsubishi FX5U
    console.log('Pobieranie danych z PLC...');
}

setInterval(simulatePLCData, 2000);
