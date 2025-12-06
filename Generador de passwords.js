function generarPassword() {
    const longitudMin = 8;
    const longitudMax = 15;
    const longitud = Math.floor(Math.random() * (longitudMax - longitudMin + 1)) + longitudMin;

    const mayusculas = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
    const minusculas = "abcdefghijklmnopqrstuvwxyz";
    const numeros = "0123456789";
    const especiales = "!@#$%&*?+=-/";

    let password = "";
    password += mayusculas[Math.floor(Math.random() * mayusculas.length)];
    password += minusculas[Math.floor(Math.random() * minusculas.length)];
    password += numeros[Math.floor(Math.random() * numeros.length)];
    password += especiales[Math.floor(Math.random() * especiales.length)];

    const todos = mayusculas + minusculas + numeros + especiales;

    while (password.length < longitud) {
        password += todos[Math.floor(Math.random() * todos.length)];
    }

    password = password.split('');

    for (let i = password.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [password[i], password[j]] = [password[j], password[i]];
    }

    return password.join('');
}

console.log(generarPassword());
