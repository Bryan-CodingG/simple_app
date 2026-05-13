// Datos almacenados en localStorage
let users = JSON.parse(localStorage.getItem('users')) || {};
let currentUser = null;

// Toggle entre Login y SignUp
function toggleSignUp() {
    document.getElementById('login-section').classList.toggle('hidden');
    document.getElementById('signup-section').classList.toggle('hidden');
}

// Registro de usuario
document.getElementById('signup-form').addEventListener('submit', function(e) {
    e.preventDefault();
    
    const username = document.getElementById('new-username').value.trim();
    const password = document.getElementById('new-password').value;
    const email = document.getElementById('email').value.trim();

    if (users[username]) {
        alert('Este usuario ya existe. Intenta con otro nombre.');
        return;
    }

    if (password.length < 4) {
        alert('La contraseña debe tener al menos 4 caracteres.');
        return;
    }

    // Guardar nuevo usuario
    users[username] = {
        password: password,
        email: email,
        subjects: []
    };

    localStorage.setItem('users', JSON.stringify(users));
    alert('¡Cuenta creada exitosamente! Ahora inicia sesión.');
    
    // Limpiar formulario y volver a login
    document.getElementById('signup-form').reset();
    toggleSignUp();
});

// Login de usuario
document.getElementById('login-form').addEventListener('submit', function(e) {
    e.preventDefault();
    
    const username = document.getElementById('username').value.trim();
    const password = document.getElementById('password').value;

    if (!users[username]) {
        alert('Usuario no encontrado.');
        return;
    }

    if (users[username].password !== password) {
        alert('Contraseña incorrecta.');
        return;
    }

    // Login exitoso
    currentUser = username;
    showDashboard();
});

// Mostrar dashboard
function showDashboard() {
    document.getElementById('login-section').classList.add('hidden');
    document.getElementById('signup-section').classList.add('hidden');
    document.getElementById('dashboard-section').classList.remove('hidden');
    
    document.getElementById('user-name').textContent = currentUser;
    loadSubjects();
}

// Logout
function logout() {
    currentUser = null;
    document.getElementById('login-form').reset();
    document.getElementById('dashboard-section').classList.add('hidden');
    document.getElementById('login-section').classList.remove('hidden');
}

// Agregar materia
document.getElementById('subject-form').addEventListener('submit', function(e) {
    e.preventDefault();
    
    const name = document.getElementById('subject-name').value.trim();
    const teacher = document.getElementById('subject-teacher').value.trim();
    const grade = document.getElementById('subject-grade').value || '-';

    if (!currentUser) return;

    const subject = {
        id: Date.now(),
        name: name,
        teacher: teacher,
        grade: grade
    };

    users[currentUser].subjects.push(subject);
    localStorage.setItem('users', JSON.stringify(users));

    document.getElementById('subject-form').reset();
    loadSubjects();
});

// Cargar materias
function loadSubjects() {
    if (!currentUser) return;

    const subjectsList = document.getElementById('subjects-list');
    const subjects = users[currentUser].subjects;

    if (subjects.length === 0) {
        subjectsList.innerHTML = '<p class="empty-message">No hay materias asignadas aún.</p>';
        return;
    }

    subjectsList.innerHTML = subjects.map(subject => `
        <div class="subject-card">
            <div class="subject-info">
                <h3>${subject.name}</h3>
                <p><strong>Profesor:</strong> ${subject.teacher}</p>
            </div>
            <div style="display: flex; align-items: center; gap: 10px;">
                ${subject.grade !== '-' ? `<div class="subject-grade">${subject.grade}</div>` : '<div class="subject-grade">-</div>'}
                <button class="btn-delete" onclick="deleteSubject(${subject.id})">Eliminar</button>
            </div>
        </div>
    `).join('');
}

// Eliminar materia
function deleteSubject(id) {
    if (!currentUser) return;

    users[currentUser].subjects = users[currentUser].subjects.filter(s => s.id !== id);
    localStorage.setItem('users', JSON.stringify(users));
    loadSubjects();
}

// Cargar datos al iniciar
window.addEventListener('load', function() {
    // Si hay usuarios de prueba, mostrar mensaje
    if (Object.keys(users).length === 0) {
        console.log('No hay usuarios registrados. Crea una cuenta para comenzar.');
    }
});
