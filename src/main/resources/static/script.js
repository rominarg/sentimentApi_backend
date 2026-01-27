// Código consolidado para inicializar todos los gráficos Chart.js
document.addEventListener('DOMContentLoaded', function() {
    const pos = parseInt(document.getElementById('valPos')?.innerText) || 0;
    const neg = parseInt(document.getElementById('valNeg')?.innerText) || 0;
    const probabilidades = typeof probabilidadesData !== 'undefined' ? probabilidadesData : [];

    // Configuración común para los gráficos
    const chartOptions = {
        plugins: {
            legend: {
                labels: {
                    color: '#94a3b8',
                    font: { family: 'Space Grotesk', size: 14 }
                }
            }
        }
    };

    // 1. Gráfico de Dona - Distribución de Sentimientos
    const pieCanvas = document.getElementById('pieChart');
    if (pieCanvas) {
        const ctx = pieCanvas.getContext('2d');
        new Chart(ctx, {
            type: 'doughnut',
            data: {
                labels: ['Positivos', 'Negativos'],
                datasets: [{
                    data: [pos, neg],
                    backgroundColor: ['#34d399', '#fb7185'],
                    borderColor: 'transparent',
                    hoverOffset: 15
                }]
            },
            options: {
                ...chartOptions,
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    ...chartOptions.plugins,
                    legend: { 
                        position: 'bottom', 
                        labels: { 
                            color: '#94a3b8', 
                            font: { family: 'Space Grotesk', size: 14 } 
                        } 
                    }
                },
                cutout: '70%'
            }
        });
    }

    // 2. Gráfico de Barras Vertical - Comparación
    const barCanvas = document.getElementById('barChart');
    if (barCanvas) {
        const ctx = barCanvas.getContext('2d');
        new Chart(ctx, {
            type: 'bar',
            data: {
                labels: ['Positivos', 'Negativos'],
                datasets: [{
                    label: 'Cantidad',
                    data: [pos, neg],
                    backgroundColor: ['#34d399', '#fb7185'],
                    borderColor: ['#10b981', '#f43f5e'],
                    borderWidth: 2,
                    borderRadius: 8
                }]
            },
            options: {
                ...chartOptions,
                responsive: true,
                maintainAspectRatio: false,
                scales: {
                    y: {
                        beginAtZero: true,
                        ticks: {
                            color: '#94a3b8',
                            font: { family: 'Space Grotesk', size: 12 }
                        },
                        grid: {
                            color: 'rgba(255, 255, 255, 0.05)'
                        }
                    },
                    x: {
                        ticks: {
                            color: '#94a3b8',
                            font: { family: 'Space Grotesk', size: 12 }
                        },
                        grid: {
                            display: false
                        }
                    }
                },
                plugins: {
                    ...chartOptions.plugins,
                    legend: {
                        display: false
                    }
                }
            }
        });
    }

    // 3. Gráfico de Distribución de Confianza (Histograma)
    const confidenceCanvas = document.getElementById('confidenceChart');
    if (confidenceCanvas && probabilidades.length > 0) {
        const ctx = confidenceCanvas.getContext('2d');
        
        // Crear rangos de confianza: 0-20%, 21-40%, 41-60%, 61-80%, 81-100%
        const ranges = [
            { label: '0-20%', min: 0, max: 0.2 },
            { label: '21-40%', min: 0.21, max: 0.4 },
            { label: '41-60%', min: 0.41, max: 0.6 },
            { label: '61-80%', min: 0.61, max: 0.8 },
            { label: '81-100%', min: 0.81, max: 1.0 }
        ];
        
        const rangeCounts = ranges.map(range => 
            probabilidades.filter(p => p >= range.min && p <= range.max).length
        );

        new Chart(ctx, {
            type: 'bar',
            data: {
                labels: ranges.map(r => r.label),
                datasets: [{
                    label: 'Cantidad de Comentarios',
                    data: rangeCounts,
                    backgroundColor: [
                        'rgba(236, 72, 153, 0.6)',
                        'rgba(245, 158, 11, 0.6)',
                        'rgba(59, 130, 246, 0.6)',
                        'rgba(34, 197, 94, 0.6)',
                        'rgba(16, 185, 129, 0.6)'
                    ],
                    borderColor: [
                        '#ec4899',
                        '#f59e0b',
                        '#3b82f6',
                        '#22c55e',
                        '#10b981'
                    ],
                    borderWidth: 2,
                    borderRadius: 6
                }]
            },
            options: {
                ...chartOptions,
                responsive: true,
                maintainAspectRatio: false,
                scales: {
                    y: {
                        beginAtZero: true,
                        ticks: {
                            stepSize: 1,
                            color: '#94a3b8',
                            font: { family: 'Space Grotesk', size: 12 }
                        },
                        grid: {
                            color: 'rgba(255, 255, 255, 0.05)'
                        }
                    },
                    x: {
                        ticks: {
                            color: '#94a3b8',
                            font: { family: 'Space Grotesk', size: 12 }
                        },
                        grid: {
                            display: false
                        }
                    }
                },
                plugins: {
                    ...chartOptions.plugins,
                    legend: {
                        display: false
                    },
                    tooltip: {
                        callbacks: {
                            label: function(context) {
                                return context.parsed.y + ' comentarios';
                            }
                        }
                    }
                }
            }
        });
    }

    // 4. Gráfico de Línea - Distribución de Probabilidades
    const probabilityCanvas = document.getElementById('probabilityChart');
    if (probabilityCanvas && probabilidades.length > 0) {
        const ctx = probabilityCanvas.getContext('2d');
        
        // Ordenar probabilidades para el gráfico de línea
        const sortedProbs = [...probabilidades].sort((a, b) => a - b);
        const indices = sortedProbs.map((_, i) => i + 1);
        const percentages = sortedProbs.map(p => Math.round(p * 100));

        new Chart(ctx, {
            type: 'line',
            data: {
                labels: indices.map(i => `#${i}`),
                datasets: [{
                    label: 'Probabilidad (%)',
                    data: percentages,
                    borderColor: '#38bdf8',
                    backgroundColor: 'rgba(56, 189, 248, 0.1)',
                    borderWidth: 2,
                    fill: true,
                    tension: 0.4,
                    pointRadius: 3,
                    pointHoverRadius: 5,
                    pointBackgroundColor: '#38bdf8',
                    pointBorderColor: '#ffffff',
                    pointBorderWidth: 2
                }]
            },
            options: {
                ...chartOptions,
                responsive: true,
                maintainAspectRatio: false,
                scales: {
                    y: {
                        beginAtZero: true,
                        max: 100,
                        ticks: {
                            color: '#94a3b8',
                            font: { family: 'Space Grotesk', size: 12 },
                            callback: function(value) {
                                return value + '%';
                            }
                        },
                        grid: {
                            color: 'rgba(255, 255, 255, 0.05)'
                        }
                    },
                    x: {
                        ticks: {
                            color: '#94a3b8',
                            font: { family: 'Space Grotesk', size: 11 },
                            maxRotation: 45,
                            minRotation: 0
                        },
                        grid: {
                            display: false
                        }
                    }
                },
                plugins: {
                    ...chartOptions.plugins,
                    legend: {
                        display: true,
                        position: 'top'
                    },
                    tooltip: {
                        callbacks: {
                            label: function(context) {
                                return 'Probabilidad: ' + context.parsed.y + '%';
                            }
                        }
                    }
                }
            }
        });
    }
});