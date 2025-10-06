// ==========================================
// DASHBOARD ANALÍTICO
// Sistema de Gestión Escuela de Natación Delfines
// ==========================================

class Dashboard {
    constructor(dbManager) {
        this.db = dbManager
        this.charts = {}
    }

    async renderDashboard() {
        try {
            // Destruir gráficos existentes para liberar memoria
            this.destroyCharts()
            
            // Obtener estadísticas
            const stats = await this.db.getDashboardStats()
            
            if (!stats.success) {
                throw new Error(stats.error)
            }

            const html = `
                <div class="space-y-6">
                    <!-- Header del Dashboard -->
                    <div class="bg-gradient-to-r from-blue-600 to-green-600 rounded-lg p-6 text-white">
                        <div class="flex items-center justify-between">
                            <div>
                                <h1 class="text-3xl font-bold mb-2">🏊‍♂️ Escuela de Natación Delfines</h1>
                                <p class="text-blue-100">Sistema de Gestión Integral</p>
                            </div>
                            <div class="text-right">
                                <p class="text-sm text-blue-100">Fecha: ${new Date().toLocaleDateString('es-MX')}</p>
                                <p class="text-sm text-blue-100">Hora: ${new Date().toLocaleTimeString('es-MX')}</p>
                            </div>
                        </div>
                    </div>

                    <!-- Tarjetas de Estadísticas -->
                    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                        <!-- Total Estudiantes -->
                        <div class="bg-white rounded-lg shadow-md border-l-4 border-blue-500 p-6 hover:shadow-lg transition-shadow">
                            <div class="flex items-center justify-between">
                                <div>
                                    <p class="text-sm font-medium text-gray-600 uppercase tracking-wider">Total Estudiantes</p>
                                    <p class="text-3xl font-bold text-gray-900" id="totalEstudiantes">${stats.data.totalEstudiantes}</p>
                                    <p class="text-xs text-green-600 mt-1">↗ Activos en el sistema</p>
                                </div>
                                <div class="bg-blue-100 p-3 rounded-full">
                                    <svg class="w-8 h-8 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197m13.5 0A2.5 2.5 0 0021 14.5h1.5a2.5 2.5 0 00-2.4-2.45z"></path>
                                    </svg>
                                </div>
                            </div>
                        </div>

                        <!-- Total Instructores -->
                        <div class="bg-white rounded-lg shadow-md border-l-4 border-green-500 p-6 hover:shadow-lg transition-shadow">
                            <div class="flex items-center justify-between">
                                <div>
                                    <p class="text-sm font-medium text-gray-600 uppercase tracking-wider">Instructores</p>
                                    <p class="text-3xl font-bold text-gray-900" id="totalInstructores">${stats.data.totalInstructores}</p>
                                    <p class="text-xs text-green-600 mt-1">↗ Personal activo</p>
                                </div>
                                <div class="bg-green-100 p-3 rounded-full">
                                    <svg class="w-8 h-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"></path>
                                    </svg>
                                </div>
                            </div>
                        </div>

                        <!-- Cursos Activos -->
                        <div class="bg-white rounded-lg shadow-md border-l-4 border-yellow-500 p-6 hover:shadow-lg transition-shadow">
                            <div class="flex items-center justify-between">
                                <div>
                                    <p class="text-sm font-medium text-gray-600 uppercase tracking-wider">Cursos Activos</p>
                                    <p class="text-3xl font-bold text-gray-900" id="cursosActivos">${stats.data.cursosActivos}</p>
                                    <p class="text-xs text-green-600 mt-1">↗ En funcionamiento</p>
                                </div>
                                <div class="bg-yellow-100 p-3 rounded-full">
                                    <svg class="w-8 h-8 text-yellow-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.746 0 3.332.477 4.5 1.253v13C19.832 18.477 18.246 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"></path>
                                    </svg>
                                </div>
                            </div>
                        </div>

                        <!-- Ingresos Totales -->
                        <div class="bg-white rounded-lg shadow-md border-l-4 border-purple-500 p-6 hover:shadow-lg transition-shadow">
                            <div class="flex items-center justify-between">
                                <div>
                                    <p class="text-sm font-medium text-gray-600 uppercase tracking-wider">Ingresos Totales</p>
                                    <p class="text-3xl font-bold text-gray-900" id="ingresosTotales">$${(stats.data.pagos?.completados * 100 || 0).toLocaleString()}</p>
                                    <p class="text-xs text-green-600 mt-1">↗ Pagos completados</p>
                                </div>
                                <div class="bg-purple-100 p-3 rounded-full">
                                    <svg class="w-8 h-8 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                                    </svg>
                                </div>
                            </div>
                        </div>
                    </div>

                    <!-- Gráficos y Análisis -->
                    <div class="grid grid-cols-1 lg:grid-cols-2 gap-6">
                        <!-- Distribución de Estudiantes por Nivel -->
                        <div class="bg-white rounded-lg shadow-md p-6">
                            <h3 class="text-lg font-semibold text-gray-800 mb-4 flex items-center">
                                <svg class="w-5 h-5 mr-2 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"></path>
                                </svg>
                                Estudiantes por Nivel
                            </h3>
                            <div class="chart-container chart-small">
                                <canvas id="nivelesChart"></canvas>
                            </div>
                        </div>

                        <!-- Ingresos Mensuales -->
                        <div class="bg-white rounded-lg shadow-md p-6">
                            <h3 class="text-lg font-semibold text-gray-800 mb-4 flex items-center">
                                <svg class="w-5 h-5 mr-2 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6"></path>
                                </svg>
                                Ingresos Mensuales
                            </h3>
                            <div class="chart-container">
                                <canvas id="ingresosChart"></canvas>
                            </div>
                        </div>
                    </div>

                    <!-- Acciones Rápidas -->
                    <div class="bg-white rounded-lg shadow-md p-6">
                        <h3 class="text-lg font-semibold text-gray-800 mb-4 flex items-center">
                            <svg class="w-5 h-5 mr-2 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 10V3L4 14h7v7l9-11h-7z"></path>
                            </svg>
                            Acciones Rápidas
                        </h3>
                        <div class="grid grid-cols-2 md:grid-cols-4 gap-4">
                            <button onclick="window.sistemaApp.showSection('estudiantes')" 
                                    class="flex flex-col items-center p-4 bg-blue-50 rounded-lg hover:bg-blue-100 transition-colors">
                                <svg class="w-8 h-8 text-blue-600 mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M18 9v3m0 0v3m0-3h3m-3 0h-3m-2-5a4 4 0 11-8 0 4 4 0 018 0zM3 20a6 6 0 0112 0v1H3v-1z"></path>
                                </svg>
                                <span class="text-sm font-medium text-blue-800">Nuevo Estudiante</span>
                            </button>
                            <button onclick="window.sistemaApp.showSection('instructores')" 
                                    class="flex flex-col items-center p-4 bg-green-50 rounded-lg hover:bg-green-100 transition-colors">
                                <svg class="w-8 h-8 text-green-600 mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6v6m0 0v6m0-6h6m-6 0H6"></path>
                                </svg>
                                <span class="text-sm font-medium text-green-800">Nuevo Instructor</span>
                            </button>
                            <button onclick="window.sistemaApp.showSection('cursos')" 
                                    class="flex flex-col items-center p-4 bg-yellow-50 rounded-lg hover:bg-yellow-100 transition-colors">
                                <svg class="w-8 h-8 text-yellow-600 mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.746 0 3.332.477 4.5 1.253v13C19.832 18.477 18.246 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"></path>
                                </svg>
                                <span class="text-sm font-medium text-yellow-800">Nuevo Curso</span>
                            </button>
                            <button onclick="window.sistemaApp.showSection('reportes')" 
                                    class="flex flex-col items-center p-4 bg-purple-50 rounded-lg hover:bg-purple-100 transition-colors">
                                <svg class="w-8 h-8 text-purple-600 mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 17v-2m3 2v-4m3 4v-6m2 10H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"></path>
                                </svg>
                                <span class="text-sm font-medium text-purple-800">Ver Reportes</span>
                            </button>
                        </div>
                    </div>

                    <!-- Alertas y Notificaciones -->
                    <div class="bg-white rounded-lg shadow-md p-6">
                        <h3 class="text-lg font-semibold text-gray-800 mb-4 flex items-center">
                            <svg class="w-5 h-5 mr-2 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 17h5l-5 5v-5zM12 8v4M12 2v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z"></path>
                            </svg>
                            Alertas del Sistema
                        </h3>
                        <div id="alertasContainer" class="space-y-2">
                            <div class="flex items-center p-3 bg-yellow-50 border border-yellow-200 rounded-lg">
                                <svg class="w-5 h-5 text-yellow-600 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L4.082 16.5c-.77.833.192 2.5 1.732 2.5z"></path>
                                </svg>
                                <span class="text-yellow-800">Sistema funcionando correctamente. No hay alertas pendientes.</span>
                            </div>
                        </div>
                    </div>
                </div>
            `

            return html
        } catch (error) {
            console.error('Error renderizando dashboard:', error)
            return `
                <div class="text-center py-8">
                    <div class="text-red-600 mb-4">
                        <svg class="mx-auto h-12 w-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                        </svg>
                    </div>
                    <h2 class="text-2xl font-bold text-gray-800 mb-2">Error al cargar dashboard</h2>
                    <p class="text-gray-600">${error.message}</p>
                    <button onclick="window.sistemaApp.showDashboard()" class="mt-4 bg-blue-600 text-white px-4 py-2 rounded">
                        Reintentar
                    </button>
                </div>
            `
        }
    }

    async initializeCharts() {
        try {
            // Destruir gráficos existentes primero
            this.destroyCharts()
            
            // Solo inicializar si Chart.js está disponible
            if (typeof Chart === 'undefined') {
                console.warn('Chart.js no está disponible')
                return
            }
            
            // Esperar un momento para que se limpie el DOM
            await new Promise(resolve => setTimeout(resolve, 100))

            // Obtener datos para gráficos
            await this.createNivelesChart()
            await this.createIngresosChart()
        } catch (error) {
            console.error('Error inicializando gráficos:', error)
        }
    }

    async createNivelesChart() {
        const canvas = document.getElementById('nivelesChart')
        if (!canvas) return
        
        // Verificar si ya existe un gráfico en este canvas
        const existingChart = Chart.getChart(canvas)
        if (existingChart) {
            existingChart.destroy()
        }
        
        const ctx = canvas.getContext('2d')

        // Datos simulados - en producción vendrían de la base de datos
        const data = {
            labels: ['Principiante', 'Intermedio', 'Avanzado', 'Competitivo', 'Rehabilitación'],
            datasets: [{
                data: [45, 30, 15, 8, 2],
                backgroundColor: [
                    '#3B82F6',
                    '#10B981',
                    '#F59E0B',
                    '#EF4444',
                    '#8B5CF6'
                ],
                borderWidth: 2,
                borderColor: '#ffffff'
            }]
        }

        this.charts.niveles = new Chart(ctx, {
            type: 'doughnut',
            data: data,
            options: {
                responsive: true,
                maintainAspectRatio: false,
                aspectRatio: 1.5,
                cutout: '60%',
                plugins: {
                    legend: {
                        position: 'right',
                        labels: {
                            boxWidth: 12,
                            padding: 8,
                            usePointStyle: true,
                            font: {
                                size: 11
                            }
                        }
                    }
                },
                layout: {
                    padding: 10
                }
            }
        })
    }

    async createIngresosChart() {
        const canvas = document.getElementById('ingresosChart')
        if (!canvas) return
        
        // Verificar si ya existe un gráfico en este canvas
        const existingChart = Chart.getChart(canvas)
        if (existingChart) {
            existingChart.destroy()
        }
        
        const ctx = canvas.getContext('2d')

        // Datos simulados - en producción vendrían de la base de datos
        const data = {
            labels: ['Ene', 'Feb', 'Mar', 'Abr', 'May', 'Jun'],
            datasets: [{
                label: 'Ingresos ($)',
                data: [45000, 52000, 48000, 61000, 55000, 67000],
                borderColor: '#10B981',
                backgroundColor: 'rgba(16, 185, 129, 0.1)',
                borderWidth: 3,
                fill: true,
                tension: 0.4
            }]
        }

        this.charts.ingresos = new Chart(ctx, {
            type: 'line',
            data: data,
            options: {
                responsive: true,
                maintainAspectRatio: false,
                aspectRatio: 2,
                scales: {
                    y: {
                        beginAtZero: true,
                        grid: {
                            color: '#F3F4F6'
                        },
                        ticks: {
                            callback: function(value) {
                                return '$' + value.toLocaleString()
                            },
                            font: {
                                size: 11
                            }
                        }
                    },
                    x: {
                        grid: {
                            display: false
                        },
                        ticks: {
                            font: {
                                size: 11
                            }
                        }
                    }
                },
                plugins: {
                    legend: {
                        display: false
                    }
                },
                elements: {
                    point: {
                        radius: 4,
                        backgroundColor: '#10B981',
                        borderColor: '#ffffff',
                        borderWidth: 2
                    }
                },
                layout: {
                    padding: {
                        top: 10,
                        bottom: 10
                    }
                }
            }
        })
    }

    destroyCharts() {
        // Limpiar gráficos registrados
        Object.values(this.charts).forEach(chart => {
            if (chart && typeof chart.destroy === 'function') {
                chart.destroy()
            }
        })
        this.charts = {}
        
        // Buscar y destruir todos los gráficos de Chart.js en el DOM
        const canvasElements = document.querySelectorAll('#main-content canvas')
        canvasElements.forEach(canvas => {
            const existingChart = Chart.getChart(canvas)
            if (existingChart) {
                existingChart.destroy()
            }
            
            // Limpiar el canvas
            const ctx = canvas.getContext('2d')
            if (ctx) {
                ctx.clearRect(0, 0, canvas.width, canvas.height)
            }
        })
    }
}

// Hacer disponible globalmente
window.Dashboard = Dashboard