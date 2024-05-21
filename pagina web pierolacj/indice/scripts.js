document.getElementById('toggleButton').addEventListener('click', function () {
    var loginForm = document.getElementById('loginForm');
    var registerForm = document.getElementById('registerForm');
    var formInner = document.querySelector('.form-inner');

    if (registerForm.classList.contains('hidden')) {
        registerForm.classList.remove('hidden');
        loginForm.classList.add('hidden');
        formInner.style.transform = 'translateX(-50%)';
        this.textContent = 'Iniciar Sesión';
    } else {
        registerForm.classList.add('hidden');
        loginForm.classList.remove('hidden');
        formInner.style.transform = 'translateX(0)';
        this.textContent = 'Registro';
    }
});
