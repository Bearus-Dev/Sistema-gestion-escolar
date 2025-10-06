// ==========================================
// SISTEMA PRINCIPAL
// Sistema de Gestión Escuela de Natación Delfines
// ==========================================

class SistemaDelfiinesSupabase {
    constructor() {
        this.currentSection = 'dashboard'
        this.dbManager = null
        this.formManager = null
        this.dashboard = null
        
        // Sistema de alertas
        this.alerts = []
        this.alertsMaxCount = 50
        this.alertsPanelOpen = false
        
        // Inicializar cuando las dependencias estén listas
        this.initializeWhenReady()
        this.searchTerms = {
            estudiantes: '',
            instructores: '',
            cursos: '',
            inscripciones: '',
            pagos: '',
            instalaciones: ''
        }
        this.allData = {}
    }
    
    async initializeWhenReady() {
        // Esperar a que las dependencias globales estén disponibles
        let attempts = 0
        const maxAttempts = 50 // 5 segundos máximo
        
        while ((!window.supabaseClient || !window.SupabaseManager || !window.FormManager || !window.Dashboard) && attempts < maxAttempts) {
            await new Promise(resolve => setTimeout(resolve, 100))
            attempts++
        }
        
        if (attempts >= maxAttempts) {
            console.error('⚠️ Timeout esperando dependencias del sistema')
            return
        }
        
        // Inicializar el sistema
        await this.init()
    }

    async init() {
        console.log('🏊‍♂️ Iniciando Sistema Delfines con Supabase...')
        
        try {
            // Mostrar loading
            this.showGlobalLoading('Conectando a Supabase...')
            
            // Agregar alerta de inicio
            this.addAlert('Sistema iniciándose...', 'info', 'Conectando a Supabase')

            // Inicializar base de datos
            this.dbManager = new window.SupabaseManager()
            const connected = await this.dbManager.initialize()
            
            if (!connected) {
                this.logErrorOperation('Conexión a Supabase', 'No se pudo establecer conexión con la base de datos')
                throw new Error('No se pudo conectar a Supabase')
            } else {
                this.logSuccessOperation('Conexión a Supabase', 'Base de datos conectada correctamente')
            }

            // Inicializar componentes
            this.formManager = new window.FormManager(this.dbManager)
            this.dashboard = new window.Dashboard(this.dbManager)
            
            // Configurar navegación
            this.setupNavigation()
            
            // Configurar búsqueda global
            this.setupGlobalSearch()
            
            // Mostrar dashboard por defecto
            await this.showDashboard()
            
            // Ocultar loading
            this.hideGlobalLoading()
            
            console.log('✅ Sistema Delfines iniciado correctamente')
            
            // Configurar subscripciones en tiempo real
            this.setupRealtimeSubscriptions()
            
            // Alertas de sistema listo
            this.logSuccessOperation('Sistema Delfines', 'Todos los módulos iniciados correctamente')
            this.logInfoOperation('Dashboard', 'Vista principal cargada')
            
            // Agregar algunas alertas de ejemplo después de un momento
            setTimeout(() => {
                this.addAlert('Sistema de Alertas Activado', 'success', 'Panel de notificaciones funcionando correctamente')
                this.addAlert('Recordatorio', 'warning', 'Revisa las conexiones de red periódicamente')
                this.addAlert('Tip del Sistema', 'info', 'Usa Ctrl+F para buscar rápidamente en las tablas')
            }, 2000)
            
        } catch (error) {
            console.error('❌ Error inicializando sistema:', error)
            this.logErrorOperation('Inicialización del Sistema', error.message)
            this.hideGlobalLoading()
            this.showErrorPage(error.message)
        }
    }

    setupNavigation() {
        const navItems = document.querySelectorAll('[data-module]')
        navItems.forEach(item => {
            item.addEventListener('click', (e) => {
                e.preventDefault()
                const section = item.getAttribute('data-module')
                this.showSection(section)
                
                // Actualizar navegación activa
                this.updateActiveNavigation(item)
            })
        })
    }

    updateActiveNavigation(activeItem) {
        const navItems = document.querySelectorAll('[data-module]')
        navItems.forEach(nav => {
            nav.classList.remove('border-blue-500', 'text-blue-600', 'bg-blue-50', 'font-semibold')
            nav.classList.add('border-transparent', 'text-gray-500', 'font-medium')
        })
        activeItem.classList.remove('border-transparent', 'text-gray-500', 'font-medium')
        activeItem.classList.add('border-blue-500', 'text-blue-600', 'bg-blue-50', 'font-semibold')
    }

    setupGlobalSearch() {
        const searchInput = document.getElementById('globalSearch')
        if (searchInput) {
            searchInput.addEventListener('input', (e) => {
                const term = e.target.value.toLowerCase()
                this.searchTerms[this.currentSection] = term
                this.applySearch()
            })
        }
    }

    async showSection(section) {
        this.currentSection = section
        
        // Limpiar gráficos del dashboard si existían
        if (this.dashboard) {
            this.dashboard.destroyCharts()
        }

        // Actualizar término de búsqueda
        const searchInput = document.getElementById('globalSearch')
        if (searchInput) {
            searchInput.value = this.searchTerms[section] || ''
        }

        switch (section) {
            case 'dashboard':
                await this.showDashboard()
                break
            case 'estudiantes':
                await this.showEstudiantes()
                break
            case 'instructores':
                await this.showInstructores()
                break
            case 'cursos':
                await this.showCursos()
                break
            case 'inscripciones':
                await this.showInscripciones()
                break
            case 'pagos':
                await this.showPagos()
                break
            case 'instalaciones':
                await this.showInstalaciones()
                break
            case 'reportes':
                await this.showReportes()
                break
        }
    }

    updateContent(html) {
        const contentArea = document.getElementById('main-content') || 
                           document.getElementById('content-area') || 
                           document.querySelector('main') || 
                           document.querySelector('.container')
        
        if (contentArea) {
            contentArea.innerHTML = html
        } else {
            console.warn('⚠️ Área de contenido no encontrada')
        }
    }

    // ==========================================
    // DASHBOARD
    // ==========================================

    async showDashboard() {
        try {
            this.showSectionLoading('Cargando dashboard...')
            const html = await this.dashboard.renderDashboard()
            this.updateContent(html)
            this.hideSectionLoading()
            
            // Inicializar gráficos después de un momento
            setTimeout(() => {
                this.dashboard.initializeCharts()
            }, 500)
            
        } catch (error) {
            console.error('Error mostrando dashboard:', error)
            this.hideSectionLoading()
            this.updateContent(this.getErrorHTML('Error cargando dashboard', error.message))
        }
    }

    // ==========================================
    // SECCIÓN ESTUDIANTES
    // ==========================================

    async showEstudiantes() {
        try {
            this.showSectionLoading('Cargando estudiantes...')
            const result = await this.dbManager.getEstudiantes()
            
            if (!result.success) {
                throw new Error(result.error)
            }

            const estudiantes = result.data || []
            this.allData.estudiantes = estudiantes

            const html = `
                <div class="space-y-6">
                    <!-- Header -->
                    <div class="flex justify-between items-center">
                        <h1 class="text-3xl font-bold text-gray-800 flex items-center">
                            <svg class="w-8 h-8 text-blue-600 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197m13.5 0A2.5 2.5 0 0021 14.5h1.5a2.5 2.5 0 00-2.4-2.45z"></path>
                            </svg>
                            Gestión de Estudiantes
                        </h1>
                        <button onclick="window.sistemaApp.formManager.showEstudianteForm()" 
                                class="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg flex items-center space-x-2 shadow-md hover:shadow-lg transition-all">
                            <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4"></path>
                            </svg>
                            <span>Nuevo Estudiante</span>
                        </button>
                    </div>

                    <!-- Filtros y estadísticas -->
                    <div class="bg-white rounded-lg shadow-md p-6">
                        <div class="flex flex-wrap items-center gap-4 mb-4">
                            <div class="flex-1 min-w-64">
                                <input type="text" id="searchEstudiantes" placeholder="🔍 Buscar estudiantes..." 
                                       class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                                       onkeyup="window.sistemaApp.filterEstudiantes(this.value)">
                            </div>
                            <select id="filterNivel" class="px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                                    onchange="window.sistemaApp.filterEstudiantes()">
                                <option value="">Todos los niveles</option>
                                <option value="Principiante">Principiante</option>
                                <option value="Intermedio">Intermedio</option>
                                <option value="Avanzado">Avanzado</option>
                                <option value="Competitivo">Competitivo</option>
                                <option value="Rehabilitación">Rehabilitación</option>
                            </select>
                        </div>
                        
                        <!-- Estadísticas rápidas -->
                        <div class="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
                            <div class="bg-blue-50 p-4 rounded-lg">
                                <div class="text-2xl font-bold text-blue-600">${estudiantes.length}</div>
                                <div class="text-sm text-gray-600">Total Estudiantes</div>
                            </div>
                            <div class="bg-green-50 p-4 rounded-lg">
                                <div class="text-2xl font-bold text-green-600">${estudiantes.filter(e => e.nivel_natacion === 'Principiante').length}</div>
                                <div class="text-sm text-gray-600">Principiantes</div>
                            </div>
                            <div class="bg-yellow-50 p-4 rounded-lg">
                                <div class="text-2xl font-bold text-yellow-600">${estudiantes.filter(e => e.nivel_natacion === 'Intermedio').length}</div>
                                <div class="text-sm text-gray-600">Intermedios</div>
                            </div>
                            <div class="bg-purple-50 p-4 rounded-lg">
                                <div class="text-2xl font-bold text-purple-600">${estudiantes.filter(e => e.nivel_natacion === 'Avanzado').length}</div>
                                <div class="text-sm text-gray-600">Avanzados</div>
                            </div>
                        </div>
                    </div>

                    <!-- Lista de estudiantes -->
                    <div class="bg-white rounded-lg shadow-md overflow-hidden">
                        <div class="overflow-x-auto">
                            <table class="min-w-full divide-y divide-gray-200">
                                <thead class="bg-gray-50">
                                    <tr>
                                        <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Estudiante</th>
                                        <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Contacto</th>
                                        <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Nivel</th>
                                        <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Edad</th>
                                        <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Registro</th>
                                        <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Acciones</th>
                                    </tr>
                                </thead>
                                <tbody id="estudiantesTableBody" class="bg-white divide-y divide-gray-200">
                                    ${this.generateEstudiantesRows(estudiantes)}
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>
            `

            this.updateContent(html)
            this.hideSectionLoading()
            
        } catch (error) {
            console.error('Error cargando estudiantes:', error)
            this.hideSectionLoading()
            this.updateContent(this.getErrorHTML('Error cargando estudiantes', error.message))
        }
    }

    generateEstudiantesRows(estudiantes) {
        if (!estudiantes || estudiantes.length === 0) {
            return `
                <tr>
                    <td colspan="6" class="px-6 py-8 text-center">
                        <div class="text-gray-500">
                            <svg class="mx-auto h-12 w-12 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197m13.5 0A2.5 2.5 0 0021 14.5h1.5a2.5 2.5 0 00-2.4-2.45z"></path>
                            </svg>
                            <p class="text-lg font-medium">No hay estudiantes registrados</p>
                            <p class="text-sm">Comienza agregando el primer estudiante</p>
                        </div>
                    </td>
                </tr>
            `
        }

        return estudiantes.map(estudiante => {
            const edad = estudiante.fecha_nacimiento ? 
                Math.floor((new Date() - new Date(estudiante.fecha_nacimiento)) / (365.25 * 24 * 60 * 60 * 1000)) : 'N/A'
            
            const nivelColor = {
                'Principiante': 'bg-blue-100 text-blue-800',
                'Intermedio': 'bg-yellow-100 text-yellow-800',
                'Avanzado': 'bg-green-100 text-green-800',
                'Competitivo': 'bg-red-100 text-red-800',
                'Rehabilitación': 'bg-purple-100 text-purple-800'
            }[estudiante.nivel_natacion] || 'bg-gray-100 text-gray-800'

            return `
                <tr class="hover:bg-gray-50 estudiante-row" data-estudiante-id="${estudiante.id}">
                    <td class="px-6 py-4 whitespace-nowrap">
                        <div class="flex items-center">
                            <div class="flex-shrink-0 h-10 w-10">
                                <div class="h-10 w-10 rounded-full bg-blue-500 flex items-center justify-center">
                                    <span class="text-sm font-medium text-white">
                                        ${(estudiante.nombre?.charAt(0) || '') + (estudiante.apellido_paterno?.charAt(0) || '')}
                                    </span>
                                </div>
                            </div>
                            <div class="ml-4">
                                <div class="text-sm font-medium text-gray-900">
                                    ${estudiante.nombre || ''} ${estudiante.apellido_paterno || ''} ${estudiante.apellido_materno ? estudiante.apellido_materno : ''}
                                </div>
                                <div class="text-sm text-gray-500">${estudiante.genero || 'No especificado'}</div>
                            </div>
                        </div>
                    </td>
                    <td class="px-6 py-4 whitespace-nowrap">
                        <div class="text-sm text-gray-900">${estudiante.email || 'Sin email'}</div>
                        <div class="text-sm text-gray-500">${estudiante.telefono || 'Sin teléfono'}</div>
                    </td>
                    <td class="px-6 py-4 whitespace-nowrap">
                        <span class="px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${nivelColor}">
                            ${estudiante.nivel_natacion || 'Sin nivel'}
                        </span>
                    </td>
                    <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                        ${edad} años
                    </td>
                    <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                        ${estudiante.fecha_registro ? new Date(estudiante.fecha_registro).toLocaleDateString('es-MX') : 'No registrado'}
                    </td>
                    <td class="px-6 py-4 whitespace-nowrap text-sm font-medium">
                        <div class="flex space-x-2">
                            <button onclick="window.sistemaApp.editEstudiante('${estudiante.id}')" 
                                    class="text-blue-600 hover:text-blue-900 p-1" title="Editar">
                                <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"></path>
                                </svg>
                            </button>
                            <button onclick="window.sistemaApp.deleteEstudiante('${estudiante.id}')" 
                                    class="text-red-600 hover:text-red-900 p-1" title="Eliminar">
                                <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"></path>
                                </svg>
                            </button>
                        </div>
                    </td>
                </tr>
            `
        }).join('')
    }

    filterEstudiantes(searchTerm) {
        if (!this.allData.estudiantes) return
        
        const search = searchTerm || document.getElementById('searchEstudiantes')?.value || ''
        const nivelFilter = document.getElementById('filterNivel')?.value || ''
        
        let filtered = this.allData.estudiantes.filter(estudiante => {
            const matchesSearch = !search || 
                estudiante.nombre?.toLowerCase().includes(search.toLowerCase()) ||
                estudiante.apellido_paterno?.toLowerCase().includes(search.toLowerCase()) ||
                estudiante.email?.toLowerCase().includes(search.toLowerCase())
            
            const matchesNivel = !nivelFilter || estudiante.nivel_natacion === nivelFilter
            
            return matchesSearch && matchesNivel
        })
        
        const tableBody = document.getElementById('estudiantesTableBody')
        if (tableBody) {
            tableBody.innerHTML = this.generateEstudiantesRows(filtered)
        }
    }

    async editEstudiante(id) {
        try {
            const result = await this.dbManager.getEstudiante(id)
            if (result.success) {
                this.formManager.showEstudianteForm(result.data)
            } else {
                throw new Error(result.error)
            }
        } catch (error) {
            console.error('Error al cargar estudiante para editar:', error)
            this.showToast('Error al cargar estudiante: ' + error.message, 'error')
        }
    }

    async deleteEstudiante(id) {
        const estudiante = this.allData.estudiantes?.find(e => e.id === id)
        const nombre = estudiante ? `${estudiante.nombre} ${estudiante.apellido_paterno}` : 'este estudiante'
        
        if (confirm(`¿Estás seguro de que deseas eliminar a ${nombre}? Esta acción no se puede deshacer.`)) {
            try {
                const result = await this.dbManager.deleteEstudiante(id)
                if (result.success) {
                    this.showToast('Estudiante eliminado exitosamente', 'success')
                    this.showEstudiantes() // Recargar la lista
                } else {
                    throw new Error(result.error)
                }
            } catch (error) {
                console.error('Error eliminando estudiante:', error)
                this.showToast('Error al eliminar estudiante: ' + error.message, 'error')
            }
        }
    }

    // ==========================================
    // SECCIÓN: INSTRUCTORES
    // ==========================================

    async showInstructores() {
        try {
            this.showSectionLoading('Cargando instructores...')
            
            const result = await this.dbManager.getInstructores()
            
            if (!result.success) {
                throw new Error(result.error)
            }

            const instructores = result.data || []
            
            const html = `
                <div class="space-y-6">
                    <!-- Header de Instructores -->
                    <div class="flex justify-between items-center">
                        <div>
                            <h1 class="text-3xl font-bold text-gray-900">👨‍🏫 Instructores</h1>
                            <p class="text-gray-600">Gestiona el personal docente de la escuela</p>
                        </div>
                        <button onclick="window.sistemaApp.formManager.showInstructorForm()" 
                                class="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg font-medium transition-colors flex items-center">
                            <svg class="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6v6m0 0v6m0-6h6m-6 0H6"></path>
                            </svg>
                            Nuevo Instructor
                        </button>
                    </div>

                    <!-- Lista de Instructores -->
                    <div class="bg-white rounded-lg shadow-sm overflow-hidden">
                        <div class="overflow-x-auto">
                            ${instructores.length > 0 ? `
                                <table class="min-w-full divide-y divide-gray-200">
                                    <thead class="bg-gray-50">
                                        <tr>
                                            <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Instructor</th>
                                            <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Contacto</th>
                                            <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Especialidades</th>
                                            <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Experiencia</th>
                                            <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Estado</th>
                                            <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Acciones</th>
                                        </tr>
                                    </thead>
                                    <tbody class="bg-white divide-y divide-gray-200">
                                        ${instructores.map(instructor => `
                                            <tr class="hover:bg-gray-50">
                                                <td class="px-6 py-4 whitespace-nowrap">
                                                    <div class="flex items-center">
                                                        <div class="h-10 w-10 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full flex items-center justify-center">
                                                            <span class="text-white font-medium text-sm">${instructor.nombre?.charAt(0)}${instructor.apellido?.charAt(0)}</span>
                                                        </div>
                                                        <div class="ml-4">
                                                            <div class="text-sm font-medium text-gray-900">${instructor.nombre} ${instructor.apellido}</div>
                                                            <div class="text-sm text-gray-500">ID: ${instructor.id?.substring(0, 8)}...</div>
                                                        </div>
                                                    </div>
                                                </td>
                                                <td class="px-6 py-4 whitespace-nowrap">
                                                    <div class="text-sm text-gray-900">${instructor.email || 'N/A'}</div>
                                                    <div class="text-sm text-gray-500">${instructor.telefono || 'N/A'}</div>
                                                </td>
                                                <td class="px-6 py-4">
                                                    <div class="flex flex-wrap gap-1">
                                                        ${(instructor.especialidades || []).slice(0, 2).map(esp => `
                                                            <span class="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                                                                ${esp}
                                                            </span>
                                                        `).join('')}
                                                        ${(instructor.especialidades || []).length > 2 ? `<span class="text-xs text-gray-500">+${(instructor.especialidades || []).length - 2} más</span>` : ''}
                                                    </div>
                                                </td>
                                                <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                                                    ${instructor.experiencia_anos || 0} años
                                                </td>
                                                <td class="px-6 py-4 whitespace-nowrap">
                                                    <span class="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${instructor.activo ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}">
                                                        ${instructor.activo ? 'Activo' : 'Inactivo'}
                                                    </span>
                                                </td>
                                                <td class="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                                                    <div class="flex space-x-2">
                                                        <button onclick="window.sistemaApp.formManager.showInstructorForm(${JSON.stringify(instructor).replace(/"/g, '&quot;')})" 
                                                                class="text-blue-600 hover:text-blue-800 transition-colors">
                                                            <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"></path>
                                                            </svg>
                                                        </button>
                                                        <button onclick="window.sistemaApp.eliminarInstructor('${instructor.id}')" 
                                                                class="text-red-600 hover:text-red-800 transition-colors">
                                                            <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"></path>
                                                            </svg>
                                                        </button>
                                                    </div>
                                                </td>
                                            </tr>
                                        `).join('')}
                                    </tbody>
                                </table>
                            ` : `
                                <div class="text-center py-12">
                                    <svg class="w-12 h-12 text-gray-400 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"></path>
                                    </svg>
                                    <h3 class="text-lg font-medium text-gray-900 mb-2">No hay instructores registrados</h3>
                                    <p class="text-gray-500 mb-4">Comienza agregando el primer instructor de la escuela</p>
                                    <button onclick="window.sistemaApp.formManager.showInstructorForm()" 
                                            class="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg font-medium transition-colors">
                                        Agregar Instructor
                                    </button>
                                </div>
                            `}
                        </div>
                    </div>
                </div>
            `

            this.updateContent(html)
            this.hideSectionLoading()

        } catch (error) {
            console.error('Error mostrando instructores:', error)
            this.hideSectionLoading()
            this.updateContent(this.getErrorHTML('Error al cargar instructores', error.message))
        }
    }

    async eliminarInstructor(id) {
        if (!confirm('¿Estás seguro de que deseas eliminar este instructor? Esta acción no se puede deshacer.')) {
            return
        }

        try {
            const result = await this.dbManager.deleteInstructor(id)
            
            if (result.success) {
                this.showToast('Instructor eliminado exitosamente', 'success')
                await this.showInstructores() // Recargar la lista
            } else {
                throw new Error(result.error)
            }
        } catch (error) {
            console.error('Error eliminando instructor:', error)
            this.showToast('Error al eliminar instructor: ' + error.message, 'error')
            this.logErrorOperation('Eliminar Instructor', error.message)
        }
    }

    // ==========================================
    // SECCIÓN: CURSOS
    // ==========================================

    async showCursos() {
        try {
            this.showSectionLoading('Cargando cursos...')
            
            const result = await this.dbManager.getCursos()
            
            if (!result.success) {
                throw new Error(result.error)
            }

            const cursos = result.data || []
            
            const html = `
                <div class="space-y-6">
                    <!-- Header de Cursos -->
                    <div class="flex justify-between items-center">
                        <div>
                            <h1 class="text-3xl font-bold text-gray-900">📚 Cursos</h1>
                            <p class="text-gray-600">Gestiona la oferta académica de la escuela</p>
                        </div>
                        <button onclick="window.sistemaApp.formManager.showCursoForm()" 
                                class="bg-green-600 hover:bg-green-700 text-white px-6 py-2 rounded-lg font-medium transition-colors flex items-center">
                            <svg class="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6v6m0 0v6m0-6h6m-6 0H6"></path>
                            </svg>
                            Nuevo Curso
                        </button>
                    </div>

                    <!-- Grid de Cursos -->
                    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        ${cursos.length > 0 ? cursos.map(curso => `
                            <div class="bg-white rounded-lg shadow-sm border border-gray-200 hover:shadow-md transition-shadow">
                                <div class="p-6">
                                    <div class="flex justify-between items-start mb-4">
                                        <div>
                                            <h3 class="text-lg font-semibold text-gray-900 mb-2">${curso.nombre}</h3>
                                            <div class="flex items-center space-x-2">
                                                <span class="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                                                    ${curso.nivel}
                                                </span>
                                                <span class="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${curso.estado === 'Activo' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}">
                                                    ${curso.estado}
                                                </span>
                                            </div>
                                        </div>
                                        <div class="flex space-x-1">
                                            <button onclick="window.sistemaApp.formManager.showCursoForm(${JSON.stringify(curso).replace(/"/g, '&quot;')})" 
                                                    class="text-blue-600 hover:text-blue-800 transition-colors">
                                                <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"></path>
                                                </svg>
                                            </button>
                                            <button onclick="window.sistemaApp.eliminarCurso('${curso.id}')" 
                                                    class="text-red-600 hover:text-red-800 transition-colors">
                                                <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"></path>
                                                </svg>
                                            </button>
                                        </div>
                                    </div>
                                    
                                    <p class="text-gray-600 text-sm mb-4">${curso.descripcion || 'Sin descripción'}</p>
                                    
                                    <div class="space-y-2 text-sm text-gray-600">
                                        <div class="flex justify-between">
                                            <span>Duración:</span>
                                            <span class="font-medium">${curso.numero_sesiones} sesiones</span>
                                        </div>
                                        <div class="flex justify-between">
                                            <span>Cap. máxima:</span>
                                            <span class="font-medium">${curso.capacidad_maxima} estudiantes</span>
                                        </div>
                                        <div class="flex justify-between">
                                            <span>Precio:</span>
                                            <span class="font-medium text-green-600">$${curso.precio}</span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        `).join('') : `
                            <div class="col-span-full text-center py-12 bg-white rounded-lg shadow-sm">
                                <svg class="w-16 h-16 text-gray-400 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.746 0 3.332.477 4.5 1.253v13C19.832 18.477 18.246 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"></path>
                                </svg>
                                <h3 class="text-lg font-medium text-gray-900 mb-2">No hay cursos registrados</h3>
                                <p class="text-gray-500 mb-4">Comienza creando el primer curso de la escuela</p>
                                <button onclick="window.sistemaApp.formManager.showCursoForm()" 
                                        class="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg font-medium transition-colors">
                                    Crear Curso
                                </button>
                            </div>
                        `}
                    </div>
                </div>
            `

            this.updateContent(html)
            this.hideSectionLoading()

        } catch (error) {
            console.error('Error mostrando cursos:', error)
            this.hideSectionLoading()
            this.updateContent(this.getErrorHTML('Error al cargar cursos', error.message))
        }
    }

    async eliminarCurso(id) {
        if (!confirm('¿Estás seguro de que deseas eliminar este curso? Esta acción no se puede deshacer.')) {
            return
        }

        try {
            const result = await this.dbManager.deleteCurso(id)
            
            if (result.success) {
                this.showToast('Curso eliminado exitosamente', 'success')
                await this.showCursos()
            } else {
                throw new Error(result.error)
            }
        } catch (error) {
            console.error('Error eliminando curso:', error)
            this.showToast('Error al eliminar curso: ' + error.message, 'error')
        }
    }

    // ==========================================
    // OTRAS SECCIONES (placeholders)
    // ==========================================

    async showInscripciones() {
        try {
            this.showSectionLoading('Cargando inscripciones...')
            
            const result = await this.dbManager.getInscripciones()
            
            if (!result.success) {
                throw new Error(result.error)
            }

            const inscripciones = result.data || []
            
            const html = `
                <div class="space-y-6">
                    <!-- Header de Inscripciones -->
                    <div class="flex justify-between items-center">
                        <div>
                            <h1 class="text-3xl font-bold text-gray-900">📋 Inscripciones</h1>
                            <p class="text-gray-600">Gestiona las inscripciones de estudiantes a cursos</p>
                        </div>
                        <button onclick="window.sistemaApp.formManager.showInscripcionForm()" 
                                class="bg-purple-600 hover:bg-purple-700 text-white px-6 py-2 rounded-lg font-medium transition-colors flex items-center">
                            <svg class="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6v6m0 0v6m0-6h6m-6 0H6"></path>
                            </svg>
                            Nueva Inscripción
                        </button>
                    </div>

                    <!-- Lista de Inscripciones -->
                    <div class="bg-white rounded-lg shadow-sm overflow-hidden">
                        <div class="overflow-x-auto">
                            <table class="min-w-full divide-y divide-gray-200">
                                <thead class="bg-gray-50">
                                    <tr>
                                        <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Estudiante</th>
                                        <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Curso</th>
                                        <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Fecha</th>
                                        <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Monto</th>
                                        <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Estado</th>
                                        <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Acciones</th>
                                    </tr>
                                </thead>
                                <tbody class="bg-white divide-y divide-gray-200">
                                    ${inscripciones.length > 0 ? inscripciones.map(inscripcion => `
                                        <tr class="hover:bg-gray-50">
                                            <td class="px-6 py-4 whitespace-nowrap">
                                                <div class="flex items-center">
                                                    <div class="h-10 w-10 bg-gradient-to-r from-purple-500 to-blue-500 rounded-full flex items-center justify-center">
                                                        <span class="text-white font-medium text-sm">${inscripcion.estudiantes?.nombre?.charAt(0) || 'E'}${inscripcion.estudiantes?.apellido_paterno?.charAt(0) || 'S'}</span>
                                                    </div>
                                                    <div class="ml-4">
                                                        <div class="text-sm font-medium text-gray-900">${inscripcion.estudiantes?.nombre || 'N/A'} ${inscripcion.estudiantes?.apellido_paterno ? ` ${inscripcion.estudiantes.apellido_paterno}` : ''}</div>
                                                        <div class="text-sm text-gray-500">${inscripcion.estudiantes?.email || 'N/A'}</div>
                                                    </div>
                                                </div>
                                            </td>
                                            <td class="px-6 py-4 whitespace-nowrap">
                                                <div class="text-sm font-medium text-gray-900">${inscripcion.cursos?.nombre || 'N/A'}</div>
                                                <div class="text-sm text-gray-500">${inscripcion.cursos?.nivel || 'N/A'}</div>
                                            </td>
                                            <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                                                ${new Date(inscripcion.fecha_inscripcion).toLocaleDateString()}
                                            </td>
                                            <td class="px-6 py-4 whitespace-nowrap">
                                                <div class="text-sm font-medium text-gray-900">$${inscripcion.monto_total || 0}</div>
                                                ${inscripcion.descuento > 0 ? `<div class="text-sm text-green-600">Desc: $${inscripcion.descuento}</div>` : ''}
                                            </td>
                                            <td class="px-6 py-4 whitespace-nowrap">
                                                <span class="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                                                    inscripcion.estado === 'Activa' ? 'bg-green-100 text-green-800' : 
                                                    inscripcion.estado === 'Completada' ? 'bg-blue-100 text-blue-800' : 
                                                    'bg-red-100 text-red-800'
                                                }">
                                                    ${inscripcion.estado}
                                                </span>
                                            </td>
                                            <td class="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                                                <div class="flex space-x-2">
                                                    <button onclick="window.sistemaApp.formManager.showInscripcionForm(${JSON.stringify(inscripcion).replace(/"/g, '&quot;')})" 
                                                            class="text-blue-600 hover:text-blue-800 transition-colors">
                                                        <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"></path>
                                                        </svg>
                                                    </button>
                                                    <button onclick="window.sistemaApp.eliminarInscripcion('${inscripcion.id}')" 
                                                            class="text-red-600 hover:text-red-800 transition-colors">
                                                        <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"></path>
                                                        </svg>
                                                    </button>
                                                </div>
                                            </td>
                                        </tr>
                                    `).join('') : `
                                        <tr>
                                            <td colspan="6" class="px-6 py-12 text-center">
                                                <div class="flex flex-col items-center">
                                                    <svg class="w-12 h-12 text-gray-400 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"></path>
                                                    </svg>
                                                    <h3 class="text-lg font-medium text-gray-900 mb-2">No hay inscripciones registradas</h3>
                                                    <p class="text-gray-500 mb-4">Comienza registrando la primera inscripción</p>
                                                    <button onclick="window.sistemaApp.formManager.showInscripcionForm()" 
                                                            class="bg-purple-600 hover:bg-purple-700 text-white px-4 py-2 rounded-lg font-medium transition-colors">
                                                        Nueva Inscripción
                                                    </button>
                                                </div>
                                            </td>
                                        </tr>
                                    `}
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>
            `

            this.updateContent(html)

        } catch (error) {
            console.error('Error mostrando inscripciones:', error)
            this.updateContent(`
                <div class="text-center py-8">
                    <h2 class="text-2xl font-bold text-gray-900 mb-4">Error al cargar inscripciones</h2>
                    <p class="text-gray-600">${error.message}</p>
                </div>
            `)
        }
    }

    async eliminarInscripcion(id) {
        if (!confirm('¿Estás seguro de que deseas eliminar esta inscripción?')) {
            return
        }

        try {
            const result = await this.dbManager.deleteInscripcion(id)
            
            if (result.success) {
                this.showToast('Inscripción eliminada exitosamente', 'success')
                await this.showInscripciones()
            } else {
                throw new Error(result.error)
            }
        } catch (error) {
            console.error('Error eliminando inscripción:', error)
            this.showToast('Error al eliminar inscripción: ' + error.message, 'error')
        }
    }

    async showPagos() {
        try {
            this.showSectionLoading('Cargando pagos...')
            
            const result = await this.dbManager.getPagos()
            
            if (!result.success) {
                throw new Error(result.error)
            }

            const pagos = result.data || []
            
            const html = `
                <div class="space-y-6">
                    <!-- Header de Pagos -->
                    <div class="flex justify-between items-center">
                        <div>
                            <h1 class="text-3xl font-bold text-gray-900">💰 Pagos</h1>
                            <p class="text-gray-600">Gestiona los pagos y transacciones</p>
                        </div>
                        <button onclick="window.sistemaApp.formManager.showPagoForm()" 
                                class="bg-yellow-600 hover:bg-yellow-700 text-white px-6 py-2 rounded-lg font-medium transition-colors flex items-center">
                            <svg class="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6v6m0 0v6m0-6h6m-6 0H6"></path>
                            </svg>
                            Registrar Pago
                        </button>
                    </div>

                    <!-- Lista de Pagos -->
                    <div class="bg-white rounded-lg shadow-sm overflow-hidden">
                        <div class="overflow-x-auto">
                            <table class="min-w-full divide-y divide-gray-200">
                                <thead class="bg-gray-50">
                                    <tr>
                                        <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Estudiante</th>
                                        <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Curso</th>
                                        <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Monto</th>
                                        <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Método</th>
                                        <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Fecha</th>
                                        <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Estado</th>
                                        <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Acciones</th>
                                    </tr>
                                </thead>
                                <tbody class="bg-white divide-y divide-gray-200">
                                    ${pagos.length > 0 ? pagos.map(pago => `
                                        <tr class="hover:bg-gray-50">
                                            <td class="px-6 py-4 whitespace-nowrap">
                                                <div class="flex items-center">
                                                    <div class="h-10 w-10 bg-gradient-to-r from-yellow-500 to-orange-500 rounded-full flex items-center justify-center">
                                                        <span class="text-white font-medium text-sm">${pago.inscripciones?.estudiantes?.nombre?.charAt(0) || 'E'}${pago.inscripciones?.estudiantes?.apellido_paterno?.charAt(0) || 'S'}</span>
                                                    </div>
                                                    <div class="ml-4">
                                                        <div class="text-sm font-medium text-gray-900">${pago.inscripciones?.estudiantes?.nombre || 'N/A'}${pago.inscripciones?.estudiantes?.apellido_paterno ? ` ${pago.inscripciones.estudiantes.apellido_paterno}` : ''}</div>
                                                        <div class="text-sm text-gray-500">${pago.inscripciones?.estudiantes?.email || 'N/A'}</div>
                                                    </div>
                                                </div>
                                            </td>
                                            <td class="px-6 py-4 whitespace-nowrap">
                                                <div class="text-sm font-medium text-gray-900">${pago.inscripciones?.cursos?.nombre || 'N/A'}</div>
                                                <div class="text-sm text-gray-500">$${pago.inscripciones?.cursos?.precio || 0}</div>
                                            </td>
                                            <td class="px-6 py-4 whitespace-nowrap">
                                                <div class="text-sm font-medium text-gray-900">$${pago.monto || 0}</div>
                                                ${pago.referencia ? `<div class="text-sm text-gray-500">Ref: ${pago.referencia}</div>` : ''}
                                            </td>
                                            <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                                                ${pago.metodo_pago || 'N/A'}
                                            </td>
                                            <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                                                ${new Date(pago.fecha_pago).toLocaleDateString()}
                                            </td>
                                            <td class="px-6 py-4 whitespace-nowrap">
                                                <span class="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                                                    pago.estado === 'Completado' ? 'bg-green-100 text-green-800' : 
                                                    pago.estado === 'Pendiente' ? 'bg-yellow-100 text-yellow-800' : 
                                                    'bg-red-100 text-red-800'
                                                }">
                                                    ${pago.estado}
                                                </span>
                                            </td>
                                            <td class="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                                                <div class="flex space-x-2">
                                                    <button onclick="window.sistemaApp.formManager.showPagoForm(${JSON.stringify(pago).replace(/"/g, '&quot;')})" 
                                                            class="text-blue-600 hover:text-blue-800 transition-colors">
                                                        <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"></path>
                                                        </svg>
                                                    </button>
                                                    <button onclick="window.sistemaApp.eliminarPago('${pago.id}')" 
                                                            class="text-red-600 hover:text-red-800 transition-colors">
                                                        <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"></path>
                                                        </svg>
                                                    </button>
                                                </div>
                                            </td>
                                        </tr>
                                    `).join('') : `
                                        <tr>
                                            <td colspan="7" class="px-6 py-12 text-center">
                                                <div class="flex flex-col items-center">
                                                    <svg class="w-12 h-12 text-gray-400 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1"></path>
                                                    </svg>
                                                    <h3 class="text-lg font-medium text-gray-900 mb-2">No hay pagos registrados</h3>
                                                    <p class="text-gray-500 mb-4">Comienza registrando el primer pago</p>
                                                    <button onclick="window.sistemaApp.formManager.showPagoForm()" 
                                                            class="bg-yellow-600 hover:bg-yellow-700 text-white px-4 py-2 rounded-lg font-medium transition-colors">
                                                        Registrar Pago
                                                    </button>
                                                </div>
                                            </td>
                                        </tr>
                                    `}
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>
            `

            this.updateContent(html)

        } catch (error) {
            console.error('Error mostrando pagos:', error)
            this.updateContent(`
                <div class="text-center py-8">
                    <h2 class="text-2xl font-bold text-gray-900 mb-4">Error al cargar pagos</h2>
                    <p class="text-gray-600">${error.message}</p>
                </div>
            `)
        }
    }

    async eliminarPago(id) {
        if (!confirm('¿Estás seguro de que deseas eliminar este pago?')) {
            return
        }

        try {
            const result = await this.dbManager.deletePago(id)
            
            if (result.success) {
                this.showToast('Pago eliminado exitosamente', 'success')
                await this.showPagos()
            } else {
                throw new Error(result.error)
            }
        } catch (error) {
            console.error('Error eliminando pago:', error)
            this.showToast('Error al eliminar pago: ' + error.message, 'error')
        }
    }

    async showInstalaciones() {
        try {
            this.showSectionLoading('Cargando instalaciones...')
            const result = await this.dbManager.getInstalaciones()
            
            if (!result.success) {
                throw new Error(result.error)
            }

            const instalaciones = result.data || []
            this.allData.instalaciones = instalaciones

            const html = `
                <div class="space-y-6">
                    <!-- Header -->
                    <div class="flex justify-between items-center">
                        <h1 class="text-3xl font-bold text-gray-800 flex items-center">
                            <svg class="w-8 h-8 text-teal-600 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"></path>
                            </svg>
                            Gestión de Instalaciones
                        </h1>
                        <button onclick="window.sistemaApp.formManager.showInstalacionForm()" 
                                class="bg-teal-600 hover:bg-teal-700 text-white px-6 py-3 rounded-lg flex items-center space-x-2 shadow-md hover:shadow-lg transition-all">
                            <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4"></path>
                            </svg>
                            <span>Nueva Instalación</span>
                        </button>
                    </div>

                    <!-- Estadísticas -->
                    <div class="bg-white rounded-lg shadow-md p-6">
                        <div class="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
                            <div class="bg-teal-50 p-4 rounded-lg">
                                <div class="text-2xl font-bold text-teal-600">${instalaciones.length}</div>
                                <div class="text-sm text-gray-600">Total Instalaciones</div>
                            </div>
                            <div class="bg-green-50 p-4 rounded-lg">
                                <div class="text-2xl font-bold text-green-600">${instalaciones.filter(i => i.estado === 'Disponible').length}</div>
                                <div class="text-sm text-gray-600">Disponibles</div>
                            </div>
                            <div class="bg-yellow-50 p-4 rounded-lg">
                                <div class="text-2xl font-bold text-yellow-600">${instalaciones.filter(i => i.estado === 'Mantenimiento').length}</div>
                                <div class="text-sm text-gray-600">En Mantenimiento</div>
                            </div>
                            <div class="bg-red-50 p-4 rounded-lg">
                                <div class="text-2xl font-bold text-red-600">${instalaciones.filter(i => i.estado === 'Fuera de servicio').length}</div>
                                <div class="text-sm text-gray-600">Fuera de Servicio</div>
                            </div>
                        </div>
                    </div>

                    <!-- Lista de instalaciones -->
                    <div class="bg-white rounded-lg shadow-md overflow-hidden">
                        ${instalaciones.length === 0 ? `
                            <div class="text-center py-12">
                                <svg class="w-16 h-16 text-gray-300 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"></path>
                                </svg>
                                <p class="text-gray-500 mb-4">No hay instalaciones registradas</p>
                                <button onclick="window.sistemaApp.formManager.showInstalacionForm()" 
                                        class="bg-teal-600 hover:bg-teal-700 text-white px-4 py-2 rounded-lg">
                                    Agregar primera instalación
                                </button>
                            </div>
                        ` : `
                            <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 p-6">
                                ${instalaciones.map(instalacion => `
                                    <div class="border border-gray-200 rounded-lg p-6 hover:shadow-lg transition-shadow">
                                        <div class="flex justify-between items-start mb-4">
                                            <h3 class="text-xl font-semibold text-gray-800">${instalacion.nombre}</h3>
                                            <span class="px-3 py-1 text-xs font-medium rounded-full ${this.getEstadoInstalacionStyle(instalacion.estado)}">
                                                ${instalacion.estado}
                                            </span>
                                        </div>
                                        
                                        <div class="space-y-3 mb-4">
                                            <div class="flex items-center text-sm text-gray-600">
                                                <svg class="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M7 4V2a1 1 0 011-1h8a1 1 0 011 1v2h4a1 1 0 110 2h-1v12a2 2 0 01-2 2H5a2 2 0 01-2-2V6H2a1 1 0 110-2h4z"></path>
                                                </svg>
                                                <span class="font-medium">${instalacion.tipo}</span>
                                            </div>
                                            
                                            <div class="flex items-center text-sm text-gray-600">
                                                <svg class="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"></path>
                                                </svg>
                                                <span>Capacidad: <strong>${instalacion.capacidad_maxima} personas</strong></span>
                                            </div>
                                            
                                            ${instalacion.dimensiones ? `
                                                <div class="flex items-center text-sm text-gray-600">
                                                    <svg class="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 8V4m0 0h4M4 4l5 5m11-1V4m0 0h-4m4 0l-5 5M4 16v4m0 0h4m-4 0l5-5m11 5l-5-5m5 5v-4m0 4h-4"></path>
                                                    </svg>
                                                    <span>Dimensiones: <strong>${instalacion.dimensiones}</strong></span>
                                                </div>
                                            ` : ''}
                                            
                                            ${instalacion.temperatura_agua ? `
                                                <div class="flex items-center text-sm text-gray-600">
                                                    <svg class="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 10V3L4 14h7v7l9-11h-7z"></path>
                                                    </svg>
                                                    <span>Temperatura: <strong>${instalacion.temperatura_agua}°C</strong></span>
                                                </div>
                                            ` : ''}
                                        </div>
                                        
                                        ${instalacion.descripcion ? `
                                            <p class="text-sm text-gray-600 mb-4">${instalacion.descripcion}</p>
                                        ` : ''}
                                        
                                        <div class="flex space-x-2">
                                            <button onclick="window.sistemaApp.formManager.showInstalacionForm(${JSON.stringify(instalacion).replace(/"/g, '&quot;')})" 
                                                    class="flex-1 bg-blue-600 hover:bg-blue-700 text-white px-3 py-2 rounded text-sm transition-colors">
                                                Editar
                                            </button>
                                            <button onclick="window.sistemaApp.eliminarInstalacion('${instalacion.id}')" 
                                                    class="flex-1 bg-red-600 hover:bg-red-700 text-white px-3 py-2 rounded text-sm transition-colors">
                                                Eliminar
                                            </button>
                                        </div>
                                    </div>
                                `).join('')}
                            </div>
                        `}
                    </div>
                </div>
            `

            this.updateContent(html)
            this.hideSectionLoading()

        } catch (error) {
            console.error('Error mostrando instalaciones:', error)
            this.updateContent(`
                <div class="text-center py-8">
                    <h2 class="text-2xl font-bold text-gray-900 mb-4">Error al cargar instalaciones</h2>
                    <p class="text-gray-600">${error.message}</p>
                </div>
            `)
            this.hideSectionLoading()
        }
    }

    getEstadoInstalacionStyle(estado) {
        switch (estado) {
            case 'Disponible':
                return 'bg-green-100 text-green-800'
            case 'Mantenimiento':
                return 'bg-yellow-100 text-yellow-800'
            case 'Fuera de servicio':
                return 'bg-red-100 text-red-800'
            case 'Reservada':
                return 'bg-blue-100 text-blue-800'
            default:
                return 'bg-gray-100 text-gray-800'
        }
    }

    async eliminarInstalacion(id) {
        if (!confirm('¿Estás seguro de que deseas eliminar esta instalación?')) {
            return
        }

        try {
            const result = await this.dbManager.deleteInstalacion(id)
            
            if (result.success) {
                this.showToast('Instalación eliminada exitosamente', 'success')
                await this.showInstalaciones()
            } else {
                throw new Error(result.error)
            }
        } catch (error) {
            console.error('Error eliminando instalación:', error)
            this.showToast('Error al eliminar instalación: ' + error.message, 'error')
        }
    }

    async showReportes() {
        try {
            this.showSectionLoading('Generando reportes...')
            
            // Obtener todos los datos necesarios
            const [estudiantesResult, instructoresResult, cursosResult, inscripcionesResult, pagosResult, instalacionesResult] = await Promise.all([
                this.dbManager.getEstudiantes(),
                this.dbManager.getInstructores(),
                this.dbManager.getCursos(),
                this.dbManager.getInscripciones(),
                this.dbManager.getPagos(),
                this.dbManager.getInstalaciones()
            ])

            const estudiantes = estudiantesResult.data || []
            const instructores = instructoresResult.data || []
            const cursos = cursosResult.data || []
            const inscripciones = inscripcionesResult.data || []
            const pagos = pagosResult.data || []
            const instalaciones = instalacionesResult.data || []

            // Generar estadísticas
            const stats = this.generateReportStats(estudiantes, instructores, cursos, inscripciones, pagos, instalaciones)

            const html = `
                <div class="space-y-6">
                    <!-- Header -->
                    <div class="flex justify-between items-center">
                        <h1 class="text-3xl font-bold text-gray-800 flex items-center">
                            <svg class="w-8 h-8 text-indigo-600 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"></path>
                            </svg>
                            Sistema de Reportes
                        </h1>
                        <div class="flex space-x-2">
                            <button onclick="window.sistemaApp.exportReport('pdf')" 
                                    class="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-lg flex items-center space-x-2">
                                <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"></path>
                                </svg>
                                <span>Exportar PDF</span>
                            </button>
                            <button onclick="window.sistemaApp.exportReport('excel')" 
                                    class="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg flex items-center space-x-2">
                                <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"></path>
                                </svg>
                                <span>Exportar Excel</span>
                            </button>
                        </div>
                    </div>

                    <!-- Resumen Ejecutivo -->
                    <div class="bg-gradient-to-r from-indigo-500 to-purple-600 rounded-lg p-6 text-white">
                        <h2 class="text-2xl font-bold mb-4">📈 Resumen Ejecutivo</h2>
                        <div class="grid grid-cols-2 md:grid-cols-4 gap-4">
                            <div class="text-center">
                                <div class="text-3xl font-bold">${estudiantes.length}</div>
                                <div class="text-sm opacity-90">Estudiantes</div>
                            </div>
                            <div class="text-center">
                                <div class="text-3xl font-bold">${cursos.length}</div>
                                <div class="text-sm opacity-90">Cursos Activos</div>
                            </div>
                            <div class="text-center">
                                <div class="text-3xl font-bold">$${stats.ingresosTotales.toLocaleString()}</div>
                                <div class="text-sm opacity-90">Ingresos Totales</div>
                            </div>
                            <div class="text-center">
                                <div class="text-3xl font-bold">${stats.ocupacionPromedio}%</div>
                                <div class="text-sm opacity-90">Ocupación Promedio</div>
                            </div>
                        </div>
                    </div>

                    <!-- Reportes por Categoría -->
                    <div class="grid grid-cols-1 lg:grid-cols-2 gap-6">
                        <!-- Reporte de Estudiantes -->
                        <div class="bg-white rounded-lg shadow-md">
                            <div class="p-6 border-b border-gray-200">
                                <h3 class="text-xl font-semibold text-gray-800 flex items-center">
                                    <svg class="w-6 h-6 text-blue-600 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197m13.5 0A2.5 2.5 0 0021 14.5h1.5a2.5 2.5 0 00-2.4-2.45z"></path>
                                    </svg>
                                    Reporte de Estudiantes
                                </h3>
                            </div>
                            <div class="p-6">
                                <div class="space-y-4">
                                    <div class="flex justify-between">
                                        <span class="text-gray-600">Total de Estudiantes:</span>
                                        <span class="font-semibold">${estudiantes.length}</span>
                                    </div>
                                    <div class="flex justify-between">
                                        <span class="text-gray-600">Estudiantes Activos:</span>
                                        <span class="font-semibold text-green-600">${estudiantes.filter(e => e.activo).length}</span>
                                    </div>
                                    <div class="flex justify-between">
                                        <span class="text-gray-600">Principiantes:</span>
                                        <span class="font-semibold">${stats.estudiantesPorNivel.Principiante}</span>
                                    </div>
                                    <div class="flex justify-between">
                                        <span class="text-gray-600">Intermedios:</span>
                                        <span class="font-semibold">${stats.estudiantesPorNivel.Intermedio}</span>
                                    </div>
                                    <div class="flex justify-between">
                                        <span class="text-gray-600">Avanzados:</span>
                                        <span class="font-semibold">${stats.estudiantesPorNivel.Avanzado}</span>
                                    </div>
                                </div>
                                <div class="mt-6">
                                    <div class="chart-container chart-small">
                                        <canvas id="estudiantesChart"></canvas>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <!-- Reporte Financiero -->
                        <div class="bg-white rounded-lg shadow-md">
                            <div class="p-6 border-b border-gray-200">
                                <h3 class="text-xl font-semibold text-gray-800 flex items-center">
                                    <svg class="w-6 h-6 text-green-600 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1"></path>
                                    </svg>
                                    Reporte Financiero
                                </h3>
                            </div>
                            <div class="p-6">
                                <div class="space-y-4">
                                    <div class="flex justify-between">
                                        <span class="text-gray-600">Ingresos Totales:</span>
                                        <span class="font-semibold text-green-600">$${stats.ingresosTotales.toLocaleString()}</span>
                                    </div>
                                    <div class="flex justify-between">
                                        <span class="text-gray-600">Pagos Completados:</span>
                                        <span class="font-semibold text-green-600">$${stats.pagosCompletados.toLocaleString()}</span>
                                    </div>
                                    <div class="flex justify-between">
                                        <span class="text-gray-600">Pagos Pendientes:</span>
                                        <span class="font-semibold text-red-600">$${stats.pagosPendientes.toLocaleString()}</span>
                                    </div>
                                    <div class="flex justify-between">
                                        <span class="text-gray-600">Ingreso Promedio por Curso:</span>
                                        <span class="font-semibold">$${stats.ingresoPromedioPorCurso.toLocaleString()}</span>
                                    </div>
                                </div>
                                <div class="mt-6">
                                    <div class="chart-container chart-small">
                                        <canvas id="financieroChart"></canvas>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <!-- Reporte de Cursos -->
                        <div class="bg-white rounded-lg shadow-md">
                            <div class="p-6 border-b border-gray-200">
                                <h3 class="text-xl font-semibold text-gray-800 flex items-center">
                                    <svg class="w-6 h-6 text-purple-600 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.746 0 3.332.477 4.5 1.253v13C19.832 18.477 18.246 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"></path>
                                    </svg>
                                    Reporte de Cursos
                                </h3>
                            </div>
                            <div class="p-6">
                                <div class="space-y-4">
                                    <div class="flex justify-between">
                                        <span class="text-gray-600">Total de Cursos:</span>
                                        <span class="font-semibold">${cursos.length}</span>
                                    </div>
                                    <div class="flex justify-between">
                                        <span class="text-gray-600">Cursos Activos:</span>
                                        <span class="font-semibold text-green-600">${cursos.filter(c => c.estado === 'Activo').length}</span>
                                    </div>
                                    <div class="flex justify-between">
                                        <span class="text-gray-600">Total Inscripciones:</span>
                                        <span class="font-semibold">${inscripciones.length}</span>
                                    </div>
                                    <div class="flex justify-between">
                                        <span class="text-gray-600">Curso Más Popular:</span>
                                        <span class="font-semibold text-purple-600">${stats.cursoMasPopular}</span>
                                    </div>
                                </div>
                                <div class="mt-6">
                                    <div class="chart-container chart-small">
                                        <canvas id="cursosChart"></canvas>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <!-- Reporte de Instalaciones -->
                        <div class="bg-white rounded-lg shadow-md">
                            <div class="p-6 border-b border-gray-200">
                                <h3 class="text-xl font-semibold text-gray-800 flex items-center">
                                    <svg class="w-6 h-6 text-teal-600 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"></path>
                                    </svg>
                                    Reporte de Instalaciones
                                </h3>
                            </div>
                            <div class="p-6">
                                <div class="space-y-4">
                                    <div class="flex justify-between">
                                        <span class="text-gray-600">Total Instalaciones:</span>
                                        <span class="font-semibold">${instalaciones.length}</span>
                                    </div>
                                    <div class="flex justify-between">
                                        <span class="text-gray-600">Disponibles:</span>
                                        <span class="font-semibold text-green-600">${instalaciones.filter(i => i.estado === 'Disponible').length}</span>
                                    </div>
                                    <div class="flex justify-between">
                                        <span class="text-gray-600">En Mantenimiento:</span>
                                        <span class="font-semibold text-yellow-600">${instalaciones.filter(i => i.estado === 'Mantenimiento').length}</span>
                                    </div>
                                    <div class="flex justify-between">
                                        <span class="text-gray-600">Capacidad Total:</span>
                                        <span class="font-semibold">${stats.capacidadTotal} personas</span>
                                    </div>
                                </div>
                                <div class="mt-6">
                                    <div class="chart-container chart-small">
                                        <canvas id="instalacionesChart"></canvas>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    <!-- Tabla de Detalles -->
                    <div class="bg-white rounded-lg shadow-md">
                        <div class="p-6 border-b border-gray-200">
                            <h3 class="text-xl font-semibold text-gray-800">📋 Detalles por Curso</h3>
                        </div>
                        <div class="overflow-x-auto">
                            <table class="min-w-full divide-y divide-gray-200">
                                <thead class="bg-gray-50">
                                    <tr>
                                        <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Curso</th>
                                        <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Instructor</th>
                                        <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Inscripciones</th>
                                        <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Capacidad</th>
                                        <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Ocupación</th>
                                        <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Ingresos</th>
                                    </tr>
                                </thead>
                                <tbody class="bg-white divide-y divide-gray-200">
                                    ${this.generateCursoDetailsRows(cursos, inscripciones, pagos, instructores)}
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>
            `

            this.updateContent(html)
            this.hideSectionLoading()

            // Generar gráficos después de actualizar el contenido
            setTimeout(() => {
                this.generateReportCharts(stats, estudiantes, pagos, cursos, instalaciones)
            }, 100)

        } catch (error) {
            console.error('Error mostrando reportes:', error)
            this.updateContent(`
                <div class="text-center py-8">
                    <h2 class="text-2xl font-bold text-gray-900 mb-4">Error al generar reportes</h2>
                    <p class="text-gray-600">${error.message}</p>
                </div>
            `)
            this.hideSectionLoading()
        }
    }

    generateReportStats(estudiantes, instructores, cursos, inscripciones, pagos, instalaciones) {
        const stats = {
            // Estudiantes por nivel
            estudiantesPorNivel: {
                Principiante: estudiantes.filter(e => e.nivel_natacion === 'Principiante').length,
                Intermedio: estudiantes.filter(e => e.nivel_natacion === 'Intermedio').length,
                Avanzado: estudiantes.filter(e => e.nivel_natacion === 'Avanzado').length,
                Competitivo: estudiantes.filter(e => e.nivel_natacion === 'Competitivo').length
            },

            // Finanzas
            ingresosTotales: pagos.reduce((sum, pago) => sum + (parseFloat(pago.monto) || 0), 0),
            pagosCompletados: pagos.filter(p => p.estado === 'Completado').reduce((sum, pago) => sum + (parseFloat(pago.monto) || 0), 0),
            pagosPendientes: pagos.filter(p => p.estado === 'Pendiente').reduce((sum, pago) => sum + (parseFloat(pago.monto) || 0), 0),

            // Cursos
            cursoMasPopular: this.getCursoMasPopular(cursos, inscripciones),
            ingresoPromedioPorCurso: cursos.length > 0 ? pagos.reduce((sum, pago) => sum + (parseFloat(pago.monto) || 0), 0) / cursos.length : 0,

            // Ocupación
            ocupacionPromedio: this.getOcupacionPromedio(cursos, inscripciones),

            // Instalaciones
            capacidadTotal: instalaciones.reduce((sum, inst) => sum + (inst.capacidad_maxima || 0), 0)
        }

        return stats
    }

    getCursoMasPopular(cursos, inscripciones) {
        if (cursos.length === 0) return 'N/A'
        
        const inscripcionesPorCurso = {}
        inscripciones.forEach(inscripcion => {
            const cursoId = inscripcion.curso_id
            inscripcionesPorCurso[cursoId] = (inscripcionesPorCurso[cursoId] || 0) + 1
        })

        let maxInscripciones = 0
        let cursoMasPopularId = null
        
        Object.entries(inscripcionesPorCurso).forEach(([cursoId, count]) => {
            if (count > maxInscripciones) {
                maxInscripciones = count
                cursoMasPopularId = cursoId
            }
        })

        const cursoPopular = cursos.find(c => c.id === cursoMasPopularId)
        return cursoPopular ? cursoPopular.nombre : 'N/A'
    }

    getOcupacionPromedio(cursos, inscripciones) {
        if (cursos.length === 0) return 0

        const ocupaciones = cursos.map(curso => {
            const inscripcionesCurso = inscripciones.filter(i => i.curso_id === curso.id && i.estado === 'Activa').length
            return curso.capacidad_maxima > 0 ? (inscripcionesCurso / curso.capacidad_maxima) * 100 : 0
        })

        const promedio = ocupaciones.reduce((sum, occ) => sum + occ, 0) / ocupaciones.length
        return Math.round(promedio)
    }

    generateCursoDetailsRows(cursos, inscripciones, pagos, instructores) {
        return cursos.map(curso => {
            const instructor = instructores.find(i => i.id === curso.instructor_id)
            const inscripcionesCurso = inscripciones.filter(i => i.curso_id === curso.id && i.estado === 'Activa')
            const ocupacion = curso.capacidad_maxima > 0 ? Math.round((inscripcionesCurso.length / curso.capacidad_maxima) * 100) : 0
            
            // Calcular ingresos del curso
            const inscripcionesIds = inscripcionesCurso.map(i => i.id)
            const ingresosCurso = pagos
                .filter(p => inscripcionesIds.includes(p.inscripcion_id) && p.estado === 'Completado')
                .reduce((sum, pago) => sum + (parseFloat(pago.monto) || 0), 0)

            return `
                <tr>
                    <td class="px-6 py-4 whitespace-nowrap">
                        <div class="text-sm font-medium text-gray-900">${curso.nombre}</div>
                        <div class="text-sm text-gray-500">${curso.nivel}</div>
                    </td>
                    <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                        ${instructor ? `${instructor.nombre} ${instructor.apellido}` : 'Sin asignar'}
                    </td>
                    <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                        ${inscripcionesCurso.length}
                    </td>
                    <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                        ${curso.capacidad_maxima}
                    </td>
                    <td class="px-6 py-4 whitespace-nowrap">
                        <div class="flex items-center">
                            <div class="flex-1 bg-gray-200 rounded-full h-2 mr-2">
                                <div class="bg-blue-600 h-2 rounded-full" style="width: ${ocupacion}%"></div>
                            </div>
                            <span class="text-sm text-gray-900">${ocupacion}%</span>
                        </div>
                    </td>
                    <td class="px-6 py-4 whitespace-nowrap text-sm font-medium text-green-600">
                        $${ingresosCurso.toLocaleString()}
                    </td>
                </tr>
            `
        }).join('')
    }

    generateReportCharts(stats, estudiantes, pagos, cursos, instalaciones) {
        // Gráfico de Estudiantes por Nivel
        const estudiantesCtx = document.getElementById('estudiantesChart')
        if (estudiantesCtx) {
            new Chart(estudiantesCtx, {
                type: 'doughnut',
                data: {
                    labels: ['Principiante', 'Intermedio', 'Avanzado', 'Competitivo'],
                    datasets: [{
                        data: [
                            stats.estudiantesPorNivel.Principiante,
                            stats.estudiantesPorNivel.Intermedio,
                            stats.estudiantesPorNivel.Avanzado,
                            stats.estudiantesPorNivel.Competitivo
                        ],
                        backgroundColor: ['#3B82F6', '#10B981', '#F59E0B', '#8B5CF6'],
                        borderWidth: 2,
                        borderColor: '#ffffff'
                    }]
                },
                options: {
                    responsive: true,
                    maintainAspectRatio: false,
                    plugins: {
                        legend: {
                            position: 'bottom',
                            labels: { padding: 15, usePointStyle: true }
                        }
                    }
                }
            })
        }

        // Gráfico Financiero
        const financieroCtx = document.getElementById('financieroChart')
        if (financieroCtx) {
            new Chart(financieroCtx, {
                type: 'bar',
                data: {
                    labels: ['Completados', 'Pendientes'],
                    datasets: [{
                        label: 'Montos ($)',
                        data: [stats.pagosCompletados, stats.pagosPendientes],
                        backgroundColor: ['#10B981', '#EF4444'],
                        borderColor: ['#059669', '#DC2626'],
                        borderWidth: 1
                    }]
                },
                options: {
                    responsive: true,
                    maintainAspectRatio: false,
                    plugins: {
                        legend: { display: false }
                    },
                    scales: {
                        y: {
                            beginAtZero: true,
                            ticks: {
                                callback: function(value) {
                                    return '$' + value.toLocaleString()
                                }
                            }
                        }
                    }
                }
            })
        }

        // Gráfico de Cursos por Estado
        const cursosCtx = document.getElementById('cursosChart')
        if (cursosCtx) {
            const cursosActivos = cursos.filter(c => c.estado === 'Activo').length
            const cursosInactivos = cursos.filter(c => c.estado !== 'Activo').length
            
            new Chart(cursosCtx, {
                type: 'pie',
                data: {
                    labels: ['Activos', 'Inactivos'],
                    datasets: [{
                        data: [cursosActivos, cursosInactivos],
                        backgroundColor: ['#8B5CF6', '#6B7280'],
                        borderWidth: 2,
                        borderColor: '#ffffff'
                    }]
                },
                options: {
                    responsive: true,
                    maintainAspectRatio: false,
                    plugins: {
                        legend: {
                            position: 'bottom',
                            labels: { padding: 15, usePointStyle: true }
                        }
                    }
                }
            })
        }

        // Gráfico de Instalaciones por Estado
        const instalacionesCtx = document.getElementById('instalacionesChart')
        if (instalacionesCtx) {
            const disponibles = instalaciones.filter(i => i.estado === 'Disponible').length
            const mantenimiento = instalaciones.filter(i => i.estado === 'Mantenimiento').length
            const fueraServicio = instalaciones.filter(i => i.estado === 'Fuera de servicio').length
            
            new Chart(instalacionesCtx, {
                type: 'doughnut',
                data: {
                    labels: ['Disponibles', 'Mantenimiento', 'Fuera de Servicio'],
                    datasets: [{
                        data: [disponibles, mantenimiento, fueraServicio],
                        backgroundColor: ['#10B981', '#F59E0B', '#EF4444'],
                        borderWidth: 2,
                        borderColor: '#ffffff'
                    }]
                },
                options: {
                    responsive: true,
                    maintainAspectRatio: false,
                    plugins: {
                        legend: {
                            position: 'bottom',
                            labels: { padding: 15, usePointStyle: true }
                        }
                    }
                }
            })
        }
    }

    exportReport(format) {
        if (format === 'pdf') {
            // Simulación de exportación PDF
            this.showToast('Funcionalidad de exportación PDF en desarrollo', 'info')
        } else if (format === 'excel') {
            // Simulación de exportación Excel
            this.showToast('Funcionalidad de exportación Excel en desarrollo', 'info')
        }
    }

    // ==========================================
    // UTILIDADES DE UI
    // ==========================================

    showGlobalLoading(message = 'Cargando...') {
        const loadingHTML = `
            <div id="globalLoadingOverlay" class="fixed inset-0 bg-blue-600 flex items-center justify-center z-50">
                <div class="text-center text-white">
                    <div class="animate-spin rounded-full h-16 w-16 border-b-2 border-white mx-auto mb-4"></div>
                    <h2 class="text-2xl font-bold mb-2">🏊‍♂️ Escuela Delfines</h2>
                    <p class="text-blue-100">${message}</p>
                </div>
            </div>
        `
        document.body.insertAdjacentHTML('beforeend', loadingHTML)
    }

    hideGlobalLoading() {
        const overlay = document.getElementById('globalLoadingOverlay')
        if (overlay) {
            overlay.remove()
        }
    }

    showSectionLoading(message = 'Cargando...') {
        this.updateContent(`
            <div class="flex items-center justify-center py-12">
                <div class="text-center">
                    <div class="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
                    <p class="text-gray-600">${message}</p>
                </div>
            </div>
        `)
        
        // Agregar alerta informativa de carga
        this.logInfoOperation('Carga de Datos', message)
    }

    hideSectionLoading() {
        // No action needed, content will be replaced
    }

    getErrorHTML(title, message) {
        return `
            <div class="text-center py-12">
                <div class="text-red-600 mb-4">
                    <svg class="mx-auto h-12 w-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                    </svg>
                </div>
                <h2 class="text-2xl font-bold text-gray-800 mb-2">${title}</h2>
                <p class="text-gray-600 mb-4">${message}</p>
                <button onclick="window.location.reload()" class="bg-blue-600 text-white px-4 py-2 rounded">
                    Recargar Página
                </button>
            </div>
        `
    }

    showErrorPage(message) {
        this.updateContent(this.getErrorHTML('Error del Sistema', message))
    }

    showToast(message, type = 'info') {
        const colors = {
            success: 'bg-green-500',
            error: 'bg-red-500',
            warning: 'bg-yellow-500',
            info: 'bg-blue-500'
        }

        const toast = document.createElement('div')
        toast.className = `fixed top-4 right-4 ${colors[type]} text-white px-6 py-3 rounded-lg shadow-lg z-50 transform translate-x-full transition-transform duration-300`
        toast.textContent = message

        document.body.appendChild(toast)

        setTimeout(() => toast.classList.remove('translate-x-full'), 100)
        setTimeout(() => {
            toast.classList.add('translate-x-full')
            setTimeout(() => toast.remove(), 300)
        }, 5000)
    }

    setupRealtimeSubscriptions() {
        // Suscribirse a cambios en tiempo real
        this.dbManager.subscribeToChanges('estudiantes', (payload) => {
            console.log('Cambio en estudiantes:', payload)
            if (this.currentSection === 'estudiantes') {
                this.showEstudiantes() // Recargar estudiantes
            }
        })

        this.dbManager.subscribeToChanges('instructores', (payload) => {
            console.log('Cambio en instructores:', payload)
            if (this.currentSection === 'instructores') {
                this.showInstructores() // Recargar instructores
            }
        })

        this.dbManager.subscribeToChanges('instalaciones', (payload) => {
            console.log('Cambio en instalaciones:', payload)
            if (this.currentSection === 'instalaciones') {
                this.showInstalaciones() // Recargar instalaciones
            }
        })
    }

    applySearch() {
        switch (this.currentSection) {
            case 'estudiantes':
                this.filterEstudiantes()
                break
            // Agregar otros casos según se implementen
        }
    }

    showNotification(message, type = 'info') {
        this.showToast(message, type)
    }

    // ==========================================
    // SISTEMA DE ALERTAS
    // ==========================================

    addAlert(message, type = 'info', details = null) {
        const alert = {
            id: Date.now() + Math.random(),
            message,
            type, // success, error, warning, info
            details,
            timestamp: new Date(),
            read: false
        }

        // Agregar al inicio del array
        this.alerts.unshift(alert)

        // Mantener solo los últimos N alertas
        if (this.alerts.length > this.alertsMaxCount) {
            this.alerts = this.alerts.slice(0, this.alertsMaxCount)
        }

        // Actualizar UI
        this.updateAlertsUI()
        
        // Auto-limpiar alertas de éxito después de 30 segundos
        if (type === 'success') {
            setTimeout(() => {
                this.removeAlert(alert.id)
            }, 30000)
        }

        console.log(`📢 Alert [${type.toUpperCase()}]: ${message}`, details || '')
    }

    removeAlert(alertId) {
        this.alerts = this.alerts.filter(alert => alert.id !== alertId)
        this.updateAlertsUI()
    }

    clearAllAlerts() {
        this.alerts = []
        this.updateAlertsUI()
    }

    markAlertAsRead(alertId) {
        const alert = this.alerts.find(a => a.id === alertId)
        if (alert) {
            alert.read = true
            this.updateAlertsUI()
        }
    }

    toggleAlertsPanel() {
        this.alertsPanelOpen = !this.alertsPanelOpen
        const panel = document.getElementById('alertsPanel')
        
        if (this.alertsPanelOpen) {
            panel.classList.add('alerts-panel-open')
            // Marcar todas las alertas como leídas cuando se abre el panel
            this.alerts.forEach(alert => alert.read = true)
            this.updateAlertsUI()
        } else {
            panel.classList.remove('alerts-panel-open')
        }

        // Cerrar el panel si se hace clic fuera de él
        if (this.alertsPanelOpen) {
            setTimeout(() => {
                document.addEventListener('click', this.closeAlertsPanel.bind(this), { once: true })
            }, 100)
        }
    }

    closeAlertsPanel(event) {
        const panel = document.getElementById('alertsPanel')
        const button = document.getElementById('alertsButton')
        
        if (!panel.contains(event.target) && !button.contains(event.target)) {
            this.alertsPanelOpen = false
            panel.classList.remove('alerts-panel-open')
        }
    }

    updateAlertsUI() {
        const badge = document.getElementById('alertsBadge')
        const alertsList = document.getElementById('alertsList')
        const systemStatus = document.getElementById('systemStatus')
        const lastUpdate = document.getElementById('lastUpdate')

        if (!badge || !alertsList) return

        // Contar alertas no leídas
        const unreadCount = this.alerts.filter(alert => !alert.read).length
        
        // Actualizar badge
        if (unreadCount > 0) {
            badge.textContent = unreadCount > 99 ? '99+' : unreadCount
            badge.classList.remove('opacity-0')
            badge.classList.add('badge-pulse')
        } else {
            badge.classList.add('opacity-0')
            badge.classList.remove('badge-pulse')
        }

        // Actualizar lista de alertas
        if (this.alerts.length === 0) {
            alertsList.innerHTML = `
                <div class="p-4 text-center text-gray-500">
                    <svg class="w-8 h-8 mx-auto mb-2 text-gray-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                    </svg>
                    <p class="text-sm">No hay alertas pendientes</p>
                </div>
            `
        } else {
            alertsList.innerHTML = this.alerts.map(alert => this.generateAlertHTML(alert)).join('')
        }

        // Actualizar estado del sistema
        const hasErrors = this.alerts.some(alert => alert.type === 'error' && !alert.read)
        const hasWarnings = this.alerts.some(alert => alert.type === 'warning' && !alert.read)
        
        if (hasErrors) {
            systemStatus.textContent = 'Con Errores'
            systemStatus.className = 'text-red-600 font-medium'
        } else if (hasWarnings) {
            systemStatus.textContent = 'Con Advertencias'
            systemStatus.className = 'text-yellow-600 font-medium'
        } else {
            systemStatus.textContent = 'Operativo'
            systemStatus.className = 'text-green-600 font-medium'
        }

        // Actualizar timestamp
        if (lastUpdate) {
            lastUpdate.textContent = `Actualizado ${this.getRelativeTime(new Date())}`
        }
    }

    generateAlertHTML(alert) {
        const typeIcons = {
            success: `<svg class="w-4 h-4 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                      </svg>`,
            error: `<svg class="w-4 h-4 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                     <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                   </svg>`,
            warning: `<svg class="w-4 h-4 text-yellow-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                       <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L3.732 16.5c-.77.833.192 2.5 1.732 2.5z"></path>
                     </svg>`,
            info: `<svg class="w-4 h-4 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                  </svg>`
        }

        const typeColors = {
            success: 'alert-success',
            error: 'alert-error',
            warning: 'alert-warning',
            info: 'alert-info'
        }

        return `
            <div class="alert-item ${typeColors[alert.type]} p-3 border-b border-gray-100 ${alert.read ? 'opacity-60' : ''} alert-fade-in">
                <div class="flex items-start space-x-3">
                    <div class="flex-shrink-0 mt-0.5">
                        ${typeIcons[alert.type]}
                    </div>
                    <div class="flex-1 min-w-0">
                        <p class="text-sm font-medium text-gray-900">${alert.message}</p>
                        ${alert.details ? `<p class="text-xs text-gray-500 mt-1">${alert.details}</p>` : ''}
                        <p class="text-xs text-gray-400 mt-1">${this.getRelativeTime(alert.timestamp)}</p>
                    </div>
                    <div class="flex-shrink-0">
                        <button onclick="window.sistemaApp.removeAlert(${alert.id})" 
                                class="text-gray-400 hover:text-gray-600 transition-colors">
                            <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path>
                            </svg>
                        </button>
                    </div>
                </div>
            </div>
        `
    }

    getRelativeTime(date) {
        const now = new Date()
        const diffInSeconds = Math.floor((now - date) / 1000)
        
        if (diffInSeconds < 60) {
            return 'hace un momento'
        } else if (diffInSeconds < 3600) {
            const minutes = Math.floor(diffInSeconds / 60)
            return `hace ${minutes} minuto${minutes !== 1 ? 's' : ''}`
        } else if (diffInSeconds < 86400) {
            const hours = Math.floor(diffInSeconds / 3600)
            return `hace ${hours} hora${hours !== 1 ? 's' : ''}`
        } else {
            const days = Math.floor(diffInSeconds / 86400)
            return `hace ${days} día${days !== 1 ? 's' : ''}`
        }
    }

    // Métodos para integrar alertas con operaciones del sistema
    logSuccessOperation(operation, details = null) {
        this.addAlert(`✅ ${operation} completado exitosamente`, 'success', details)
    }

    logErrorOperation(operation, error, details = null) {
        this.addAlert(`❌ Error en ${operation}`, 'error', `${error}${details ? ` - ${details}` : ''}`)
    }

    logWarningOperation(operation, warning, details = null) {
        this.addAlert(`⚠️ Advertencia en ${operation}`, 'warning', `${warning}${details ? ` - ${details}` : ''}`)
    }

    logInfoOperation(operation, info, details = null) {
        this.addAlert(`ℹ️ ${operation}`, 'info', `${info}${details ? ` - ${details}` : ''}`)
    }
}

// ==========================================
// INICIALIZACIÓN DEL SISTEMA
// ==========================================

let sistemaInicializado = false

async function inicializarSistemaSupabase() {
    try {
        if (sistemaInicializado) {
            console.log('⚠️ Sistema ya inicializado, omitiendo...')
            return
        }
        
        console.log('🔍 Iniciando Sistema Delfines con Supabase...')
        const sistema = new SistemaDelfiinesSupabase()
        await sistema.init()
        sistemaInicializado = true
        
        // Hacer disponible globalmente
        window.sistemaApp = sistema
        
        console.log('🎉 Sistema Delfines con Supabase iniciado exitosamente')
    } catch (error) {
        console.error('❌ Error al inicializar sistema:', error)
        sistemaInicializado = false
    }
}

// Inicializar cuando el DOM esté listo
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', inicializarSistemaSupabase)
} else {
    inicializarSistemaSupabase()
}

// Hacer disponible globalmente
window.SistemaDelfiinesSupabase = SistemaDelfiinesSupabase