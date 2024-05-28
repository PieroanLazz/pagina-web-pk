// Animaciones
const registerButton = document.getElementById("register");
const loginButton = document.getElementById("login");
const container = document.getElementById("container");

registerButton.addEventListener("click", () => {
    container.classList.add("right-panel-active");
});

loginButton.addEventListener("click", () => {
    container.classList.remove("right-panel-active");
});

// Funciones para manejar errores y éxito
function showError(input, message) {
    const formControl = input.parentElement;
    formControl.className = 'form-control error';
    const small = formControl.querySelector('small');
    small.innerText = message;
}

function showSuccess(input) {
    const formControl = input.parentElement;
    formControl.className = 'form-control success';
    const small = formControl.querySelector('small');
    small.innerText = '';
}

// Expresión regular para validar el correo electrónico
const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// Elementos del formulario de registro
const registerForm = document.getElementById('register-form');
const username = document.getElementById('username');
const usernameError = document.getElementById("username-error");
const email = document.getElementById('email');
const emailError = document.getElementById("email-error");
const password = document.getElementById('password');
const passwordError = document.getElementById("password-error");

// Validación en tiempo real para el formulario de registro
email.addEventListener("input", function() {
    if (!emailRegex.test(email.value)) {
        emailError.textContent = "El correo electrónico ingresado no es válido.";
    } else {
        emailError.textContent = "";
    }
});

username.addEventListener("input", function() {
    if (username.value.length < 4) {
        usernameError.textContent = "El nombre de usuario debe tener al menos 4 caracteres.";
    } else if (username.value.length > 20) {
        usernameError.textContent = "El nombre de usuario debe ser menor a 20 caracteres.";
    } else {
        usernameError.textContent = "";
    }
});

password.addEventListener("input", function() {
    if (password.value.length < 8) {
        passwordError.textContent = "La contraseña debe tener al menos 8 caracteres.";
    } else if (password.value.length > 20) {
        passwordError.textContent = "La contraseña debe ser menor a 20 caracteres.";
    } else {
        passwordError.textContent = "";
    }
});

// Manejador de envío para el formulario de registro
registerForm.addEventListener('submit', async function(e) {
    e.preventDefault();
    if (!checkRequired([username, email, password])) {
        const formData = new FormData(registerForm);
        try {
            const response = await fetch('ruta/a/register.php', {
                method: 'POST',
                body: formData
            });

            if (response.ok) {
                alert('Usuario registrado exitosamente.');
                registerForm.reset();
                container.classList.remove("right-panel-active");
            } else {
                throw new Error('Hubo un error al registrar el usuario.');
            }
        } catch (error) {
            console.error(error);
            alert('Hubo un error al registrar el usuario.');
        }
    }
});

// Elementos del formulario de inicio de sesión
const loginForm = document.getElementById('login-form');
const lgEmail = document.querySelector('.email-2');
const lgEmailError = document.querySelector(".email-error-2");
const lgPassword = document.querySelector('.password-2');
const lgPasswordError = document.querySelector(".password-error-2");

// Validación en tiempo real para el formulario de inicio de sesión
lgEmail.addEventListener("input", function() {
    if (!emailRegex.test(lgEmail.value)) {
        lgEmailError.textContent = "El correo electrónico no es válido.";
    } else {
        lgEmailError.textContent = "";
    }
});

lgPassword.addEventListener("input", function() {
    if (lgPassword.value.length < 8) {
        lgPasswordError.textContent = "La contraseña debe tener al menos 8 caracteres.";
    } else if (lgPassword.value.length > 20) {
        lgPasswordError.textContent = "La contraseña debe ser menor a 20 caracteres.";
    } else {
        lgPasswordError.textContent = "";
    }
});

// Manejador de envío para el formulario de inicio de sesión
loginForm.addEventListener('submit', async function(e) {
    e.preventDefault();
    if (!checkRequired([lgEmail, lgPassword])) {
        const formData = new FormData(loginForm);
        try {
            const response = await fetch('ruta/a/login.php', {
                method: 'POST',
                body: formData
            });

            if (response.ok) {
                alert('Inicio de sesión exitoso.');
                loginForm.reset();
            } else {
                throw new Error('Hubo un error al iniciar sesión.');
            }
        } catch (error) {
            console.error(error);
            alert('Hubo un error al iniciar sesión.');
        }
    }
});

// Función para verificar campos requeridos
function checkRequired(inputArr) {
    let hasError = false;
    inputArr.forEach(function(input) {
        if (input.value.trim() === '') {
            showError(input, `${getFieldName(input)} es requerido.`);
            hasError = true;
        } else if (input.value.length < 4 || input.value.length > 20) {
            showError(input, `${getFieldName(input)} debe tener entre 4 y 20 caracteres.`);
            hasError = true;
        } else {
            showSuccess(input);
        }
    });
    return hasError;
}

// Función para obtener el nombre del campo
function getFieldName(input) {
    return input.id.charAt(0).toUpperCase() + input.id.slice(1);
}
