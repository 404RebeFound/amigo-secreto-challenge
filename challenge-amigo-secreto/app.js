// El principal objetivo de este desafío es fortalecer tus habilidades en lógica de programación. Aquí deberás desarrollar la lógica para resolver el problema.

// Variable global para almacenar los nombres de los amigos
let amigos = [];

// Función para agregar un amigo
function agregarAmigo() {
    // Obtener el valor del input
    const inputAmigo = document.getElementById('amigo');
    const nombre = inputAmigo.value.trim(); // Eliminar espacios en blanco

    // Validar si el campo está vacío
    if (nombre === '') {
        alert('Por favor, ingrese un nombre válido.');
        return; // Salir de la función si es inválido
    }

    // Agregar el nombre al array
    amigos.push(nombre);

    // Crear elemento li para la lista visible
    const listaAmigos = document.getElementById('listaAmigos');
    const li = document.createElement('li');
    li.textContent = nombre;
    listaAmigos.appendChild(li);

    // Limpiar el input
    inputAmigo.value = '';
}

// Función para sortear un amigo aleatorio
function sortearAmigo() {
    // Verificar si hay amigos en la lista
    if (amigos.length === 0) {
        alert('Por favor, agregue al menos un amigo antes de sortear.');
        return; // Salir de la función si no hay amigos
    }

    // Generar índice aleatorio
    const indiceAleatorio = Math.floor(Math.random() * amigos.length);
    const amigoSecreto = amigos[indiceAleatorio];

    // Limpiar resultados anteriores
    const resultado = document.getElementById('resultado');
    resultado.innerHTML = '';

    // Crear elemento li para mostrar el resultado
    const li = document.createElement('li');
    li.textContent = `El amigo secreto es: ${amigoSecreto}`;
    resultado.appendChild(li);
}
