var usuarios= [
    {
        id : 1,
        nombre : "Goku",
        imagenPerfil : "img/profile-pics/goku.jpg",
        coronas : 2,
        vidas : 5,
        resultados : [
            {
                category : 1,
                correctas : 4,
                incorrectas : 1,
                aprobada : false,
            },
            {
                category : 2,
                correctas : 5,
                incorrectas : 0,
                aprobada : true, 
            },
            {
                category : 3,
                correctas : 5,
                incorrectas : 0,
                aprobada : true,
            },
        ],
    },
    {
        id : 2,
        nombre : "Vegeta",
        imagenPerfil : "img/profile-pics/vegeta.jpg",
        coronas : 3,
        vidas : 4,
        resultados : [
            {
                category : 1,
                correctas : 5,
                incorrectas : 0,
                aprobada : true,
            },
            {
                category : 2,
                correctas : 3,
                incorrectas : 2,
                aprobada : false, 
            },
            {
                category : 3,
                correctas : 4,
                incorrectas : 1,
                aprobada : false,
            },
        ],
    },
    {
        id : 3,
        nombre : "Bulma",
        imagenPerfil : "img/profile-pics/bulma.jpg",
        coronas : 1,
        vidas : 6,
        resultados : [
            {
                category : 1,
                correctas : 2,
                incorrectas : 3,
                aprobada : false,
            },
            {
                category : 2,
                correctas : 4,
                incorrectas : 1,
                aprobada : true, 
            },
            {
                category : 3,
                correctas : 5,
                incorrectas : 0,
                aprobada : true,
            },
        ],
    },
    {
        id : 4,
        nombre : "Piccolo",
        imagenPerfil : "img/profile-pics/picoro.jpg",
        coronas : 2,
        vidas : 5,
        resultados : [
            {
                category : 1,
                correctas : 3,
                incorrectas : 2,
                aprobada : false,
            },
            {
                category : 2,
                correctas : 5,
                incorrectas : 0,
                aprobada : true, 
            },
            {
                category : 3,
                correctas : 3,
                incorrectas : 1,
                aprobada : true,
            },
        ],
    },
    {
        id : 5,
        nombre : "Krillin",
        imagenPerfil : "img/profile-pics/krilin.jpg",
        coronas : 3,
        vidas : 4,
        resultados : [
            {
                category : 1,
                correctas : 5,
                incorrectas : 0,
                aprobada : true,
            },
            {
                category : 2,
                correctas : 2,
                incorrectas : 3,
                aprobada : false, 
            },
            {
                category : 3,
                correctas : 4,
                incorrectas : 1,
                aprobada : false,
            },
        ],
    },
    {
        id : 6,
        nombre : "Trunks",
        imagenPerfil : "img/profile-pics/trunks.jpg",
        coronas : 1,
        vidas : 6,
        resultados : [
            {
                category : 1,
                correctas : 2,
                incorrectas : 3,
                aprobada : false,
            },
            {
                category : 2,
                correctas : 4,
                incorrectas : 1,
                aprobada : true, 
            },
            {
                category : 3,
                correctas : 5,
                incorrectas : 0,
                aprobada : true,
            },
        ],
    },
    {
        id : 7,
        nombre : "Frieza",
        imagenPerfil : "img/profile-pics/freezer.jpg",
        coronas : 2,
        vidas : 5,
        resultados : [
            {
                category : 1,
                correctas : 3,
                incorrectas : 2,
                aprobada : false,
            },
            {
                category : 2,
                correctas : 5,
                incorrectas : 0,
                aprobada : true, 
            },
            {
                category : 3,
                correctas : 4,
                incorrectas : 1,
                aprobada : false,
            },
        ],
    },
    {
        id : 8,
        nombre : "Cell",
        imagenPerfil : "img/profile-pics/cell.jpg",
        coronas : 3,
        vidas : 4,
        resultados : [
            {
                category : 1,
                correctas : 5,
                incorrectas : 0,
                aprobada : true,
            },
            {
                category : 2,
                correctas : 2,
                incorrectas : 3,
                aprobada : false, 
            },
            {
                category : 3,
                correctas : 4,
                incorrectas : 1,
                aprobada : false,
            },
        ],
    },
    {
        id : 9,
        nombre : "Majin Buu",
        imagenPerfil : "img/profile-pics/majinboo.jpg",
        coronas : 1,
        vidas : 6,
        resultados : [
            {
                category : 1,
                correctas : 2,
                incorrectas : 3,
                aprobada : false,
            },
            {
                category : 2,
                correctas : 4,
                incorrectas : 1,
                aprobada : true, 
            },
            {
                category : 3,
                correctas : 5,
                incorrectas : 0,
                aprobada : true,
            },
        ],
    },
]

var categorias = [
  {
    id: 1,
    nombre: "Family",
    icono: "fa-solid fa-people-roof",
    color: "rgb(71, 239, 239)",
    preguntas: [
      {
        id: 1,
        palabra: "Hermana",
        respuestas: [
          {
            palabra: "Brother",
            correcta: false,
          },
          {
            palabra: "Mother",
            correcta: false,
          },
          {
            palabra: "Water",
            correcta: false,
          },
          {
            palabra: "Sister",
            correcta: true,
          },
        ],
      },
      {
        id: 2,
        palabra: "Familia",
        respuestas: [
          {
            palabra: "Family",
            correcta: true,
          },
          {
            palabra: "Mother",
            correcta: false,
          },
          {
            palabra: "Water",
            correcta: false,
          },
          {
            palabra: "Java",
            correcta: false,
          },
        ],
      },
      {
        id: 3,
        palabra: "Hijo",
        respuestas: [
          {
            palabra: "Son",
            correcta: true,
          },
          {
            palabra: "Mother",
            correcta: false,
          },
          {
            palabra: "Uncle",
            correcta: false,
          },
          {
            palabra: "Java",
            correcta: false,
          },
        ],
      },
      {
        id: 4,
        palabra: "Sobrina",
        respuestas: [
          {
            palabra: "Family",
            correcta: false,
          },
          {
            palabra: "Niece",
            correcta: true,
          },
          {
            palabra: "Water",
            correcta: false,
          },
          {
            palabra: "Java",
            correcta: false,
          },
        ],
      },
    ],
  },
  {
    id: 2,
    nombre: "Animals",
    icono: "fa-solid fa-dog",
    color: "rgb(245, 10, 10)",
    preguntas: [
      {
        id: 1,
        palabra: "Perro",
        respuestas: [
          {
            palabra: "Dog",
            correcta: true,
          },
          {
            palabra: "Cat",
            correcta: false,
          },
          {
            palabra: "Fish",
            correcta: false,
          },
          {
            palabra: "Bird",
            correcta: false,
          },
        ],
      },
      {
        id: 2,
        palabra: "Gato",
        respuestas: [
          {
            palabra: "Dog",
            correcta: false,
          },
          {
            palabra: "Cat",
            correcta: true,
          },
          {
            palabra: "Fish",
            correcta: false,
          },
          {
            palabra: "Bird",
            correcta: false,
          },
        ],
      },
    ],
  },
  {
    id: 3,
    nombre: "Food",
    icono: "fa-solid fa-utensils",
    color: "#7BF2A0",
    preguntas: [
      {
        id: 1,
        palabra: "Comida",
        respuestas: [
          {
            palabra: "Food",
            correcta: true,
          },
          {
            palabra: "Drink",
            correcta: false,
          },
          {
            palabra: "Water",
            correcta: false,
          },
          {
            palabra: "Coffee",
            correcta: false,
          },
        ],
      },
      {
        id: 2,
        palabra: "Agua",
        respuestas: [
          {
            palabra: "Food",
            correcta: false,
          },
          {
            palabra: "Drink",
            correcta: false,
          },
          {
            palabra: "Water",
            correcta: true,
          },
          {
            palabra: "Coffee",
            correcta: false,
          },
        ],
      },
    ],
  },
  {
    id: 4,
    nombre: "Colors",
    icono: "fa-solid fa-palette",
    color: "#7B8FF2",
    preguntas: [
      {
        id: 1,
        palabra: "Rojo",
        respuestas: [
          {
            palabra: "Red",
            correcta: true,
          },
          {
            palabra: "Blue",
            correcta: false,
          },
          {
            palabra: "Green",
            correcta: false,
          },
          {
            palabra: "Yellow",
            correcta: false,
          },
        ],
      },
      {
        id: 2,
        palabra: "Azul",
        respuestas: [
          {
            palabra: "Red",
            correcta: false,
          },
          {
            palabra: "Blue",
            correcta: true,
          },
          {
            palabra: "Green",
            correcta: false,
          },
          {
            palabra: "Yellow",
            correcta: false,
          },
        ],
      },
    ],
  },
    {
        id: 5,
        nombre: "Numbers",
        icono: "fa-solid fa-calculator",
        color: "#F27BF2",
        preguntas: [
        {
            id: 1,
            palabra: "Uno",
            respuestas: [
            {
                palabra: "One",
                correcta: true,
            },
            {
                palabra: "Two",
                correcta: false,
            },
            {
                palabra: "Three",
                correcta: false,
            },
            {
                palabra: "Four",
                correcta: false,
            },
            ],
        },
        {
            id: 2,
            palabra: "Dos",
            respuestas: [
            {
                palabra: "One",
                correcta: false,
            },
            {
                palabra: "Two",
                correcta: true,
            },
            {
                palabra: "Three",
                correcta: false,
            },
            {
                palabra: "Four",
                correcta: false,
            },
            ],
        },
        ],
    },
    {
        id: 6,
        nombre: "Days",
        icono: "fa-solid fa-calendar-day",
        color: "#F2A27B",
        preguntas: [
        {
            id: 1,
            palabra: "Lunes",
            respuestas: [
            {
                palabra: "Monday",
                correcta: true,
            },
            {
                palabra: "Tuesday",
                correcta: false,
            },
            {
                palabra: "Wednesday",
                correcta: false,
            },
            {
                palabra: "Thursday",
                correcta: false,
            },
            ],
        },
        {
            id: 2,
            palabra: "Martes",
            respuestas: [
            {
                palabra: "Monday",
                correcta: false,
            },
            {
                palabra: "Tuesday",
                correcta: true,
            },
            {
                palabra: "Wednesday",
                correcta: false,
            },
            {
                palabra: "Thursday",
                correcta: false,
            },
            ],
        },
        ],
    },
];

var categoriaAprobada= false;
var usuarioActual = null;
var Calificar = false;
var respuestasCorrectas = 0;
var respuestasIncorrectas = 0;
for (let i = 0; i<usuarios.length; i ++){
    const usuario = usuarios[i];
    const contenedorUsuarios = document.getElementById("galeria-usuarios");
    contenedorUsuarios.innerHTML += `<div class = "usuarios" onclick = "seleccionarUsuario('${usuario.imagenPerfil}', '${usuario.id}')">
                    <img src="${usuario.imagenPerfil}">
                    <p>${usuario.nombre}</p>
                </div>`;
}

for (let i = 0; i<categorias.length; i ++){
    const categoria = categorias[i];
    document.getElementById("category").innerHTML += `<div  class = "categoria" onclick = "seleccionarCategoria(${categoria.id}); mostrarListaPreguntas();">
                        <i id = "${categoria.id}" class="${categoria.icono}" style = "background-color:${categoria.color};"></i>
                    </div>`
}

const mostrarListaUsuarios  = () => {
    document.getElementById("section-bottom").classList.remove("hide");
    document.getElementById("container1").classList.add("hide");
    document.getElementById("questions").classList.add("hide");
}

const mostrarCategorias = () => {
    document.getElementById("section-bottom").classList.add("hide");
    document.getElementById("container1").classList.remove("hide");
    document.getElementById("questions").classList.add("hide");
}

const mostrarListaPreguntas = () => {
    document.getElementById("section-bottom").classList.add("hide");
    document.getElementById("container1").classList.add("hide");
    document.getElementById("questions").classList.remove("hide");
}

const seleccionarUsuario = (urlImagen, id) =>{
    document.querySelector("#profile img").setAttribute("src", urlImagen);
    mostrarCategorias();
    const usuarioSeleccionado = usuarios.find(u => u.id == id);
    usuarioActual = usuarioSeleccionado;
    marcarCategoriaAprobada();
    actualizarVidas();
    actualizarStreak();
    actualizarBadges();
    console.log("Usuario Seleccionado ", usuarioSeleccionado);

}
const marcarCategoriaAprobada = ()=>{
        categorias.forEach(cat => {
          document.getElementById(cat.id).classList.remove("aprobada");
        });
        usuarioActual.resultados.forEach(r=> {
        document.getElementById(r.category).classList.remove("aprobada");
        if (r.aprobada){
            document.getElementById(r.category).classList.add("aprobada");
        }
    });
}

const calificarRespuesta = (response,idRespuesta) => {
    if(Calificar){
      alert("Ya has seleccionado una respuesta. Siguiente");
      return;
    }
    document.getElementById(`answer-${idRespuesta}`).classList.remove("correct","incorrect");
    if(response){
      document.getElementById(`answer-${idRespuesta}`).classList.add("correct");
      respuestasCorrectas++;
      usuarioActual.vidas++;
      actualizarVidas();

    }else{
      document.getElementById(`answer-${idRespuesta}`).classList.add("incorrect"); 
      usuarioActual.vidas--;
      actualizarVidas();
      if(usuarioActual.vidas <= 0){
        mostrarCategorias();
        alert("Has perdido todas tus vidas. Selecciona otra categoría.");
        return;
      }
      respuestasIncorrectas++;
    }
    Calificar = true;
}


const seleccionarCategoria = (idCategoria) => {
    let count = 0;
    Calificar = false;
    respuestasCorrectas=0;
    respuestasIncorrectas=0;
    const categoriaSeleccionada = categorias.find(c => c.id == idCategoria);
    console.log("Categoria Seleccionada ", categoriaSeleccionada);
    const primeraPregunta = categoriaSeleccionada.preguntas[0];
    document.getElementById("contadorPregunta").innerHTML= `<div>
            ${primeraPregunta.id}/${categoriaSeleccionada.preguntas.length}
        </div>`
    document.getElementById("title-question").innerHTML = primeraPregunta.palabra;
    document.getElementById("quiz").innerHTML = '';
    document.getElementById("buttons").innerHTML = '';
    primeraPregunta.respuestas.forEach(r => {
        document.getElementById("quiz").innerHTML += `<div id="answer-${count}" class="answers" onclick="calificarRespuesta(${r.correcta},${count})">
                ${r.palabra}
            </div>`;
        count++;
    });
    document.getElementById("buttons").innerHTML += `<button class="button" onclick="mostrarCategorias()">
                Cancelar
            </button>
            <button class="button" onclick="continuarPregunta(${idCategoria},0)">
                Continuar
            </button>`;
}

const continuarPregunta = (idCategoria, preguntaIndex) => {
    if(!Calificar){
        alert("Debes seleccionar una respuesta antes de continuar.");
        return;
    }
    Calificar = false;
    let count = 0;
    const categoriaSeleccionada = categorias.find(c => c.id == idCategoria);
    const siguientePreguntaIndex = preguntaIndex + 1;
    let existeCategoriaAprobada = false;
    if(siguientePreguntaIndex >= categoriaSeleccionada.preguntas.length){
        alert("Has respondido todas las preguntas de esta categoría.");
        mostrarCategorias();
        usuarioActual.resultados.forEach(r =>{
          if(r.category == categoriaSeleccionada.id){
            r.correctas= respuestasCorrectas;
            r.incorrectas= respuestasIncorrectas;
            if(respuestasIncorrectas==0){
              r.aprobada=true;
              marcarCategoriaAprobada();
              usuarioActual.coronas++;
              actualizarStreak();
            }else { 
              r.aprobada=false;
            }
            existeCategoriaAprobada=true;
          }
        });
        if(!existeCategoriaAprobada){
          usuarioActual.resultados.push({
            category: categoriaSeleccionada.id,
            correctas: respuestasCorrectas,
            incorrectas: respuestasIncorrectas,
            aprobada: respuestasIncorrectas == 0? true : false
          });
          marcarCategoriaAprobada();
          usuarioActual.coronas++;
          actualizarStreak();
        }
        actualizarBadges();
        return;
    }
    const pregunta = categoriaSeleccionada.preguntas[siguientePreguntaIndex];
    document.getElementById("contadorPregunta").innerHTML= `<div>
            ${siguientePreguntaIndex+1}/${categoriaSeleccionada.preguntas.length}
        </div>`
    document.getElementById("title-question").innerHTML = pregunta.palabra;
    document.getElementById("quiz").innerHTML = '';
    pregunta.respuestas.forEach(r => {
        document.getElementById("quiz").innerHTML += `<div id="answer-${count}" class="answers" onclick="calificarRespuesta(${r.correcta},${count})">
                ${r.palabra}
            </div>`;
        count++;
    });
    document.getElementById("buttons").innerHTML = `<button class="button" onclick="mostrarCategorias()">
                Cancelar
            </button>
            <button class="button" onclick="continuarPregunta(${idCategoria},${siguientePreguntaIndex})">
                Continuar
            </button>`;
}

const actualizarVidas = () =>{
  document.getElementById("health").innerHTML = `<i class="fa-solid fa-heart"></i>
                    <span>
                        ${usuarioActual.vidas}
                    </span>`;
}

const actualizarStreak = () => {
  document.getElementById ("streak").innerHTML = `<i class="fa-solid fa-crown"></i>
                    <span>
                        ${usuarioActual.coronas}
                    </span>`;
}

const actualizarBadges =() =>{
  let aprobadas = 0;
  document.getElementById ("badges-container").innerHTML = '';
  usuarioActual.resultados.forEach(r => {
    if(r.aprobada){
      aprobadas++;
    }
  });
  if(aprobadas  == 6){
    document.getElementById ("badges-container").innerHTML = 'Leyenda del Idioma';
    document.getElementById ("badges-container").style.color = 'red';
  }
  else if(aprobadas >= 3){
    document.getElementById ("badges-container").innerHTML = 'Aprendiz del Idioma';
  }
}





