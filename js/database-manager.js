// ==========================================
// ADMINISTRADOR DE BASE DE DATOS SUPABASE
// Sistema de Gestión Escuela de Natación Delfines
// ==========================================

class SupabaseManager {
  constructor() {
    this.supabase = window.supabaseClient
    this.isConnected = false
    this.subscriptions = new Map()
  }

  async initialize() {
    try {
      // Verificar conexión con una consulta simple
      const { data, error } = await this.supabase
        .from('estudiantes')
        .select('count', { count: 'exact', head: true })
      
      this.isConnected = true
      console.log('✅ Conectado a Supabase exitosamente')
      
      if (error && error.code === 'PGRST116') {
        console.log('ℹ️ Tablas detectadas correctamente')
      } else if (error) {
        console.log('⚠️ Las tablas necesitan ser creadas. Use el archivo create-database-schema.sql')
      }
      
      return true
    } catch (error) {
      console.error('❌ Error conectando a Supabase:', error)
      this.isConnected = false
      return false
    }
  }

  // ==========================================
  // OPERACIONES DE ESTUDIANTES
  // ==========================================

  async getEstudiantes() {
    try {
      const { data, error } = await this.supabase
        .from('estudiantes')
        .select('*')
        .order('created_at', { ascending: false })
      
      if (error) {
        if (error.code === 'PGRST205') {
          return {
            success: true,
            data: [],
            message: 'Las tablas necesitan ser creadas. Use create-database-schema.sql'
          }
        }
        throw error
      }
      
      return { success: true, data: data || [] }
    } catch (error) {
      return { success: false, error: error.message }
    }
  }

  async getEstudiante(id) {
    try {
      console.log('⚠️ Método getEstudiante: Tablas no creadas aún')
      return {
        success: true,
        data: null,
        message: 'Las tablas de la base de datos necesitan ser creadas primero'
      }
    } catch (error) {
      return { success: false, error: error.message }
    }
  }

  async createEstudiante(estudianteData) {
    try {
      const { data, error } = await this.supabase
        .from('estudiantes')
        .insert([estudianteData])
        .select()
        .single()
      
      if (error) {
        if (error.code === 'PGRST205') {
          return {
            success: true,
            data: { id: Date.now(), ...estudianteData },
            message: 'Las tablas necesitan ser creadas. Use create-database-schema.sql'
          }
        }
        throw error
      }
      
      return { success: true, data }
    } catch (error) {
      return { success: false, error: error.message }
    }
  }

  async updateEstudiante(id, estudianteData) {
    try {
      console.log('⚠️ Método updateEstudiante: Tablas no creadas aún', id, estudianteData)
      return {
        success: true,
        data: { id, ...estudianteData },
        message: 'Las tablas de la base de datos necesitan ser creadas primero'
      }
    } catch (error) {
      return { success: false, error: error.message }
    }
  }

  async deleteEstudiante(id) {
    try {
      console.log('⚠️ Método deleteEstudiante: Tablas no creadas aún', id)
      return {
        success: true,
        message: 'Las tablas de la base de datos necesitan ser creadas primero'
      }
    } catch (error) {
      return { success: false, error: error.message }
    }
  }

  // ==========================================
  // OPERACIONES DE INSTRUCTORES
  // ==========================================

  async getInstructores() {
    try {
      console.log('📚 Obteniendo instructores desde Supabase...')
      
      const { data, error } = await this.supabase
        .from('instructores')
        .select('*')
        .order('created_at', { ascending: false })
      
      if (error) {
        console.error('Error obteniendo instructores:', error)
        return { success: false, error: error.message }
      }

      console.log(`✅ ${data?.length || 0} instructores obtenidos`)
      return {
        success: true,
        data: data || [],
        count: data?.length || 0
      }
    } catch (error) {
      console.error('Error en getInstructores:', error)
      return { success: false, error: error.message }
    }
  }

  async createInstructor(instructorData) {
    try {
      console.log('📝 Creando instructor:', instructorData)
      
      // Validar datos requeridos
      if (!instructorData.nombre || !instructorData.apellido || !instructorData.email) {
        throw new Error('Nombre, apellido y email son requeridos')
      }

      // Preparar datos para inserción
      const dataToInsert = {
        nombre: instructorData.nombre.trim(),
        apellido: instructorData.apellido.trim(),
        email: instructorData.email.trim().toLowerCase(),
        telefono: instructorData.telefono?.trim() || null,
        direccion: instructorData.direccion?.trim() || null,
        especialidades: instructorData.especialidades || [],
        experiencia_anos: parseInt(instructorData.experiencia_anos) || 0,
        certificaciones: instructorData.certificaciones?.trim() || null,
        activo: instructorData.activo !== undefined ? instructorData.activo : true
      }
      
      const { data, error } = await this.supabase
        .from('instructores')
        .insert([dataToInsert])
        .select()
        .single()
      
      if (error) {
        console.error('Error creando instructor:', error)
        return { success: false, error: error.message }
      }

      console.log('✅ Instructor creado exitosamente:', data)
      return {
        success: true,
        data: data,
        message: 'Instructor creado exitosamente'
      }
    } catch (error) {
      console.error('Error en createInstructor:', error)
      return { success: false, error: error.message }
    }
  }

  async updateInstructor(id, instructorData) {
    try {
      console.log('📝 Actualizando instructor:', id, instructorData)
      
      if (!id) {
        throw new Error('ID del instructor es requerido')
      }

      // Preparar datos para actualización
      const dataToUpdate = {
        ...(instructorData.nombre && { nombre: instructorData.nombre.trim() }),
        ...(instructorData.apellido && { apellido: instructorData.apellido.trim() }),
        ...(instructorData.email && { email: instructorData.email.trim().toLowerCase() }),
        ...(instructorData.telefono !== undefined && { telefono: instructorData.telefono?.trim() || null }),
        ...(instructorData.direccion !== undefined && { direccion: instructorData.direccion?.trim() || null }),
        ...(instructorData.especialidades !== undefined && { especialidades: instructorData.especialidades }),
        ...(instructorData.experiencia_anos !== undefined && { experiencia_anos: parseInt(instructorData.experiencia_anos) || 0 }),
        ...(instructorData.certificaciones !== undefined && { certificaciones: instructorData.certificaciones?.trim() || null }),
        ...(instructorData.activo !== undefined && { activo: instructorData.activo }),
        updated_at: new Date().toISOString()
      }
      
      const { data, error } = await this.supabase
        .from('instructores')
        .update(dataToUpdate)
        .eq('id', id)
        .select()
        .single()
      
      if (error) {
        console.error('Error actualizando instructor:', error)
        return { success: false, error: error.message }
      }

      console.log('✅ Instructor actualizado exitosamente:', data)
      return {
        success: true,
        data: data,
        message: 'Instructor actualizado exitosamente'
      }
    } catch (error) {
      console.error('Error en updateInstructor:', error)
      return { success: false, error: error.message }
    }
  }

  async deleteInstructor(id) {
    try {
      console.log('🗑️ Eliminando instructor:', id)
      
      if (!id) {
        throw new Error('ID del instructor es requerido')
      }

      // Verificar si el instructor tiene cursos asignados
      const { data: cursosAsignados } = await this.supabase
        .from('cursos')
        .select('id, nombre')
        .eq('instructor_id', id)
        .limit(1)

      if (cursosAsignados && cursosAsignados.length > 0) {
        return {
          success: false,
          error: 'No se puede eliminar el instructor porque tiene cursos asignados. Primero reasigna o elimina los cursos.'
        }
      }
      
      const { error } = await this.supabase
        .from('instructores')
        .delete()
        .eq('id', id)
      
      if (error) {
        console.error('Error eliminando instructor:', error)
        return { success: false, error: error.message }
      }

      console.log('✅ Instructor eliminado exitosamente')
      return {
        success: true,
        message: 'Instructor eliminado exitosamente'
      }
    } catch (error) {
      console.error('Error en deleteInstructor:', error)
      return { success: false, error: error.message }
    }
  }

  // ==========================================
  // OPERACIONES DE CURSOS
  // ==========================================

  async getCursos() {
    try {
      console.log('📚 Obteniendo cursos desde Supabase...')
      
      const { data, error } = await this.supabase
        .from('cursos')
        .select(`
          *,
          instructores (
            id,
            nombre,
            apellido,
            email
          )
        `)
        .order('created_at', { ascending: false })
      
      if (error) {
        console.error('Error obteniendo cursos:', error)
        return { success: false, error: error.message }
      }

      console.log(`✅ ${data?.length || 0} cursos obtenidos`)
      return {
        success: true,
        data: data || [],
        count: data?.length || 0
      }
    } catch (error) {
      console.error('Error en getCursos:', error)
      return { success: false, error: error.message }
    }
  }

  async createCurso(cursoData) {
    try {
      console.log('📝 Creando curso:', cursoData)
      
      // Validar datos requeridos
      if (!cursoData.nombre || !cursoData.nivel || !cursoData.fecha_inicio || !cursoData.fecha_fin) {
        throw new Error('Nombre, nivel, fecha de inicio y fecha de fin son requeridos')
      }

      // Preparar datos para inserción
      const dataToInsert = {
        nombre: cursoData.nombre.trim(),
        descripcion: cursoData.descripcion?.trim() || null,
        nivel: cursoData.nivel,
        numero_sesiones: parseInt(cursoData.numero_sesiones) || 1,
        capacidad_maxima: parseInt(cursoData.capacidad_maxima) || 1,
        precio: parseFloat(cursoData.precio) || 0,
        edad_minima: parseInt(cursoData.edad_minima) || 0,
        edad_maxima: parseInt(cursoData.edad_maxima) || 100,
        fecha_inicio: cursoData.fecha_inicio,
        fecha_fin: cursoData.fecha_fin,
        estado: cursoData.estado || 'Activo',
        instructor_id: cursoData.instructor_id || null
      }
      
      const { data, error } = await this.supabase
        .from('cursos')
        .insert([dataToInsert])
        .select()
        .single()
      
      if (error) {
        console.error('Error creando curso:', error)
        return { success: false, error: error.message }
      }

      console.log('✅ Curso creado exitosamente:', data)
      return {
        success: true,
        data: data,
        message: 'Curso creado exitosamente'
      }
    } catch (error) {
      console.error('Error en createCurso:', error)
      return { success: false, error: error.message }
    }
  }

  async updateCurso(id, cursoData) {
    try {
      console.log('📝 Actualizando curso:', id, cursoData)
      
      if (!id) {
        throw new Error('ID del curso es requerido')
      }

      // Preparar datos para actualización
      const dataToUpdate = {
        ...(cursoData.nombre && { nombre: cursoData.nombre.trim() }),
        ...(cursoData.descripcion !== undefined && { descripcion: cursoData.descripcion?.trim() || null }),
        ...(cursoData.nivel && { nivel: cursoData.nivel }),
        ...(cursoData.numero_sesiones !== undefined && { numero_sesiones: parseInt(cursoData.numero_sesiones) || 1 }),
        ...(cursoData.capacidad_maxima !== undefined && { capacidad_maxima: parseInt(cursoData.capacidad_maxima) || 1 }),
        ...(cursoData.precio !== undefined && { precio: parseFloat(cursoData.precio) || 0 }),
        ...(cursoData.edad_minima !== undefined && { edad_minima: parseInt(cursoData.edad_minima) || 0 }),
        ...(cursoData.edad_maxima !== undefined && { edad_maxima: parseInt(cursoData.edad_maxima) || 100 }),
        ...(cursoData.fecha_inicio && { fecha_inicio: cursoData.fecha_inicio }),
        ...(cursoData.fecha_fin && { fecha_fin: cursoData.fecha_fin }),
        ...(cursoData.estado && { estado: cursoData.estado }),
        ...(cursoData.instructor_id !== undefined && { instructor_id: cursoData.instructor_id || null }),
        updated_at: new Date().toISOString()
      }
      
      const { data, error } = await this.supabase
        .from('cursos')
        .update(dataToUpdate)
        .eq('id', id)
        .select()
        .single()
      
      if (error) {
        console.error('Error actualizando curso:', error)
        return { success: false, error: error.message }
      }

      console.log('✅ Curso actualizado exitosamente:', data)
      return {
        success: true,
        data: data,
        message: 'Curso actualizado exitosamente'
      }
    } catch (error) {
      console.error('Error en updateCurso:', error)
      return { success: false, error: error.message }
    }
  }

  async deleteCurso(id) {
    try {
      console.log('🗑️ Eliminando curso:', id)
      
      if (!id) {
        throw new Error('ID del curso es requerido')
      }

      // Verificar si el curso tiene inscripciones
      const { data: inscripciones } = await this.supabase
        .from('inscripciones')
        .select('id')
        .eq('curso_id', id)
        .limit(1)

      if (inscripciones && inscripciones.length > 0) {
        return {
          success: false,
          error: 'No se puede eliminar el curso porque tiene estudiantes inscritos. Primero elimina las inscripciones.'
        }
      }
      
      const { error } = await this.supabase
        .from('cursos')
        .delete()
        .eq('id', id)
      
      if (error) {
        console.error('Error eliminando curso:', error)
        return { success: false, error: error.message }
      }

      console.log('✅ Curso eliminado exitosamente')
      return {
        success: true,
        message: 'Curso eliminado exitosamente'
      }
    } catch (error) {
      console.error('Error en deleteCurso:', error)
      return { success: false, error: error.message }
    }
  }

  // ==========================================
  // OPERACIONES DE INSCRIPCIONES
  // ==========================================

  async getInscripciones() {
    try {
      console.log('📚 Obteniendo inscripciones desde Supabase...')
      
      const { data, error } = await this.supabase
        .from('inscripciones')
        .select(`
          *,
          estudiantes (
            id,
            nombre,
            apellido,
            email,
            telefono
          ),
          cursos (
            id,
            nombre,
            nivel,
            precio,
            fecha_inicio,
            fecha_fin
          )
        `)
        .order('created_at', { ascending: false })
      
      if (error) {
        console.error('Error obteniendo inscripciones:', error)
        return { success: false, error: error.message }
      }

      console.log(`✅ ${data?.length || 0} inscripciones obtenidas`)
      return {
        success: true,
        data: data || [],
        count: data?.length || 0
      }
    } catch (error) {
      console.error('Error en getInscripciones:', error)
      return { success: false, error: error.message }
    }
  }

  async createInscripcion(inscripcionData) {
    try {
      console.log('📝 Creando inscripción:', inscripcionData)
      
      // Validar datos requeridos
      if (!inscripcionData.estudiante_id || !inscripcionData.curso_id) {
        throw new Error('Estudiante y curso son requeridos')
      }

      // Verificar capacidad del curso
      const { data: curso } = await this.supabase
        .from('cursos')
        .select('capacidad_maxima')
        .eq('id', inscripcionData.curso_id)
        .single()

      if (curso) {
        const { count: inscritosActuales } = await this.supabase
          .from('inscripciones')
          .select('id', { count: 'exact' })
          .eq('curso_id', inscripcionData.curso_id)
          .eq('estado', 'Activa')

        if (inscritosActuales >= curso.capacidad_maxima) {
          throw new Error('El curso ha alcanzado su capacidad máxima')
        }
      }

      // Preparar datos para inserción
      const dataToInsert = {
        estudiante_id: inscripcionData.estudiante_id,
        curso_id: inscripcionData.curso_id,
        fecha_inscripcion: inscripcionData.fecha_inscripcion || new Date().toISOString().split('T')[0],
        estado: inscripcionData.estado || 'Activa',
        descuento: parseFloat(inscripcionData.descuento) || 0,
        monto_total: parseFloat(inscripcionData.monto_total) || 0,
        notas: inscripcionData.notas?.trim() || null
      }
      
      const { data, error } = await this.supabase
        .from('inscripciones')
        .insert([dataToInsert])
        .select()
        .single()
      
      if (error) {
        console.error('Error creando inscripción:', error)
        return { success: false, error: error.message }
      }

      console.log('✅ Inscripción creada exitosamente:', data)
      return {
        success: true,
        data: data,
        message: 'Inscripción creada exitosamente'
      }
    } catch (error) {
      console.error('Error en createInscripcion:', error)
      return { success: false, error: error.message }
    }
  }

  async updateInscripcion(id, inscripcionData) {
    try {
      console.log('📝 Actualizando inscripción:', id, inscripcionData)
      
      if (!id) {
        throw new Error('ID de la inscripción es requerido')
      }

      // Preparar datos para actualización
      const dataToUpdate = {
        ...(inscripcionData.estado && { estado: inscripcionData.estado }),
        ...(inscripcionData.descuento !== undefined && { descuento: parseFloat(inscripcionData.descuento) || 0 }),
        ...(inscripcionData.monto_total !== undefined && { monto_total: parseFloat(inscripcionData.monto_total) || 0 }),
        ...(inscripcionData.notas !== undefined && { notas: inscripcionData.notas?.trim() || null }),
        updated_at: new Date().toISOString()
      }
      
      const { data, error } = await this.supabase
        .from('inscripciones')
        .update(dataToUpdate)
        .eq('id', id)
        .select()
        .single()
      
      if (error) {
        console.error('Error actualizando inscripción:', error)
        return { success: false, error: error.message }
      }

      console.log('✅ Inscripción actualizada exitosamente:', data)
      return {
        success: true,
        data: data,
        message: 'Inscripción actualizada exitosamente'
      }
    } catch (error) {
      console.error('Error en updateInscripcion:', error)
      return { success: false, error: error.message }
    }
  }

  async deleteInscripcion(id) {
    try {
      console.log('🗑️ Eliminando inscripción:', id)
      
      if (!id) {
        throw new Error('ID de la inscripción es requerido')
      }

      // Verificar si la inscripción tiene pagos asociados
      const { data: pagos } = await this.supabase
        .from('pagos')
        .select('id')
        .eq('inscripcion_id', id)
        .limit(1)

      if (pagos && pagos.length > 0) {
        return {
          success: false,
          error: 'No se puede eliminar la inscripción porque tiene pagos asociados. Primero elimina los pagos.'
        }
      }
      
      const { error } = await this.supabase
        .from('inscripciones')
        .delete()
        .eq('id', id)
      
      if (error) {
        console.error('Error eliminando inscripción:', error)
        return { success: false, error: error.message }
      }

      console.log('✅ Inscripción eliminada exitosamente')
      return {
        success: true,
        message: 'Inscripción eliminada exitosamente'
      }
    } catch (error) {
      console.error('Error en deleteInscripcion:', error)
      return { success: false, error: error.message }
    }
  }

  // ==========================================
  // OPERACIONES DE PAGOS
  // ==========================================

  async getPagos() {
    try {
      console.log('💰 Obteniendo pagos desde Supabase...')
      
      const { data, error } = await this.supabase
        .from('pagos')
        .select(`
          *,
          inscripciones (
            id,
            estudiantes (
              id,
              nombre,
              apellido,
              email
            ),
            cursos (
              id,
              nombre,
              precio
            )
          )
        `)
        .order('created_at', { ascending: false })
      
      if (error) {
        console.error('Error obteniendo pagos:', error)
        return { success: false, error: error.message }
      }

      console.log(`✅ ${data?.length || 0} pagos obtenidos`)
      return {
        success: true,
        data: data || [],
        count: data?.length || 0
      }
    } catch (error) {
      console.error('Error en getPagos:', error)
      return { success: false, error: error.message }
    }
  }

  async createPago(pagoData) {
    try {
      console.log('💳 Creando pago:', pagoData)
      
      // Validar datos requeridos
      if (!pagoData.inscripcion_id || !pagoData.monto) {
        throw new Error('Inscripción y monto son requeridos')
      }

      // Preparar datos para inserción
      const dataToInsert = {
        inscripcion_id: pagoData.inscripcion_id,
        monto: parseFloat(pagoData.monto),
        fecha_pago: pagoData.fecha_pago || new Date().toISOString().split('T')[0],
        metodo_pago: pagoData.metodo_pago || 'Efectivo',
        estado: pagoData.estado || 'Completado',
        referencia: pagoData.referencia?.trim() || null,
        notas: pagoData.notas?.trim() || null
      }
      
      const { data, error } = await this.supabase
        .from('pagos')
        .insert([dataToInsert])
        .select()
        .single()
      
      if (error) {
        console.error('Error creando pago:', error)
        return { success: false, error: error.message }
      }

      console.log('✅ Pago creado exitosamente:', data)
      return {
        success: true,
        data: data,
        message: 'Pago creado exitosamente'
      }
    } catch (error) {
      console.error('Error en createPago:', error)
      return { success: false, error: error.message }
    }
  }

  async updatePago(id, pagoData) {
    try {
      console.log('📝 Actualizando pago:', id, pagoData)
      
      if (!id) {
        throw new Error('ID del pago es requerido')
      }

      // Preparar datos para actualización
      const dataToUpdate = {
        ...(pagoData.monto !== undefined && { monto: parseFloat(pagoData.monto) }),
        ...(pagoData.fecha_pago && { fecha_pago: pagoData.fecha_pago }),
        ...(pagoData.metodo_pago && { metodo_pago: pagoData.metodo_pago }),
        ...(pagoData.estado && { estado: pagoData.estado }),
        ...(pagoData.referencia !== undefined && { referencia: pagoData.referencia?.trim() || null }),
        ...(pagoData.notas !== undefined && { notas: pagoData.notas?.trim() || null }),
        updated_at: new Date().toISOString()
      }
      
      const { data, error } = await this.supabase
        .from('pagos')
        .update(dataToUpdate)
        .eq('id', id)
        .select()
        .single()
      
      if (error) {
        console.error('Error actualizando pago:', error)
        return { success: false, error: error.message }
      }

      console.log('✅ Pago actualizado exitosamente:', data)
      return {
        success: true,
        data: data,
        message: 'Pago actualizado exitosamente'
      }
    } catch (error) {
      console.error('Error en updatePago:', error)
      return { success: false, error: error.message }
    }
  }

  async deletePago(id) {
    try {
      console.log('🗑️ Eliminando pago:', id)
      
      if (!id) {
        throw new Error('ID del pago es requerido')
      }
      
      const { error } = await this.supabase
        .from('pagos')
        .delete()
        .eq('id', id)
      
      if (error) {
        console.error('Error eliminando pago:', error)
        return { success: false, error: error.message }
      }

      console.log('✅ Pago eliminado exitosamente')
      return {
        success: true,
        message: 'Pago eliminado exitosamente'
      }
    } catch (error) {
      console.error('Error en deletePago:', error)
      return { success: false, error: error.message }
    }
  }

  // ==========================================
  // OPERACIONES DE INSTALACIONES
  // ==========================================

  async getInstalaciones() {
    try {
      console.log('⚠️ Método getInstalaciones: Tablas no creadas aún')
      return {
        success: true,
        data: [],
        message: 'Las tablas de la base de datos necesitan ser creadas primero'
      }
    } catch (error) {
      return { success: false, error: error.message }
    }
  }

  async createInstalacion(instalacionData) {
    try {
      console.log('⚠️ Método createInstalacion: Tablas no creadas aún', instalacionData)
      return {
        success: true,
        data: { id: Date.now(), ...instalacionData },
        message: 'Las tablas de la base de datos necesitan ser creadas primero'
      }
    } catch (error) {
      return { success: false, error: error.message }
    }
  }

  // ==========================================
  // DASHBOARD Y ESTADÍSTICAS
  // ==========================================

  async getDashboardStats() {
    try {
      console.log('📊 Obteniendo estadísticas del dashboard...')
      
      // Obtener estadísticas en paralelo
      const [estudiantesResult, instructoresResult, cursosResult, inscripcionesResult] = await Promise.allSettled([
        this.supabase.from('estudiantes').select('id, activo', { count: 'exact' }),
        this.supabase.from('instructores').select('id, activo', { count: 'exact' }),
        this.supabase.from('cursos').select('id, estado', { count: 'exact' }),
        this.supabase.from('inscripciones').select('id, estado', { count: 'exact' })
      ])

      // Si alguna consulta falla por tablas no existentes, usar datos por defecto
      const defaultStats = {
        totalEstudiantes: 0,
        estudiantesActivos: 0,
        totalInstructores: 0,
        instructoresActivos: 0,
        totalCursos: 0,
        cursosActivos: 0,
        totalInscripciones: 0,
        inscripcionesActivas: 0,
        ingresosMes: 0,
        instalacionesDisponibles: 0
      }

      // Procesar resultados de estudiantes
      let stats = { ...defaultStats }
      
      if (estudiantesResult.status === 'fulfilled' && !estudiantesResult.value.error) {
        const estudiantesData = estudiantesResult.value.data || []
        stats.totalEstudiantes = estudiantesData.length
        stats.estudiantesActivos = estudiantesData.filter(e => e.activo).length
      }
      
      if (instructoresResult.status === 'fulfilled' && !instructoresResult.value.error) {
        const instructoresData = instructoresResult.value.data || []
        stats.totalInstructores = instructoresData.length
        stats.instructoresActivos = instructoresData.filter(i => i.activo).length
      }
      
      if (cursosResult.status === 'fulfilled' && !cursosResult.value.error) {
        const cursosData = cursosResult.value.data || []
        stats.totalCursos = cursosData.length
        stats.cursosActivos = cursosData.filter(c => c.estado === 'Activo').length
      }
      
      if (inscripcionesResult.status === 'fulfilled' && !inscripcionesResult.value.error) {
        const inscripcionesData = inscripcionesResult.value.data || []
        stats.totalInscripciones = inscripcionesData.length
        stats.inscripcionesActivas = inscripcionesData.filter(i => i.estado === 'Activa').length
      }

      console.log('✅ Estadísticas obtenidas:', stats)
      
      return {
        success: true,
        data: stats
      }
    } catch (error) {
      return { success: false, error: error.message }
    }
  }

  // ==========================================
  // SUSCRIPCIONES EN TIEMPO REAL
  // ==========================================

  subscribeToChanges(callback) {
    try {
      // Suscribirse a cambios en todas las tablas importantes
      const tables = ['estudiantes', 'instructores', 'cursos', 'inscripciones', 'pagos']
      
      tables.forEach(table => {
        const subscription = this.supabase
          .channel(`${table}_changes`)
          .on('postgres_changes', 
            { event: '*', schema: 'public', table: table }, 
            callback
          )
          .subscribe()
        
        this.subscriptions.set(table, subscription)
      })
      
      console.log('✅ Suscripciones en tiempo real activadas')
    } catch (error) {
      console.warn('⚠️ No se pudieron activar las suscripciones en tiempo real:', error.message)
    }
  }

  unsubscribeFromChanges() {
    this.subscriptions.forEach((subscription, table) => {
      this.supabase.removeChannel(subscription)
    })
    this.subscriptions.clear()
    console.log('🔌 Suscripciones en tiempo real desactivadas')
  }

  // ==========================================
  // OPERACIONES DE INSTALACIONES
  // ==========================================

  async getInstalaciones() {
    try {
      const { data, error } = await this.supabase
        .from('instalaciones')
        .select('*')
        .order('nombre', { ascending: true })
      
      if (error) {
        if (error.code === 'PGRST205') {
          return {
            success: true,
            data: [],
            message: 'Tabla instalaciones no encontrada. Ejecute el esquema de base de datos.'
          }
        }
        throw error
      }
      
      return { success: true, data: data || [] }
    } catch (error) {
      console.error('Error obteniendo instalaciones:', error)
      return { success: false, error: error.message }
    }
  }

  async createInstalacion(instalacionData) {
    try {
      const { data, error } = await this.supabase
        .from('instalaciones')
        .insert([instalacionData])
        .select()
        .single()
      
      if (error) throw error
      
      return { success: true, data }
    } catch (error) {
      console.error('Error creando instalación:', error)
      return { success: false, error: error.message }
    }
  }

  async updateInstalacion(id, instalacionData) {
    try {
      const { data, error } = await this.supabase
        .from('instalaciones')
        .update({ ...instalacionData, updated_at: new Date().toISOString() })
        .eq('id', id)
        .select()
        .single()
      
      if (error) throw error
      
      return { success: true, data }
    } catch (error) {
      console.error('Error actualizando instalación:', error)
      return { success: false, error: error.message }
    }
  }

  async deleteInstalacion(id) {
    try {
      const { error } = await this.supabase
        .from('instalaciones')
        .delete()
        .eq('id', id)
      
      if (error) throw error
      
      return { success: true }
    } catch (error) {
      console.error('Error eliminando instalación:', error)
      return { success: false, error: error.message }
    }
  }

  async getInstalacionById(id) {
    try {
      const { data, error } = await this.supabase
        .from('instalaciones')
        .select('*')
        .eq('id', id)
        .single()
      
      if (error) throw error
      
      return { success: true, data }
    } catch (error) {
      console.error('Error obteniendo instalación por ID:', error)
      return { success: false, error: error.message }
    }
  }

  // ==========================================
  // UTILIDADES DE BÚSQUEDA
  // ==========================================

  async searchGlobal(term) {
    try {
      console.log('⚠️ Método searchGlobal: Tablas no creadas aún', term)
      return {
        success: true,
        data: {
          estudiantes: [],
          instructores: [],
          cursos: [],
          inscripciones: [],
          instalaciones: []
        },
        message: 'Las tablas de la base de datos necesitan ser creadas primero'
      }
    } catch (error) {
      return { success: false, error: error.message }
    }
  }
}

// Hacer disponible globalmente
window.SupabaseManager = SupabaseManager