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
    small.innerText = message; // Mensaje en español
}

function showSuccess(input) {
    const formControl = input.parentElement;
    formControl.className = 'form-control success';
    const small = formControl.querySelector('small');
    small.innerText = ''; // Limpiar mensaje
}

// Expresión regular para validar el correo electrónico
const emailRegex = /^\w+([.-]?\w+)*@\w+([.-]?\w+)*(\.\w{2,3})+$/;

// Event listeners para el formulario de registro
const form = document.querySelector('form');
const username = document.getElementById('username');
const usernameError = document.querySelector("#username-error");
const email = document.getElementById('email');
const emailError = document.querySelector("#email-error");
const password = document.getElementById('password');
const passwordError = document.querySelector("#password-error");

email.addEventListener("input", function(){
    if (!emailRegex.test(email.value)) {
        emailError.textContent = "El correo electrónico no es válido."; // Mensaje en español
    } else {
        emailError.textContent = ""; // Limpiar mensaje
    }
});

username.addEventListener("input", function(){
    if (username.value.length < 4) {
        usernameError.textContent = "El nombre de usuario debe tener al menos 8 caracteres."; // Mensaje en español
    } else if(username.value.length > 20){
        usernameError.textContent = "El nombre de usuario debe ser menor a 20 caracteres."; // Mensaje en español
    } else {
        usernameError.textContent = ""; // Limpiar mensaje
    }
});

password.addEventListener("input", function(){
    if (password.value.length < 8) {
        passwordError.textContent = "La contraseña debe tener al menos 8 caracteres."; // Mensaje en español
    } else if(password.value.length > 20){
        passwordError.textContent = "La contraseña debe ser menor a 20 caracteres."; // Mensaje en español
    } else {
        passwordError.textContent = ""; // Limpiar mensaje
    }
});

form.addEventListener('submit', function (e) {
    e.preventDefault();
    if (!checkRequired([username, email, password])) {
        // Aquí puedes agregar más validaciones según sea necesario
    }
});

// Event listeners para el formulario de inicio de sesión
const lgForm = document.querySelector('.form-lg');
const lgEmail = document.querySelector('.email-2');
const lgEmailError = document.querySelector(".email-error-2");
const lgPassword = document.querySelector('.password-2');
const lgPasswordError = document.querySelector(".password-error-2");

lgEmail.addEventListener("input", function(){
    if (!emailRegex.test(lgEmail.value)) {
        lgEmailError.textContent = "El correo electrónico no es válido."; // Mensaje en español
    } else {
        lgEmailError.textContent = ""; // Limpiar mensaje
    }
});

lgPassword.addEventListener("input", function(){
    if (lgPassword.value.length < 8) {
        lgPasswordError.textContent = "La contraseña debe tener al menos 8 caracteres."; // Mensaje en español
    } else if (lgPassword.value.length > 20){
        lgPasswordError.textContent = "La contraseña debe ser menor a 20 caracteres."; // Mensaje en español
    } else {
        lgPasswordError.textContent = ""; // Limpiar mensaje
    }
});

lgForm.addEventListener('submit', function (e){
    e.preventDefault();
    if (!checkRequiredLg([lgEmail, lgPassword])) {
        // Aquí puedes agregar más validaciones según sea necesario
    }
});

// Función para verificar campos requeridos
function checkRequired(inputArr) {
    let isRequired = false;
    inputArr.forEach(function(input) {
        if (input.value.trim() === '') {
            showError(input, `*${getFieldName(input)} es requerido`); // Mensaje en español
            isRequired = true;
        } else {
            showSuccess(input);
        }
    });
    return isRequired;
}

// Función para obtener el nombre del campo
function getFieldName(input) {
    return input.id.charAt(0).toUpperCase() + input.id.slice(1);
}
