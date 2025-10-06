// ==========================================
// GESTOR DE FORMULARIOS PROFESIONAL
// Sistema de Gestión Escuela de Natación Delfines
// ==========================================

class FormManager {
    constructor(dbManager) {
        this.db = dbManager
        this.currentModal = null
        // Acceder a catálogos y validaciones globales
        this.catalogos = window.catalogos
        this.formValidation = window.formValidation
    }

    // ==========================================
    // FORMULARIOS PARA ESTUDIANTES
    // ==========================================

    async showEstudianteForm(estudiante = null) {
        const isEdit = estudiante !== null
        const title = isEdit ? 'Editar Estudiante' : 'Nuevo Estudiante'
        
        const formHTML = `
            <div class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
                <div class="bg-white rounded-lg w-full max-w-4xl max-h-screen overflow-y-auto">
                    <div class="sticky top-0 bg-white border-b border-gray-200 px-6 py-4 flex justify-between items-center">
                        <h2 class="text-2xl font-bold text-gray-800 flex items-center">
                            <svg class="w-8 h-8 text-blue-600 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197m13.5 0A2.5 2.5 0 0021 14.5h1.5a2.5 2.5 0 00-2.4-2.45z"></path>
                            </svg>
                            ${title}
                        </h2>
                        <button onclick="this.closest('.fixed').remove()" class="text-gray-500 hover:text-gray-700 p-2">
                            <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path>
                            </svg>
                        </button>
                    </div>
                    
                    <form id="estudianteForm" class="p-6 space-y-6">
                        <!-- Información Personal -->
                        <div class="bg-blue-50 p-4 rounded-lg">
                            <h3 class="text-lg font-semibold text-blue-800 mb-4 flex items-center">
                                <svg class="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"></path>
                                </svg>
                                Información Personal
                            </h3>
                            <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
                                <div>
                                    <label class="block text-sm font-medium text-gray-700 mb-1">
                                        Nombre <span class="text-red-500">*</span>
                                    </label>
                                    <input type="text" name="nombre" value="${estudiante?.nombre || ''}" 
                                           class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500" 
                                           required placeholder="Nombre del estudiante">
                                </div>
                                <div>
                                    <label class="block text-sm font-medium text-gray-700 mb-1">
                                        Apellido Paterno <span class="text-red-500">*</span>
                                    </label>
                                    <input type="text" name="apellido_paterno" value="${estudiante?.apellido_paterno || ''}" 
                                           class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500" 
                                           required placeholder="Apellido paterno">
                                </div>
                                <div>
                                    <label class="block text-sm font-medium text-gray-700 mb-1">Apellido Materno</label>
                                    <input type="text" name="apellido_materno" value="${estudiante?.apellido_materno || ''}" 
                                           class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500" 
                                           placeholder="Apellido materno">
                                </div>
                                <div>
                                    <label class="block text-sm font-medium text-gray-700 mb-1">Fecha de Nacimiento</label>
                                    <input type="date" name="fecha_nacimiento" value="${estudiante?.fecha_nacimiento || ''}" 
                                           max="${new Date().toISOString().split('T')[0]}"
                                           class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500">
                                </div>
                                <div>
                                    <label class="block text-sm font-medium text-gray-700 mb-1">Género</label>
                                    <select name="genero" class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500">
                                        <option value="">Seleccionar género</option>
                                        ${catalogos.generos.map(genero => `
                                            <option value="${genero}" ${estudiante?.genero === genero ? 'selected' : ''}>${genero}</option>
                                        `).join('')}
                                    </select>
                                </div>
                                <div>
                                    <label class="block text-sm font-medium text-gray-700 mb-1">Nivel de Natación</label>
                                    <select name="nivel_natacion" class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500">
                                        <option value="">Seleccionar nivel</option>
                                        ${catalogos.niveles_curso.map(nivel => `
                                            <option value="${nivel}" ${estudiante?.nivel_natacion === nivel ? 'selected' : ''}>${nivel}</option>
                                        `).join('')}
                                    </select>
                                </div>
                            </div>
                        </div>

                        <!-- Información de Contacto -->
                        <div class="bg-green-50 p-4 rounded-lg">
                            <h3 class="text-lg font-semibold text-green-800 mb-4 flex items-center">
                                <svg class="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"></path>
                                </svg>
                                Información de Contacto
                            </h3>
                            <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div>
                                    <label class="block text-sm font-medium text-gray-700 mb-1">Teléfono</label>
                                    <input type="tel" name="telefono" value="${estudiante?.telefono || ''}" 
                                           placeholder="${formValidation.telefono.placeholder}"
                                           pattern="${formValidation.telefono.pattern.source}"
                                           class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500">
                                    <small class="text-gray-500 text-xs">${formValidation.telefono.message}</small>
                                </div>
                                <div>
                                    <label class="block text-sm font-medium text-gray-700 mb-1">Email</label>
                                    <input type="email" name="email" value="${estudiante?.email || ''}" 
                                           pattern="${formValidation.email.pattern.source}"
                                           class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                                           placeholder="correo@ejemplo.com">
                                    <small class="text-gray-500 text-xs">${formValidation.email.message}</small>
                                </div>
                                <div class="md:col-span-2">
                                    <label class="block text-sm font-medium text-gray-700 mb-1">Dirección</label>
                                    <textarea name="direccion" rows="2" 
                                              class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                                              placeholder="Dirección completa del estudiante">${estudiante?.direccion || ''}</textarea>
                                </div>
                            </div>
                        </div>

                        <!-- Información Médica y de Emergencia -->
                        <div class="bg-red-50 p-4 rounded-lg">
                            <h3 class="text-lg font-semibold text-red-800 mb-4 flex items-center">
                                <svg class="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"></path>
                                </svg>
                                Información Médica y de Emergencia
                            </h3>
                            <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div>
                                    <label class="block text-sm font-medium text-gray-700 mb-1">Contacto de Emergencia</label>
                                    <textarea name="contacto_emergencia" rows="2" 
                                              class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                                              placeholder="Nombre, relación y teléfono del contacto de emergencia">${estudiante?.contacto_emergencia || ''}</textarea>
                                </div>
                                <div>
                                    <label class="block text-sm font-medium text-gray-700 mb-1">Tutor Responsable</label>
                                    <input type="text" name="tutor_responsable" value="${estudiante?.tutor_responsable || ''}" 
                                           class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                                           placeholder="Nombre del tutor o responsable">
                                </div>
                                <div>
                                    <label class="block text-sm font-medium text-gray-700 mb-1">Condiciones Médicas</label>
                                    <textarea name="condiciones_medicas" rows="2" 
                                              class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                                              placeholder="Condiciones médicas relevantes">${estudiante?.condiciones_medicas || ''}</textarea>
                                </div>
                                <div>
                                    <label class="block text-sm font-medium text-gray-700 mb-1">Alergias</label>
                                    <textarea name="alergias" rows="2" 
                                              class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                                              placeholder="Alergias conocidas">${estudiante?.alergias || ''}</textarea>
                                </div>
                            </div>
                        </div>

                        <div class="flex justify-end space-x-3 pt-4 border-t border-gray-200">
                            <button type="button" onclick="this.closest('.fixed').remove()" 
                                    class="px-6 py-2 border border-gray-300 rounded-md text-gray-700 hover:bg-gray-50 flex items-center">
                                <svg class="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path>
                                </svg>
                                Cancelar
                            </button>
                            <button type="submit" 
                                    class="px-6 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 flex items-center">
                                <svg class="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7H5a2 2 0 00-2 2v9a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2h-3m-1 4l-3 3m0 0l-3-3m3 3V4"></path>
                                </svg>
                                ${isEdit ? 'Actualizar' : 'Guardar'} Estudiante
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        `

        // Crear modal
        const modalDiv = document.createElement('div')
        modalDiv.innerHTML = formHTML
        document.body.appendChild(modalDiv)
        this.currentModal = modalDiv

        // Manejar envío del formulario
        const form = document.getElementById('estudianteForm')
        form.addEventListener('submit', async (e) => {
            e.preventDefault()
            await this.handleEstudianteSubmit(form, isEdit, estudiante?.id)
        })
    }

    async handleEstudianteSubmit(form, isEdit, estudianteId) {
        try {
            const formData = new FormData(form)
            const estudianteData = {}
            
            for (let [key, value] of formData.entries()) {
                estudianteData[key] = value || null
            }

            // Mostrar loading
            this.showLoading('Guardando estudiante...')

            let result
            if (isEdit) {
                result = await this.db.updateEstudiante(estudianteId, estudianteData)
            } else {
                result = await this.db.createEstudiante(estudianteData)
            }

            this.hideLoading()

            if (result.success) {
                // Cerrar modal
                this.currentModal.remove()
                this.currentModal = null
                
                // Mostrar mensaje de éxito
                this.showToast(
                    isEdit ? 'Estudiante actualizado exitosamente' : 'Estudiante creado exitosamente', 
                    'success'
                )
                
                // Recargar la sección actual
                if (window.sistemaApp && window.sistemaApp.currentSection === 'estudiantes') {
                    window.sistemaApp.showEstudiantes()
                }
            } else {
                throw new Error(result.error)
            }
        } catch (error) {
            this.hideLoading()
            console.error('Error al guardar estudiante:', error)
            this.showToast('Error al guardar el estudiante: ' + error.message, 'error')
        }
    }

    // ==========================================
    // FORMULARIOS PARA INSTRUCTORES
    // ==========================================

    async showInstructorForm(instructor = null) {
        const isEdit = instructor !== null
        const title = isEdit ? 'Editar Instructor' : 'Nuevo Instructor'
        
        const formHTML = `
            <div class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
                <div class="bg-white rounded-lg w-full max-w-4xl max-h-screen overflow-y-auto">
                    <div class="sticky top-0 bg-white border-b border-gray-200 px-6 py-4 flex justify-between items-center">
                        <h2 class="text-2xl font-bold text-gray-800 flex items-center">
                            <svg class="w-8 h-8 text-green-600 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"></path>
                            </svg>
                            ${title}
                        </h2>
                        <button onclick="this.closest('.fixed').remove()" class="text-gray-500 hover:text-gray-700 p-2">
                            <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path>
                            </svg>
                        </button>
                    </div>
                    
                    <form id="instructorForm" class="p-6 space-y-6">
                        <!-- Información Personal -->
                        <div class="bg-green-50 p-4 rounded-lg">
                            <h3 class="text-lg font-semibold text-green-800 mb-4 flex items-center">
                                <svg class="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"></path>
                                </svg>
                                Información Personal
                            </h3>
                            <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
                                <div>
                                    <label class="block text-sm font-medium text-gray-700 mb-1">
                                        Nombre <span class="text-red-500">*</span>
                                    </label>
                                    <input type="text" name="nombre" value="${instructor?.nombre || ''}" 
                                           class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-green-500" 
                                           required placeholder="Nombre del instructor">
                                </div>
                                <div>
                                    <label class="block text-sm font-medium text-gray-700 mb-1">
                                        Apellido Paterno <span class="text-red-500">*</span>
                                    </label>
                                    <input type="text" name="apellido_paterno" value="${instructor?.apellido_paterno || ''}" 
                                           class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-green-500" 
                                           required placeholder="Apellido paterno">
                                </div>
                                <div>
                                    <label class="block text-sm font-medium text-gray-700 mb-1">Apellido Materno</label>
                                    <input type="text" name="apellido_materno" value="${instructor?.apellido_materno || ''}" 
                                           class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-green-500" 
                                           placeholder="Apellido materno">
                                </div>
                                <div>
                                    <label class="block text-sm font-medium text-gray-700 mb-1">Fecha de Nacimiento</label>
                                    <input type="date" name="fecha_nacimiento" value="${instructor?.fecha_nacimiento || ''}" 
                                           max="${new Date().toISOString().split('T')[0]}"
                                           class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-green-500">
                                </div>
                                <div>
                                    <label class="block text-sm font-medium text-gray-700 mb-1">Teléfono</label>
                                    <input type="tel" name="telefono" value="${instructor?.telefono || ''}" 
                                           placeholder="${formValidation.telefono.placeholder}"
                                           class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-green-500">
                                </div>
                                <div>
                                    <label class="block text-sm font-medium text-gray-700 mb-1">Email</label>
                                    <input type="email" name="email" value="${instructor?.email || ''}" 
                                           class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-green-500"
                                           placeholder="correo@ejemplo.com">
                                </div>
                            </div>
                        </div>

                        <!-- Información Profesional -->
                        <div class="bg-blue-50 p-4 rounded-lg">
                            <h3 class="text-lg font-semibold text-blue-800 mb-4 flex items-center">
                                <svg class="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z"></path>
                                </svg>
                                Información Profesional
                            </h3>
                            <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div>
                                    <label class="block text-sm font-medium text-gray-700 mb-1">Especialidad</label>
                                    <select name="especialidad" class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-green-500">
                                        <option value="">Seleccionar especialidad</option>
                                        ${catalogos.especialidades_instructor.map(esp => `
                                            <option value="${esp}" ${instructor?.especialidad === esp ? 'selected' : ''}>${esp}</option>
                                        `).join('')}
                                    </select>
                                </div>
                                <div>
                                    <label class="block text-sm font-medium text-gray-700 mb-1">Años de Experiencia</label>
                                    <input type="number" name="experiencia_anios" value="${instructor?.experiencia_anios || ''}" 
                                           min="0" max="50"
                                           class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-green-500"
                                           placeholder="Años de experiencia">
                                </div>
                                <div>
                                    <label class="block text-sm font-medium text-gray-700 mb-1">Salario Base ($)</label>
                                    <input type="number" name="salario_base" value="${instructor?.salario_base || ''}" 
                                           min="0" step="0.01"
                                           class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-green-500"
                                           placeholder="Salario mensual">
                                </div>
                                <div>
                                    <label class="block text-sm font-medium text-gray-700 mb-1">Estatus</label>
                                    <select name="estatus" class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-green-500">
                                        <option value="Activo" ${instructor?.estatus === 'Activo' ? 'selected' : ''}>Activo</option>
                                        <option value="Inactivo" ${instructor?.estatus === 'Inactivo' ? 'selected' : ''}>Inactivo</option>
                                        <option value="Vacaciones" ${instructor?.estatus === 'Vacaciones' ? 'selected' : ''}>Vacaciones</option>
                                    </select>
                                </div>
                                <div class="md:col-span-2">
                                    <label class="block text-sm font-medium text-gray-700 mb-1">Certificaciones</label>
                                    <textarea name="certificaciones" rows="3" 
                                              class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-green-500"
                                              placeholder="Certificaciones y credenciales del instructor">${instructor?.certificaciones || ''}</textarea>
                                </div>
                                <div class="md:col-span-2">
                                    <label class="block text-sm font-medium text-gray-700 mb-1">Dirección</label>
                                    <textarea name="direccion" rows="2" 
                                              class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-green-500"
                                              placeholder="Dirección completa del instructor">${instructor?.direccion || ''}</textarea>
                                </div>
                            </div>
                        </div>

                        <div class="flex justify-end space-x-3 pt-4 border-t border-gray-200">
                            <button type="button" onclick="this.closest('.fixed').remove()" 
                                    class="px-6 py-2 border border-gray-300 rounded-md text-gray-700 hover:bg-gray-50 flex items-center">
                                <svg class="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path>
                                </svg>
                                Cancelar
                            </button>
                            <button type="submit" 
                                    class="px-6 py-2 bg-green-600 text-white rounded-md hover:bg-green-700 flex items-center">
                                <svg class="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7H5a2 2 0 00-2 2v9a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2h-3m-1 4l-3 3m0 0l-3-3m3 3V4"></path>
                                </svg>
                                ${isEdit ? 'Actualizar' : 'Guardar'} Instructor
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        `

        // Crear modal
        const modalDiv = document.createElement('div')
        modalDiv.innerHTML = formHTML
        document.body.appendChild(modalDiv)
        this.currentModal = modalDiv

        // Manejar envío del formulario
        const form = document.getElementById('instructorForm')
        form.addEventListener('submit', async (e) => {
            e.preventDefault()
            await this.handleInstructorSubmit(form, isEdit, instructor?.id)
        })
    }

    async handleInstructorSubmit(form, isEdit, instructorId) {
        try {
            const formData = new FormData(form)
            const instructorData = {}
            
            for (let [key, value] of formData.entries()) {
                instructorData[key] = value || null
            }

            // Mostrar loading
            this.showLoading('Guardando instructor...')

            let result
            if (isEdit) {
                result = await this.db.updateInstructor(instructorId, instructorData)
            } else {
                result = await this.db.createInstructor(instructorData)
            }

            this.hideLoading()

            if (result.success) {
                // Cerrar modal
                this.currentModal.remove()
                this.currentModal = null
                
                // Mostrar mensaje de éxito
                this.showToast(
                    isEdit ? 'Instructor actualizado exitosamente' : 'Instructor creado exitosamente', 
                    'success'
                )
                
                // Recargar la sección actual
                if (window.sistemaApp && window.sistemaApp.currentSection === 'instructores') {
                    window.sistemaApp.showInstructores()
                }
            } else {
                throw new Error(result.error)
            }
        } catch (error) {
            this.hideLoading()
            console.error('Error al guardar instructor:', error)
            this.showToast('Error al guardar el instructor: ' + error.message, 'error')
        }
    }

    // ==========================================
    // UTILIDADES DE UI
    // ==========================================

    showLoading(message = 'Cargando...') {
        const loadingHTML = `
            <div id="loadingOverlay" class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-[60]">
                <div class="bg-white rounded-lg p-6 flex items-center space-x-3">
                    <div class="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
                    <span class="text-gray-700 font-medium">${message}</span>
                </div>
            </div>
        `
        const loadingDiv = document.createElement('div')
        loadingDiv.innerHTML = loadingHTML
        document.body.appendChild(loadingDiv)
    }

    hideLoading() {
        const loadingOverlay = document.getElementById('loadingOverlay')
        if (loadingOverlay) {
            loadingOverlay.remove()
        }
    }

    showToast(message, type = 'info') {
        const colors = {
            success: 'bg-green-500',
            error: 'bg-red-500',
            warning: 'bg-yellow-500',
            info: 'bg-blue-500'
        }

        const icons = {
            success: '✓',
            error: '✗',
            warning: '⚠',
            info: 'ℹ'
        }

        const toast = document.createElement('div')
        toast.className = `fixed top-4 right-4 ${colors[type]} text-white px-6 py-3 rounded-lg shadow-lg z-50 flex items-center space-x-2 transform translate-x-full transition-transform duration-300`
        toast.innerHTML = `
            <span class="text-lg">${icons[type]}</span>
            <span>${message}</span>
        `

        document.body.appendChild(toast)

        // Animar entrada
        setTimeout(() => {
            toast.classList.remove('translate-x-full')
        }, 100)

        // Auto-remove después de 5 segundos
        setTimeout(() => {
            toast.classList.add('translate-x-full')
            setTimeout(() => toast.remove(), 300)
        }, 5000)
    }

    confirmDelete(message, callback) {
        const confirmHTML = `
            <div class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
                <div class="bg-white rounded-lg p-6 max-w-md w-full mx-4">
                    <div class="flex items-center mb-4">
                        <div class="flex-shrink-0 w-10 h-10 rounded-full bg-red-100 flex items-center justify-center">
                            <svg class="w-6 h-6 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L4.082 16.5c-.77.833.192 2.5 1.732 2.5z"></path>
                            </svg>
                        </div>
                        <h3 class="ml-3 text-lg font-medium text-gray-900">Confirmar Eliminación</h3>
                    </div>
                    <p class="text-sm text-gray-500 mb-6">${message}</p>
                    <div class="flex justify-end space-x-3">
                        <button onclick="this.closest('.fixed').remove()" 
                                class="px-4 py-2 border border-gray-300 rounded-md text-gray-700 hover:bg-gray-50">
                            Cancelar
                        </button>
                        <button onclick="this.closest('.fixed').remove(); (${callback})()" 
                                class="px-4 py-2 bg-red-600 text-white rounded-md hover:bg-red-700">
                            Eliminar
                        </button>
                    </div>
                </div>
            </div>
        `

        const confirmDiv = document.createElement('div')
        confirmDiv.innerHTML = confirmHTML
        document.body.appendChild(confirmDiv)
    }

    // ==========================================
    // FORMULARIOS PARA CURSOS
    // ==========================================

    async showCursoForm(curso = null) {
        const isEdit = curso !== null
        const title = isEdit ? 'Editar Curso' : 'Nuevo Curso'
        
        const formHTML = `
            <div class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
                <div class="bg-white rounded-lg w-full max-w-5xl max-h-screen overflow-y-auto">
                    <div class="sticky top-0 bg-white border-b border-gray-200 px-6 py-4 flex justify-between items-center">
                        <h2 class="text-2xl font-bold text-gray-800 flex items-center">
                            <svg class="w-8 h-8 text-green-600 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.746 0 3.332.477 4.5 1.253v13C19.832 18.477 18.246 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"></path>
                            </svg>
                            ${title}
                        </h2>
                        <button onclick="this.closest('.fixed').remove()" class="text-gray-500 hover:text-gray-700 p-2">
                            <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path>
                            </svg>
                        </button>
                    </div>
                    
                    <form id="cursoForm" class="p-6 space-y-6">
                        <!-- Información Básica del Curso -->
                        <div class="bg-green-50 p-4 rounded-lg">
                            <h3 class="text-lg font-semibold text-green-800 mb-4 flex items-center">
                                <svg class="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.746 0 3.332.477 4.5 1.253v13C19.832 18.477 18.246 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"></path>
                                </svg>
                                Información del Curso
                            </h3>
                            <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div>
                                    <label class="block text-sm font-medium text-gray-700 mb-2">Nombre del Curso *</label>
                                    <input type="text" id="curso-nombre" name="nombre" required
                                           value="${curso?.nombre || ''}"
                                           class="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-green-500 focus:border-green-500"
                                           placeholder="Ej: Natación Principiantes">
                                </div>
                                
                                <div>
                                    <label class="block text-sm font-medium text-gray-700 mb-2">Nivel *</label>
                                    <select id="curso-nivel" name="nivel" required
                                            class="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-green-500 focus:border-green-500">
                                        <option value="">Seleccionar nivel</option>
                                        <option value="Principiante" ${curso?.nivel === 'Principiante' ? 'selected' : ''}>Principiante</option>
                                        <option value="Intermedio" ${curso?.nivel === 'Intermedio' ? 'selected' : ''}>Intermedio</option>
                                        <option value="Avanzado" ${curso?.nivel === 'Avanzado' ? 'selected' : ''}>Avanzado</option>
                                        <option value="Competitivo" ${curso?.nivel === 'Competitivo' ? 'selected' : ''}>Competitivo</option>
                                    </select>
                                </div>
                                
                                <div class="md:col-span-2">
                                    <label class="block text-sm font-medium text-gray-700 mb-2">Descripción</label>
                                    <textarea id="curso-descripcion" name="descripcion" rows="3"
                                              class="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-green-500 focus:border-green-500"
                                              placeholder="Descripción detallada del curso...">${curso?.descripcion || ''}</textarea>
                                </div>
                            </div>
                        </div>

                        <!-- Configuración del Curso -->
                        <div class="bg-blue-50 p-4 rounded-lg">
                            <h3 class="text-lg font-semibold text-blue-800 mb-4 flex items-center">
                                <svg class="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                                </svg>
                                Configuración
                            </h3>
                            <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
                                <div>
                                    <label class="block text-sm font-medium text-gray-700 mb-2">Duración (sesiones) *</label>
                                    <input type="number" id="curso-duracion" name="numero_sesiones" required min="1" max="50"
                                           value="${curso?.numero_sesiones || ''}"
                                           class="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                                           placeholder="12">
                                </div>
                                
                                <div>
                                    <label class="block text-sm font-medium text-gray-700 mb-2">Capacidad Máxima *</label>
                                    <input type="number" id="curso-capacidad" name="capacidad_maxima" required min="1" max="50"
                                           value="${curso?.capacidad_maxima || ''}"
                                           class="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                                           placeholder="15">
                                </div>
                                
                                <div>
                                    <label class="block text-sm font-medium text-gray-700 mb-2">Precio *</label>
                                    <input type="number" id="curso-precio" name="precio" required min="0" step="0.01"
                                           value="${curso?.precio || ''}"
                                           class="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                                           placeholder="299.00">
                                </div>
                                
                                <div>
                                    <label class="block text-sm font-medium text-gray-700 mb-2">Edad Mínima *</label>
                                    <input type="number" id="curso-edad-min" name="edad_minima" required min="3" max="100"
                                           value="${curso?.edad_minima || ''}"
                                           class="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                                           placeholder="6">
                                </div>
                                
                                <div>
                                    <label class="block text-sm font-medium text-gray-700 mb-2">Edad Máxima *</label>
                                    <input type="number" id="curso-edad-max" name="edad_maxima" required min="3" max="100"
                                           value="${curso?.edad_maxima || ''}"
                                           class="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                                           placeholder="12">
                                </div>
                                
                                <div>
                                    <label class="block text-sm font-medium text-gray-700 mb-2">Estado *</label>
                                    <select id="curso-estado" name="estado" required
                                            class="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500">
                                        <option value="Activo" ${curso?.estado === 'Activo' ? 'selected' : ''}>Activo</option>
                                        <option value="Inactivo" ${curso?.estado === 'Inactivo' ? 'selected' : ''}>Inactivo</option>
                                        <option value="Completo" ${curso?.estado === 'Completo' ? 'selected' : ''}>Completo</option>
                                    </select>
                                </div>
                            </div>
                        </div>

                        <!-- Fechas del Curso -->
                        <div class="bg-purple-50 p-4 rounded-lg">
                            <h3 class="text-lg font-semibold text-purple-800 mb-4 flex items-center">
                                <svg class="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"></path>
                                </svg>
                                Fechas del Curso
                            </h3>
                            <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div>
                                    <label class="block text-sm font-medium text-gray-700 mb-2">Fecha de Inicio *</label>
                                    <input type="date" id="curso-fecha-inicio" name="fecha_inicio" required
                                           value="${curso?.fecha_inicio ? new Date(curso.fecha_inicio).toISOString().split('T')[0] : ''}"
                                           class="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-purple-500 focus:border-purple-500">
                                </div>
                                
                                <div>
                                    <label class="block text-sm font-medium text-gray-700 mb-2">Fecha de Finalización *</label>
                                    <input type="date" id="curso-fecha-fin" name="fecha_fin" required
                                           value="${curso?.fecha_fin ? new Date(curso.fecha_fin).toISOString().split('T')[0] : ''}"
                                           class="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-purple-500 focus:border-purple-500">
                                </div>
                            </div>
                        </div>

                        <!-- Instructor Asignado -->
                        <div class="bg-yellow-50 p-4 rounded-lg">
                            <h3 class="text-lg font-semibold text-yellow-800 mb-4 flex items-center">
                                <svg class="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"></path>
                                </svg>
                                Instructor
                            </h3>
                            <div>
                                <label class="block text-sm font-medium text-gray-700 mb-2">Instructor Asignado</label>
                                <select id="curso-instructor" name="instructor_id"
                                        class="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-yellow-500 focus:border-yellow-500">
                                    <option value="">Sin asignar</option>
                                    <!-- Los instructores se cargarán dinámicamente -->
                                </select>
                                <p class="text-sm text-gray-600 mt-1">Puedes asignar un instructor más tarde</p>
                            </div>
                        </div>

                        <!-- Botones de Acción -->
                        <div class="flex justify-end space-x-4 pt-6 border-t border-gray-200">
                            <button type="button" onclick="this.closest('.fixed').remove()" 
                                    class="px-6 py-2 border border-gray-300 rounded-md text-gray-700 bg-white hover:bg-gray-50 focus:ring-2 focus:ring-offset-2 focus:ring-gray-500 transition-colors">
                                Cancelar
                            </button>
                            <button type="submit" 
                                    class="px-6 py-2 bg-green-600 text-white rounded-md hover:bg-green-700 focus:ring-2 focus:ring-offset-2 focus:ring-green-500 transition-colors flex items-center">
                                <svg class="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path>
                                </svg>
                                ${isEdit ? 'Actualizar' : 'Crear'} Curso
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        `

        // Mostrar modal
        const modalDiv = document.createElement('div')
        modalDiv.innerHTML = formHTML
        document.body.appendChild(modalDiv)

        // Cargar instructores para el select
        await this.loadInstructoresSelect()

        // Agregar eventos al formulario
        const form = document.getElementById('cursoForm')
        form.addEventListener('submit', async (e) => {
            e.preventDefault()
            await this.handleCursoSubmit(curso?.id)
        })

        // Validación de fechas
        this.setupDateValidation()
    }

    async loadInstructoresSelect() {
        try {
            const result = await this.db.getInstructores()
            if (result.success && result.data) {
                const select = document.getElementById('curso-instructor')
                if (select) {
                    // Limpiar opciones existentes excepto la primera
                    select.innerHTML = '<option value="">Sin asignar</option>'
                    
                    result.data.forEach(instructor => {
                        if (instructor.activo) {
                            const option = document.createElement('option')
                            option.value = instructor.id
                            option.textContent = `${instructor.nombre} ${instructor.apellido}`
                            select.appendChild(option)
                        }
                    })
                }
            }
        } catch (error) {
            console.error('Error cargando instructores:', error)
        }
    }

    setupDateValidation() {
        const fechaInicio = document.getElementById('curso-fecha-inicio')
        const fechaFin = document.getElementById('curso-fecha-fin')

        if (fechaInicio && fechaFin) {
            fechaInicio.addEventListener('change', () => {
                fechaFin.min = fechaInicio.value
                if (fechaFin.value && fechaFin.value < fechaInicio.value) {
                    fechaFin.value = fechaInicio.value
                }
            })

            fechaFin.addEventListener('change', () => {
                if (fechaInicio.value && fechaFin.value < fechaInicio.value) {
                    alert('La fecha de finalización debe ser posterior a la fecha de inicio')
                    fechaFin.value = fechaInicio.value
                }
            })
        }
    }

    async handleCursoSubmit(cursoId = null) {
        try {
            const formData = new FormData(document.getElementById('cursoForm'))
            const cursoData = {}
            
            // Convertir FormData a objeto
            for (let [key, value] of formData.entries()) {
                if (value.trim() !== '') {
                    // Convertir números
                    if (['numero_sesiones', 'capacidad_maxima', 'edad_minima', 'edad_maxima'].includes(key)) {
                        cursoData[key] = parseInt(value)
                    } else if (key === 'precio') {
                        cursoData[key] = parseFloat(value)
                    } else {
                        cursoData[key] = value
                    }
                }
            }

            // Validaciones básicas
            if (!cursoData.nombre || !cursoData.nivel || !cursoData.fecha_inicio || !cursoData.fecha_fin) {
                throw new Error('Por favor completa todos los campos obligatorios')
            }

            if (cursoData.edad_minima >= cursoData.edad_maxima) {
                throw new Error('La edad máxima debe ser mayor que la edad mínima')
            }

            if (new Date(cursoData.fecha_inicio) >= new Date(cursoData.fecha_fin)) {
                throw new Error('La fecha de finalización debe ser posterior a la fecha de inicio')
            }

            // Mostrar indicador de carga
            const submitBtn = document.querySelector('#cursoForm button[type="submit"]')
            const originalText = submitBtn.innerHTML
            submitBtn.innerHTML = '<svg class="animate-spin w-4 h-4 mr-2" fill="none" viewBox="0 0 24 24"><circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle><path class="opacity-75" fill="currentColor" d="m4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path></svg>Procesando...'
            submitBtn.disabled = true

            let result
            if (cursoId) {
                // Actualizar curso existente
                result = await this.db.updateCurso(cursoId, cursoData)
            } else {
                // Crear nuevo curso
                result = await this.db.createCurso(cursoData)
            }

            if (result.success) {
                // Cerrar modal
                document.querySelector('.fixed').remove()
                
                // Mostrar notificación de éxito
                if (window.sistemaApp) {
                    window.sistemaApp.showNotification(
                        cursoId ? 'Curso actualizado exitosamente' : 'Curso creado exitosamente',
                        'success'
                    )
                    
                    // Recargar la vista de cursos si está activa
                    if (window.sistemaApp.currentSection === 'cursos') {
                        await window.sistemaApp.showCursos()
                    }
                }
            } else {
                throw new Error(result.error || 'Error al procesar el curso')
            }

        } catch (error) {
            console.error('Error en formulario de curso:', error)
            
            // Restaurar botón
            const submitBtn = document.querySelector('#cursoForm button[type="submit"]')
            if (submitBtn) {
                submitBtn.innerHTML = cursoId ? 'Actualizar Curso' : 'Crear Curso'
                submitBtn.disabled = false
            }
            
            // Mostrar error
            alert('Error: ' + error.message)
        }
    }

    // ==========================================
    // MÉTODOS DE MANEJO PARA INSTRUCTORES
    // ==========================================

    async handleInstructorSubmit(instructorId = null) {
        try {
            const formData = new FormData(document.getElementById('instructorForm'))
            const instructorData = {}
            
            // Convertir FormData a objeto
            for (let [key, value] of formData.entries()) {
                if (value.trim() !== '') {
                    if (key === 'experiencia_anos') {
                        instructorData[key] = parseInt(value)
                    } else if (key === 'especialidades') {
                        // Manejar especialidades como array
                        if (!instructorData.especialidades) {
                            instructorData.especialidades = []
                        }
                        instructorData.especialidades.push(value)
                    } else {
                        instructorData[key] = value
                    }
                }
            }

            // Obtener especialidades del campo de texto si existe
            const especialidadesText = document.getElementById('instructor-especialidades-text')
            if (especialidadesText && especialidadesText.value.trim()) {
                instructorData.especialidades = especialidadesText.value.split(',').map(esp => esp.trim()).filter(esp => esp)
            }

            // Validaciones básicas
            if (!instructorData.nombre || !instructorData.apellido || !instructorData.email) {
                throw new Error('Por favor completa todos los campos obligatorios')
            }

            // Validar email
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
            if (!emailRegex.test(instructorData.email)) {
                throw new Error('Por favor ingresa un email válido')
            }

            // Mostrar indicador de carga
            const submitBtn = document.querySelector('#instructorForm button[type="submit"]')
            const originalText = submitBtn.innerHTML
            submitBtn.innerHTML = '<svg class="animate-spin w-4 h-4 mr-2" fill="none" viewBox="0 0 24 24"><circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle><path class="opacity-75" fill="currentColor" d="m4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path></svg>Procesando...'
            submitBtn.disabled = true

            let result
            if (instructorId) {
                // Actualizar instructor existente
                result = await this.db.updateInstructor(instructorId, instructorData)
            } else {
                // Crear nuevo instructor
                result = await this.db.createInstructor(instructorData)
            }

            if (result.success) {
                // Cerrar modal
                document.querySelector('.fixed').remove()
                
                // Mostrar notificación de éxito
                if (window.sistemaApp) {
                    window.sistemaApp.showNotification(
                        instructorId ? 'Instructor actualizado exitosamente' : 'Instructor creado exitosamente',
                        'success'
                    )
                    
                    // Recargar la vista de instructores si está activa
                    if (window.sistemaApp.currentSection === 'instructores') {
                        await window.sistemaApp.showInstructores()
                    }
                }
            } else {
                throw new Error(result.error || 'Error al procesar el instructor')
            }

        } catch (error) {
            console.error('Error en formulario de instructor:', error)
            
            // Restaurar botón
            const submitBtn = document.querySelector('#instructorForm button[type="submit"]')
            if (submitBtn) {
                submitBtn.innerHTML = instructorId ? 'Actualizar Instructor' : 'Crear Instructor'
                submitBtn.disabled = false
            }
            
            // Mostrar error
            alert('Error: ' + error.message)
        }
    }

    // ==========================================
    // FORMULARIOS PARA INSCRIPCIONES
    // ==========================================

    async showInscripcionForm(inscripcion = null) {
        const isEdit = inscripcion !== null
        const title = isEdit ? 'Editar Inscripción' : 'Nueva Inscripción'
        
        const formHTML = `
            <div class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
                <div class="bg-white rounded-lg w-full max-w-4xl max-h-screen overflow-y-auto">
                    <div class="sticky top-0 bg-white border-b border-gray-200 px-6 py-4 flex justify-between items-center">
                        <h2 class="text-2xl font-bold text-gray-800 flex items-center">
                            <svg class="w-8 h-8 text-purple-600 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"></path>
                            </svg>
                            ${title}
                        </h2>
                        <button onclick="this.closest('.fixed').remove()" class="text-gray-500 hover:text-gray-700 p-2">
                            <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path>
                            </svg>
                        </button>
                    </div>
                    
                    <form id="inscripcionForm" class="p-6 space-y-6">
                        <!-- Selección de Estudiante y Curso -->
                        <div class="bg-purple-50 p-4 rounded-lg">
                            <h3 class="text-lg font-semibold text-purple-800 mb-4 flex items-center">
                                <svg class="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197m13.5 0A2.5 2.5 0 0021 14.5h1.5a2.5 2.5 0 00-2.4-2.45z"></path>
                                </svg>
                                Estudiante y Curso
                            </h3>
                            <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div>
                                    <label class="block text-sm font-medium text-gray-700 mb-2">Estudiante *</label>
                                    <select id="inscripcion-estudiante" name="estudiante_id" required
                                            class="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-purple-500 focus:border-purple-500">
                                        <option value="">Seleccionar estudiante</option>
                                        <!-- Se llenarán dinámicamente -->
                                    </select>
                                </div>
                                
                                <div>
                                    <label class="block text-sm font-medium text-gray-700 mb-2">Curso *</label>
                                    <select id="inscripcion-curso" name="curso_id" required
                                            class="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-purple-500 focus:border-purple-500">
                                        <option value="">Seleccionar curso</option>
                                        <!-- Se llenarán dinámicamente -->
                                    </select>
                                </div>
                            </div>
                        </div>

                        <!-- Detalles de la Inscripción -->
                        <div class="bg-blue-50 p-4 rounded-lg">
                            <h3 class="text-lg font-semibold text-blue-800 mb-4 flex items-center">
                                <svg class="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5H7a2 2 0 00-2 2v10a2 2 0 002 2h8a2 2 0 002-2V9a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"></path>
                                </svg>
                                Detalles de Inscripción
                            </h3>
                            <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
                                <div>
                                    <label class="block text-sm font-medium text-gray-700 mb-2">Fecha de Inscripción *</label>
                                    <input type="date" id="inscripcion-fecha" name="fecha_inscripcion" required
                                           value="${inscripcion?.fecha_inscripcion ? new Date(inscripcion.fecha_inscripcion).toISOString().split('T')[0] : new Date().toISOString().split('T')[0]}"
                                           class="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500">
                                </div>
                                
                                <div>
                                    <label class="block text-sm font-medium text-gray-700 mb-2">Estado *</label>
                                    <select id="inscripcion-estado" name="estado" required
                                            class="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500">
                                        <option value="Activa" ${inscripcion?.estado === 'Activa' ? 'selected' : ''}>Activa</option>
                                        <option value="Completada" ${inscripcion?.estado === 'Completada' ? 'selected' : ''}>Completada</option>
                                        <option value="Cancelada" ${inscripcion?.estado === 'Cancelada' ? 'selected' : ''}>Cancelada</option>
                                    </select>
                                </div>
                                
                                <div>
                                    <label class="block text-sm font-medium text-gray-700 mb-2">Descuento</label>
                                    <input type="number" id="inscripcion-descuento" name="descuento" min="0" step="0.01"
                                           value="${inscripcion?.descuento || ''}"
                                           class="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                                           placeholder="0.00">
                                </div>
                            </div>
                        </div>

                        <!-- Monto Total -->
                        <div class="bg-green-50 p-4 rounded-lg">
                            <h3 class="text-lg font-semibold text-green-800 mb-4 flex items-center">
                                <svg class="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1"></path>
                                </svg>
                                Información de Pago
                            </h3>
                            <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div>
                                    <label class="block text-sm font-medium text-gray-700 mb-2">Precio del Curso</label>
                                    <input type="text" id="precio-curso-display" readonly
                                           class="w-full px-3 py-2 bg-gray-100 border border-gray-300 rounded-md text-gray-600"
                                           placeholder="Selecciona un curso">
                                </div>
                                
                                <div>
                                    <label class="block text-sm font-medium text-gray-700 mb-2">Monto Total *</label>
                                    <input type="number" id="inscripcion-monto" name="monto_total" required min="0" step="0.01"
                                           value="${inscripcion?.monto_total || ''}"
                                           class="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-green-500 focus:border-green-500"
                                           placeholder="0.00">
                                </div>
                            </div>
                        </div>

                        <!-- Notas -->
                        <div class="bg-gray-50 p-4 rounded-lg">
                            <h3 class="text-lg font-semibold text-gray-800 mb-4">Notas Adicionales</h3>
                            <textarea id="inscripcion-notas" name="notas" rows="3"
                                      class="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-gray-500 focus:border-gray-500"
                                      placeholder="Notas opcionales sobre la inscripción...">${inscripcion?.notas || ''}</textarea>
                        </div>

                        <!-- Botones de Acción -->
                        <div class="flex justify-end space-x-4 pt-6 border-t border-gray-200">
                            <button type="button" onclick="this.closest('.fixed').remove()" 
                                    class="px-6 py-2 border border-gray-300 rounded-md text-gray-700 bg-white hover:bg-gray-50 focus:ring-2 focus:ring-offset-2 focus:ring-gray-500 transition-colors">
                                Cancelar
                            </button>
                            <button type="submit" 
                                    class="px-6 py-2 bg-purple-600 text-white rounded-md hover:bg-purple-700 focus:ring-2 focus:ring-offset-2 focus:ring-purple-500 transition-colors flex items-center">
                                <svg class="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path>
                                </svg>
                                ${isEdit ? 'Actualizar' : 'Crear'} Inscripción
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        `

        // Mostrar modal
        const modalDiv = document.createElement('div')
        modalDiv.innerHTML = formHTML
        document.body.appendChild(modalDiv)

        // Cargar estudiantes y cursos
        await this.loadEstudiantesSelect('inscripcion-estudiante')
        await this.loadCursosSelect('inscripcion-curso')

        // Configurar eventos
        this.setupInscripcionFormEvents(inscripcion)

        // Agregar evento de submit
        const form = document.getElementById('inscripcionForm')
        form.addEventListener('submit', async (e) => {
            e.preventDefault()
            await this.handleInscripcionSubmit(inscripcion?.id)
        })
    }

    // ==========================================
    // FORMULARIOS PARA PAGOS
    // ==========================================

    async showPagoForm(pago = null, inscripcionId = null) {
        const isEdit = pago !== null
        const title = isEdit ? 'Editar Pago' : 'Registrar Pago'
        
        const formHTML = `
            <div class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
                <div class="bg-white rounded-lg w-full max-w-3xl max-h-screen overflow-y-auto">
                    <div class="sticky top-0 bg-white border-b border-gray-200 px-6 py-4 flex justify-between items-center">
                        <h2 class="text-2xl font-bold text-gray-800 flex items-center">
                            <svg class="w-8 h-8 text-yellow-600 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1"></path>
                            </svg>
                            ${title}
                        </h2>
                        <button onclick="this.closest('.fixed').remove()" class="text-gray-500 hover:text-gray-700 p-2">
                            <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path>
                            </svg>
                        </button>
                    </div>
                    
                    <form id="pagoForm" class="p-6 space-y-6">
                        <!-- Selección de Inscripción -->
                        <div class="bg-yellow-50 p-4 rounded-lg">
                            <h3 class="text-lg font-semibold text-yellow-800 mb-4 flex items-center">
                                <svg class="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"></path>
                                </svg>
                                Inscripción
                            </h3>
                            <div>
                                <label class="block text-sm font-medium text-gray-700 mb-2">Seleccionar Inscripción *</label>
                                <select id="pago-inscripcion" name="inscripcion_id" required
                                        class="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-yellow-500 focus:border-yellow-500">
                                    <option value="">Seleccionar inscripción</option>
                                    <!-- Se llenarán dinámicamente -->
                                </select>
                            </div>
                        </div>

                        <!-- Detalles del Pago -->
                        <div class="bg-green-50 p-4 rounded-lg">
                            <h3 class="text-lg font-semibold text-green-800 mb-4 flex items-center">
                                <svg class="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 8h6m-5 0a3 3 0 110 6H9l3 3-3-3h1.5a2.5 2.5 0 110-5H9z"></path>
                                </svg>
                                Detalles del Pago
                            </h3>
                            <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div>
                                    <label class="block text-sm font-medium text-gray-700 mb-2">Monto *</label>
                                    <input type="number" id="pago-monto" name="monto" required min="0" step="0.01"
                                           value="${pago?.monto || ''}"
                                           class="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-green-500 focus:border-green-500"
                                           placeholder="0.00">
                                </div>
                                
                                <div>
                                    <label class="block text-sm font-medium text-gray-700 mb-2">Fecha de Pago *</label>
                                    <input type="date" id="pago-fecha" name="fecha_pago" required
                                           value="${pago?.fecha_pago ? new Date(pago.fecha_pago).toISOString().split('T')[0] : new Date().toISOString().split('T')[0]}"
                                           class="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-green-500 focus:border-green-500">
                                </div>
                                
                                <div>
                                    <label class="block text-sm font-medium text-gray-700 mb-2">Método de Pago *</label>
                                    <select id="pago-metodo" name="metodo_pago" required
                                            class="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-green-500 focus:border-green-500">
                                        <option value="Efectivo" ${pago?.metodo_pago === 'Efectivo' ? 'selected' : ''}>Efectivo</option>
                                        <option value="Tarjeta" ${pago?.metodo_pago === 'Tarjeta' ? 'selected' : ''}>Tarjeta</option>
                                        <option value="Transferencia" ${pago?.metodo_pago === 'Transferencia' ? 'selected' : ''}>Transferencia</option>
                                        <option value="Cheque" ${pago?.metodo_pago === 'Cheque' ? 'selected' : ''}>Cheque</option>
                                    </select>
                                </div>
                                
                                <div>
                                    <label class="block text-sm font-medium text-gray-700 mb-2">Estado *</label>
                                    <select id="pago-estado" name="estado" required
                                            class="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-green-500 focus:border-green-500">
                                        <option value="Completado" ${pago?.estado === 'Completado' ? 'selected' : ''}>Completado</option>
                                        <option value="Pendiente" ${pago?.estado === 'Pendiente' ? 'selected' : ''}>Pendiente</option>
                                        <option value="Cancelado" ${pago?.estado === 'Cancelado' ? 'selected' : ''}>Cancelado</option>
                                    </select>
                                </div>
                                
                                <div class="md:col-span-2">
                                    <label class="block text-sm font-medium text-gray-700 mb-2">Referencia</label>
                                    <input type="text" id="pago-referencia" name="referencia"
                                           value="${pago?.referencia || ''}"
                                           class="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-green-500 focus:border-green-500"
                                           placeholder="Número de referencia, autorización, etc.">
                                </div>
                            </div>
                        </div>

                        <!-- Notas -->
                        <div class="bg-gray-50 p-4 rounded-lg">
                            <h3 class="text-lg font-semibold text-gray-800 mb-4">Notas del Pago</h3>
                            <textarea id="pago-notas" name="notas" rows="3"
                                      class="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-gray-500 focus:border-gray-500"
                                      placeholder="Notas adicionales sobre el pago...">${pago?.notas || ''}</textarea>
                        </div>

                        <!-- Botones de Acción -->
                        <div class="flex justify-end space-x-4 pt-6 border-t border-gray-200">
                            <button type="button" onclick="this.closest('.fixed').remove()" 
                                    class="px-6 py-2 border border-gray-300 rounded-md text-gray-700 bg-white hover:bg-gray-50 focus:ring-2 focus:ring-offset-2 focus:ring-gray-500 transition-colors">
                                Cancelar
                            </button>
                            <button type="submit" 
                                    class="px-6 py-2 bg-yellow-600 text-white rounded-md hover:bg-yellow-700 focus:ring-2 focus:ring-offset-2 focus:ring-yellow-500 transition-colors flex items-center">
                                <svg class="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path>
                                </svg>
                                ${isEdit ? 'Actualizar' : 'Registrar'} Pago
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        `

        // Mostrar modal
        const modalDiv = document.createElement('div')
        modalDiv.innerHTML = formHTML
        document.body.appendChild(modalDiv)

        // Cargar inscripciones
        await this.loadInscripcionesSelect(inscripcionId)

        // Agregar evento de submit
        const form = document.getElementById('pagoForm')
        form.addEventListener('submit', async (e) => {
            e.preventDefault()
            await this.handlePagoSubmit(pago?.id)
        })
    }

    // ==========================================
    // MÉTODOS DE SOPORTE PARA FORMULARIOS
    // ==========================================

    async loadEstudiantesSelect(selectId) {
        try {
            const result = await this.db.getEstudiantes()
            if (result.success && result.data) {
                const select = document.getElementById(selectId)
                if (select) {
                    result.data.forEach(estudiante => {
                        if (estudiante.activo) {
                            const option = document.createElement('option')
                            option.value = estudiante.id
                            option.textContent = `${estudiante.nombre} ${estudiante.apellido}`
                            select.appendChild(option)
                        }
                    })
                }
            }
        } catch (error) {
            console.error('Error cargando estudiantes:', error)
        }
    }

    async loadCursosSelect(selectId) {
        try {
            const result = await this.db.getCursos()
            if (result.success && result.data) {
                const select = document.getElementById(selectId)
                if (select) {
                    result.data.forEach(curso => {
                        if (curso.estado === 'Activo') {
                            const option = document.createElement('option')
                            option.value = curso.id
                            option.textContent = `${curso.nombre} - ${curso.nivel} ($${curso.precio})`
                            option.dataset.precio = curso.precio
                            select.appendChild(option)
                        }
                    })
                }
            }
        } catch (error) {
            console.error('Error cargando cursos:', error)
        }
    }

    async loadInscripcionesSelect(preselectedId = null) {
        try {
            const result = await this.db.getInscripciones()
            if (result.success && result.data) {
                const select = document.getElementById('pago-inscripcion')
                if (select) {
                    result.data.forEach(inscripcion => {
                        if (inscripcion.estado === 'Activa') {
                            const option = document.createElement('option')
                            option.value = inscripcion.id
                            option.textContent = `${inscripcion.estudiantes?.nombre || 'N/A'} ${inscripcion.estudiantes?.apellido || ''} - ${inscripcion.cursos?.nombre || 'N/A'}`
                            if (preselectedId === inscripcion.id) {
                                option.selected = true
                            }
                            select.appendChild(option)
                        }
                    })
                }
            }
        } catch (error) {
            console.error('Error cargando inscripciones:', error)
        }
    }

    setupInscripcionFormEvents(inscripcion) {
        const cursoSelect = document.getElementById('inscripcion-curso')
        const precioDisplay = document.getElementById('precio-curso-display')
        const montoInput = document.getElementById('inscripcion-monto')
        const descuentoInput = document.getElementById('inscripcion-descuento')

        if (cursoSelect && precioDisplay && montoInput) {
            // Actualizar precio cuando se selecciona un curso
            cursoSelect.addEventListener('change', () => {
                const selectedOption = cursoSelect.options[cursoSelect.selectedIndex]
                if (selectedOption && selectedOption.dataset.precio) {
                    const precio = parseFloat(selectedOption.dataset.precio)
                    precioDisplay.value = `$${precio.toFixed(2)}`
                    this.calculateTotalAmount()
                } else {
                    precioDisplay.value = ''
                    montoInput.value = ''
                }
            })

            // Recalcular cuando cambia el descuento
            descuentoInput.addEventListener('input', () => {
                this.calculateTotalAmount()
            })
        }

        // Si es edición, preseleccionar valores
        if (inscripcion) {
            if (inscripcion.estudiante_id) {
                const estudianteSelect = document.getElementById('inscripcion-estudiante')
                if (estudianteSelect) {
                    estudianteSelect.value = inscripcion.estudiante_id
                }
            }
            if (inscripcion.curso_id) {
                setTimeout(() => {
                    cursoSelect.value = inscripcion.curso_id
                    cursoSelect.dispatchEvent(new Event('change'))
                }, 100)
            }
        }
    }

    calculateTotalAmount() {
        const cursoSelect = document.getElementById('inscripcion-curso')
        const montoInput = document.getElementById('inscripcion-monto')
        const descuentoInput = document.getElementById('inscripcion-descuento')

        if (cursoSelect && montoInput) {
            const selectedOption = cursoSelect.options[cursoSelect.selectedIndex]
            if (selectedOption && selectedOption.dataset.precio) {
                const precio = parseFloat(selectedOption.dataset.precio) || 0
                const descuento = parseFloat(descuentoInput.value) || 0
                const total = Math.max(0, precio - descuento)
                montoInput.value = total.toFixed(2)
            }
        }
    }

    // ==========================================
    // MANEJADORES DE SUBMIT
    // ==========================================

    async handleInscripcionSubmit(inscripcionId = null) {
        try {
            const formData = new FormData(document.getElementById('inscripcionForm'))
            const inscripcionData = {}
            
            for (let [key, value] of formData.entries()) {
                if (value.trim() !== '') {
                    if (['descuento', 'monto_total'].includes(key)) {
                        inscripcionData[key] = parseFloat(value) || 0
                    } else {
                        inscripcionData[key] = value
                    }
                }
            }

            // Validaciones
            if (!inscripcionData.estudiante_id || !inscripcionData.curso_id) {
                throw new Error('Estudiante y curso son requeridos')
            }

            if (!inscripcionData.monto_total || inscripcionData.monto_total <= 0) {
                throw new Error('El monto total debe ser mayor a 0')
            }

            const submitBtn = document.querySelector('#inscripcionForm button[type="submit"]')
            submitBtn.disabled = true
            submitBtn.innerHTML = '<svg class="animate-spin w-4 h-4 mr-2" fill="none" viewBox="0 0 24 24"><circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle><path class="opacity-75" fill="currentColor" d="m4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path></svg>Procesando...'

            let result
            if (inscripcionId) {
                result = await this.db.updateInscripcion(inscripcionId, inscripcionData)
            } else {
                result = await this.db.createInscripcion(inscripcionData)
            }

            if (result.success) {
                document.querySelector('.fixed').remove()
                
                if (window.sistemaApp) {
                    window.sistemaApp.showNotification(
                        inscripcionId ? 'Inscripción actualizada exitosamente' : 'Inscripción creada exitosamente',
                        'success'
                    )
                    
                    if (window.sistemaApp.currentSection === 'inscripciones') {
                        await window.sistemaApp.showInscripciones()
                    }
                }
            } else {
                throw new Error(result.error)
            }

        } catch (error) {
            console.error('Error en formulario de inscripción:', error)
            
            const submitBtn = document.querySelector('#inscripcionForm button[type="submit"]')
            if (submitBtn) {
                submitBtn.disabled = false
                submitBtn.innerHTML = inscripcionId ? 'Actualizar Inscripción' : 'Crear Inscripción'
            }
            
            alert('Error: ' + error.message)
        }
    }

    async handlePagoSubmit(pagoId = null) {
        try {
            const formData = new FormData(document.getElementById('pagoForm'))
            const pagoData = {}
            
            for (let [key, value] of formData.entries()) {
                if (value.trim() !== '') {
                    if (key === 'monto') {
                        pagoData[key] = parseFloat(value) || 0
                    } else {
                        pagoData[key] = value
                    }
                }
            }

            // Validaciones
            if (!pagoData.inscripcion_id) {
                throw new Error('La inscripción es requerida')
            }

            if (!pagoData.monto || pagoData.monto <= 0) {
                throw new Error('El monto debe ser mayor a 0')
            }

            const submitBtn = document.querySelector('#pagoForm button[type="submit"]')
            submitBtn.disabled = true
            submitBtn.innerHTML = '<svg class="animate-spin w-4 h-4 mr-2" fill="none" viewBox="0 0 24 24"><circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle><path class="opacity-75" fill="currentColor" d="m4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path></svg>Procesando...'

            let result
            if (pagoId) {
                result = await this.db.updatePago(pagoId, pagoData)
            } else {
                result = await this.db.createPago(pagoData)
            }

            if (result.success) {
                document.querySelector('.fixed').remove()
                
                if (window.sistemaApp) {
                    window.sistemaApp.showNotification(
                        pagoId ? 'Pago actualizado exitosamente' : 'Pago registrado exitosamente',
                        'success'
                    )
                    
                    if (window.sistemaApp.currentSection === 'pagos') {
                        await window.sistemaApp.showPagos()
                    }
                }
            } else {
                throw new Error(result.error)
            }

        } catch (error) {
            console.error('Error en formulario de pago:', error)
            
            const submitBtn = document.querySelector('#pagoForm button[type="submit"]')
            if (submitBtn) {
                submitBtn.disabled = false
                submitBtn.innerHTML = pagoId ? 'Actualizar Pago' : 'Registrar Pago'
            }
            
            alert('Error: ' + error.message)
        }
    }

    // ==========================================
    // FORMULARIOS PARA INSTALACIONES
    // ==========================================

    async showInstalacionForm(instalacion = null) {
        const isEdit = instalacion !== null
        const title = isEdit ? 'Editar Instalación' : 'Nueva Instalación'
        
        const formHTML = `
            <div class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
                <div class="bg-white rounded-lg w-full max-w-4xl max-h-screen overflow-y-auto">
                    <div class="sticky top-0 bg-white border-b border-gray-200 px-6 py-4 flex justify-between items-center">
                        <h2 class="text-2xl font-bold text-gray-800 flex items-center">
                            <svg class="w-8 h-8 text-teal-600 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"></path>
                            </svg>
                            ${title}
                        </h2>
                        <button onclick="this.closest('.fixed').remove()" class="text-gray-500 hover:text-gray-700 p-2">
                            <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path>
                            </svg>
                        </button>
                    </div>
                    
                    <form id="instalacionForm" class="p-6 space-y-6">
                        <!-- Información Básica -->
                        <div class="bg-teal-50 p-4 rounded-lg">
                            <h3 class="text-lg font-semibold text-teal-800 mb-4">Información Básica</h3>
                            <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div>
                                    <label class="block text-sm font-medium text-gray-700 mb-2">Nombre *</label>
                                    <input type="text" id="instalacion-nombre" name="nombre" required 
                                           value="${instalacion?.nombre || ''}"
                                           class="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-teal-500 focus:border-teal-500"
                                           placeholder="Ej: Piscina Principal">
                                </div>
                                <div>
                                    <label class="block text-sm font-medium text-gray-700 mb-2">Tipo *</label>
                                    <select id="instalacion-tipo" name="tipo" required class="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-teal-500 focus:border-teal-500">
                                        <option value="">Seleccionar tipo</option>
                                        <option value="Piscina Olímpica" ${instalacion?.tipo === 'Piscina Olímpica' ? 'selected' : ''}>Piscina Olímpica</option>
                                        <option value="Piscina Semi-Olímpica" ${instalacion?.tipo === 'Piscina Semi-Olímpica' ? 'selected' : ''}>Piscina Semi-Olímpica</option>
                                        <option value="Piscina Infantil" ${instalacion?.tipo === 'Piscina Infantil' ? 'selected' : ''}>Piscina Infantil</option>
                                        <option value="Piscina Terapéutica" ${instalacion?.tipo === 'Piscina Terapéutica' ? 'selected' : ''}>Piscina Terapéutica</option>
                                        <option value="Piscina Recreativa" ${instalacion?.tipo === 'Piscina Recreativa' ? 'selected' : ''}>Piscina Recreativa</option>
                                    </select>
                                </div>
                            </div>
                        </div>

                        <!-- Especificaciones Técnicas -->
                        <div class="bg-blue-50 p-4 rounded-lg">
                            <h3 class="text-lg font-semibold text-blue-800 mb-4">Especificaciones Técnicas</h3>
                            <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
                                <div>
                                    <label class="block text-sm font-medium text-gray-700 mb-2">Capacidad Máxima *</label>
                                    <input type="number" id="instalacion-capacidad" name="capacidad_maxima" required min="1"
                                           value="${instalacion?.capacidad_maxima || ''}"
                                           class="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                                           placeholder="Ej: 50">
                                </div>
                                <div>
                                    <label class="block text-sm font-medium text-gray-700 mb-2">Dimensiones</label>
                                    <input type="text" id="instalacion-dimensiones" name="dimensiones"
                                           value="${instalacion?.dimensiones || ''}"
                                           class="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                                           placeholder="Ej: 50m x 25m">
                                </div>
                                <div>
                                    <label class="block text-sm font-medium text-gray-700 mb-2">Temperatura del Agua (°C)</label>
                                    <input type="number" id="instalacion-temperatura" name="temperatura_agua" step="0.1" min="0" max="50"
                                           value="${instalacion?.temperatura_agua || ''}"
                                           class="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                                           placeholder="Ej: 26.5">
                                </div>
                                <div>
                                    <label class="block text-sm font-medium text-gray-700 mb-2">Profundidad Mínima (m)</label>
                                    <input type="number" id="instalacion-prof-min" name="profundidad_min" step="0.01" min="0"
                                           value="${instalacion?.profundidad_min || ''}"
                                           class="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                                           placeholder="Ej: 1.20">
                                </div>
                                <div>
                                    <label class="block text-sm font-medium text-gray-700 mb-2">Profundidad Máxima (m)</label>
                                    <input type="number" id="instalacion-prof-max" name="profundidad_max" step="0.01" min="0"
                                           value="${instalacion?.profundidad_max || ''}"
                                           class="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                                           placeholder="Ej: 2.00">
                                </div>
                                <div>
                                    <label class="block text-sm font-medium text-gray-700 mb-2">Estado *</label>
                                    <select id="instalacion-estado" name="estado" required class="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500">
                                        <option value="Disponible" ${instalacion?.estado === 'Disponible' ? 'selected' : ''}>Disponible</option>
                                        <option value="Mantenimiento" ${instalacion?.estado === 'Mantenimiento' ? 'selected' : ''}>Mantenimiento</option>
                                        <option value="Fuera de servicio" ${instalacion?.estado === 'Fuera de servicio' ? 'selected' : ''}>Fuera de servicio</option>
                                        <option value="Reservada" ${instalacion?.estado === 'Reservada' ? 'selected' : ''}>Reservada</option>
                                    </select>
                                </div>
                            </div>
                        </div>

                        <!-- Descripción -->
                        <div class="bg-green-50 p-4 rounded-lg">
                            <h3 class="text-lg font-semibold text-green-800 mb-4">Descripción y Equipamiento</h3>
                            <div class="space-y-4">
                                <div>
                                    <label class="block text-sm font-medium text-gray-700 mb-2">Descripción</label>
                                    <textarea id="instalacion-descripcion" name="descripcion" rows="3"
                                              class="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-green-500 focus:border-green-500"
                                              placeholder="Descripción detallada de la instalación...">${instalacion?.descripcion || ''}</textarea>
                                </div>
                                <div>
                                    <label class="block text-sm font-medium text-gray-700 mb-2">Equipamiento (separado por comas)</label>
                                    <input type="text" id="instalacion-equipamiento" name="equipamiento"
                                           value="${instalacion?.equipamiento ? instalacion.equipamiento.join(', ') : ''}"
                                           class="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-green-500 focus:border-green-500"
                                           placeholder="Ej: Trampolines, Escaleras, Sistema de filtrado, Iluminación LED">
                                </div>
                            </div>
                        </div>

                        <!-- Botones -->
                        <div class="flex justify-end space-x-4 pt-6 border-t border-gray-200">
                            <button type="button" onclick="this.closest('.fixed').remove()" class="px-6 py-2 border border-gray-300 rounded-md text-gray-700 bg-white hover:bg-gray-50">Cancelar</button>
                            <button type="submit" class="px-6 py-2 bg-teal-600 text-white rounded-md hover:bg-teal-700">${isEdit ? 'Actualizar' : 'Crear'} Instalación</button>
                        </div>
                    </form>
                </div>
            </div>
        `

        const modalDiv = document.createElement('div')
        modalDiv.innerHTML = formHTML
        document.body.appendChild(modalDiv)

        const form = document.getElementById('instalacionForm')
        form.addEventListener('submit', async (e) => {
            e.preventDefault()
            await this.handleInstalacionSubmit(instalacion?.id)
        })
    }

    async handleInstalacionSubmit(instalacionId = null) {
        try {
            const formData = new FormData(document.getElementById('instalacionForm'))
            const instalacionData = {}
            
            for (let [key, value] of formData.entries()) {
                if (value.trim() !== '') {
                    if (key === 'capacidad_maxima') {
                        instalacionData[key] = parseInt(value) || 0
                    } else if (key === 'temperatura_agua' || key === 'profundidad_min' || key === 'profundidad_max') {
                        instalacionData[key] = parseFloat(value) || null
                    } else if (key === 'equipamiento') {
                        // Convertir string separado por comas en array
                        instalacionData[key] = value.split(',').map(item => item.trim()).filter(item => item)
                    } else {
                        instalacionData[key] = value
                    }
                }
            }

            if (!instalacionData.nombre || !instalacionData.tipo || !instalacionData.capacidad_maxima) {
                throw new Error('Los campos nombre, tipo y capacidad son requeridos')
            }

            const submitBtn = document.querySelector('#instalacionForm button[type="submit"]')
            submitBtn.disabled = true

            let result
            if (instalacionId) {
                result = await this.db.updateInstalacion(instalacionId, instalacionData)
            } else {
                result = await this.db.createInstalacion(instalacionData)
            }

            if (result.success) {
                document.querySelector('.fixed').remove()
                
                if (window.sistemaApp) {
                    window.sistemaApp.showNotification(
                        instalacionId ? 'Instalación actualizada exitosamente' : 'Instalación creada exitosamente',
                        'success'
                    )
                    
                    if (window.sistemaApp.currentSection === 'instalaciones') {
                        await window.sistemaApp.showInstalaciones()
                    }
                }
            } else {
                throw new Error(result.error)
            }

        } catch (error) {
            console.error('Error en formulario de instalación:', error)
            alert('Error: ' + error.message)
        }
    }
}

// Hacer disponible globalmente
window.FormManager = FormManager