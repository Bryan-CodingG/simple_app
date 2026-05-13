# 🎓 Sistema de Asignación de Materias

Una aplicación web simple y moderna para que estudiantes gestionen sus materias escolares con autenticación de usuario.

## 🚀 Características

### ✅ Autenticación
- **Registro de nuevos usuarios** con email, usuario y contraseña
- **Login seguro** con validación de credenciales
- **Sesión persistente** usando localStorage
- Validación de contraseñas (mínimo 4 caracteres)

### 📚 Gestión de Materias
- **Agregar materias** con información completa:
  - Nombre de la materia
  - Nombre del profesor
  - Calificación (opcional)
- **Ver todas tus materias** en tarjetas bonitas
- **Eliminar materias** que ya no necesites

### 🎨 Diseño
- Interfaz moderna con gradientes morados
- Totalmente **responsive** (funciona en móvil, tablet y desktop)
- Animaciones suaves y transiciones
- Colores atractivos y profesionales

## 📁 Archivos

```
simple_app/
├── index.html      # Estructura HTML
├── style.css       # Estilos CSS
├── script.js       # Lógica con JavaScript
└── README.md       # Este archivo
```

## 🔧 Cómo Usar

1. **Clona o descarga el repositorio**
2. **Abre el archivo `index.html`** en tu navegador
3. **Crea una cuenta** con:
   - Email
   - Nombre de usuario
   - Contraseña
4. **Inicia sesión** con tus credenciales
5. **Agrega tus materias** llenando el formulario
6. **Gestiona tus materias** desde el dashboard

## 💾 Almacenamiento

Los datos se guardan en **localStorage** del navegador:
- Usuarios registrados
- Materias asignadas
- Información del profesor
- Calificaciones

> **Nota:** Los datos se conservan entre sesiones mientras no limpies el cache del navegador.

## 🎯 Datos de Prueba

Para probar la aplicación, puedes crear una cuenta con datos ficticios:

**Usuario de prueba:**
- Email: `test@example.com`
- Usuario: `estudiante1`
- Contraseña: `1234`

Luego agrega materias como:
- Matemáticas - Profesor: Juan García - Calificación: 85
- Historia - Profesor: María López - Calificación: 92

## 🔐 Seguridad

- Las contraseñas se validan localmente
- Se requiere un mínimo de 4 caracteres
- No se envían datos a servidores externos
- Los datos se almacenan en el navegador del usuario

## 🌐 Compatibilidad

- ✅ Chrome/Edge (versión 90+)
- ✅ Firefox (versión 88+)
- ✅ Safari (versión 14+)
- ✅ Navegadores móviles modernos

## 📝 Funcionalidades Futuras

- [ ] Base de datos en backend
- [ ] Autenticación con tokens JWT
- [ ] Exportar materias a PDF
- [ ] Horarios de clases
- [ ] Recordatorios de tareas
- [ ] Sistema de calificaciones avanzado

## 👨‍💻 Autor

Desarrollado por **Bryan-CodingG**

## 📄 Licencia

Este proyecto está disponible bajo la licencia MIT.

---

¿Necesitas ayuda? ¡Contacta o crea un issue en el repositorio! 😊
