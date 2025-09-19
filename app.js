// El principal objetivo de este desafío es fortalecer tus habilidades en lógica 
// de programación. Aquí deberás desarrollar la lógica para resolver el problema.


// Array donde se debe guardar los nombres del amigo secreto
let nombres = [];

// Función para agregar un amigo a la lista.
function agregarAmigo() {
  // Lugar donde se escribe el nombre
  let campoNombre = document.getElementById('amigo');
  // La persona que escribe
  let nombre = campoNombre.value;
  
  // Nombre del array
  nombres.push(nombre);
  
  // lista en la página para mostrar los nombres
  let lista = document.getElementById('listaAmigos');
  // Agregar el nombre a la lista en la página
  lista.innerHTML = lista.innerHTML + '<li>' + nombre + '</li>';
  
  // Se borra lo que se escribió para agregar otros nombres
  campoNombre.value = '';
}

// ---- Funciones para sortear y encontrar el amigo secreto de nuestro juego ----
function sortearAmigo() {
  // Copia lista de nombre para no cambiar original
  let nombresSorteados = nombres.slice();
  
  // codigo para mezclar nombres al azar
  nombresSorteados.sort(() => Math.random() - 0.5);
  
  // Buscar la lista donde mostrar los resultados
  let resultados = document.getElementById('resultado');
  resultados.innerHTML = ''; 
  // Borramos resultados anteriores.
  
  // Se recorre la lista para mostrar quién toca a quien
  for (let i = 0; i < nombres.length; i++) {
    let amigo1 = nombres[i];
    let amigo2 = nombresSorteados[i];
    
    // Resultados en la pagina
    resultados.innerHTML = resultados.innerHTML + `<li>${amigo1} -> ${amigo2}</li>`;
  }
}