// ==========================================
// CONFIGURACIÓN DE SUPABASE
// Sistema de Gestión Escuela de Natación Delfines
// ==========================================

// Configuración de conexión a Supabase usando CDN
const supabaseUrl = 'https://jikjgwvzdbuppppurqvw.supabase.co'
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Imppa2pnd3Z6ZGJ1cHBwcHVycXZ3Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTk0NDE0MjUsImV4cCI6MjA3NTAxNzQyNX0.rhEyIHI0Vt4QN7PH7UpuIvow1M1n1mS1U9gHGDpsmlA'

// Inicializar cliente de Supabase usando la librería global del CDN
window.supabaseClient = window.supabase.createClient(supabaseUrl, supabaseKey)

// Estructura de autenticación
const authConfig = {
  redirectTo: `${window.location.origin}/dashboard`,
  providers: ['email'],
  theme: 'custom'
}

// Validaciones de formularios
const formValidation = {
  email: {
    pattern: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
    message: "Formato de email inválido"
  },
  telefono: {
    pattern: /^\d{2}-\d{4}-\d{4}$/,
    placeholder: "33-1234-5678",
    message: "Formato: 33-1234-5678"
  },
  fecha_nacimiento: {
    type: "date",
    max: new Date().toISOString().split('T')[0],
    message: "Seleccione una fecha válida"
  }
}

// Listas desplegables predefinidas
const catalogos = {
  niveles_curso: ['Principiante', 'Intermedio', 'Avanzado', 'Competitivo', 'Rehabilitación', 'Especializado'],
  tipos_instalacion: ['Piscina Olímpica', 'Piscina Semi-Olímpica', 'Piscina Infantil', 'Piscina Terapéutica', 'Piscina Recreativa'],
  especialidades_instructor: ['Natación Competitiva', 'Natación Infantil', 'Técnicas de Competencia', 'Aqua Aeróbicos', 'Natación Terapéutica', 'Natación Sincronizada', 'Waterpolo', 'Triatlón', 'Natación Adaptada'],
  estados_pago: ['Pendiente', 'Completado', 'Vencido', 'Cancelado'],
  metodos_pago: ['Efectivo', 'Tarjeta', 'Transferencia', 'Cheque'],
  estados_curso: ['Activo', 'Inactivo', 'Suspendido', 'Completo'],
  estados_inscripcion: ['Activa', 'Inactiva', 'Completada', 'Cancelada'],
  generos: ['Masculino', 'Femenino', 'Otro'],
  estados_instalacion: ['Disponible', 'Mantenimiento', 'Fuera de servicio', 'Reservada']
}

// Hacer disponibles globalmente
window.authConfig = authConfig
window.formValidation = formValidation
window.catalogos = catalogos