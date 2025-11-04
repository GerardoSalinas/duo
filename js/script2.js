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

var contestada = false;
var usuarioActual = null;
var contadorPregunta = 0;
var respuestasCorrectas = 0;
var respuestasIncorrectas = 0;

const mostrarListaUsuarios = () => {
    document.getElementById("container1").classList.add("hide");
    document.getElementById("questions").classList.add("hide");
    document.getElementById("section-bottom").classList.remove("hide");
}

const mostrarCategorias = () => {
    document.getElementById("container1").classList.remove("hide");
    document.getElementById("questions").classList.add("hide");
    document.getElementById("section-bottom").classList.add("hide");
    contadorPregunta = 0;
    respuestasCorrectas=0;
    respuestasIncorrectas=0;
}

const mostrarPreguntas = () => {
    document.getElementById("container1").classList.add("hide");
    document.getElementById("questions").classList.remove("hide");
    document.getElementById("section-bottom").classList.add("hide");
}

usuarios.forEach(u => {
    document.getElementById("galeria-usuarios").innerHTML += `<div id="${u.id}" class = "usuarios" onclick="usuarioSeleccionado('${u.imagenPerfil}',${u.id})">
                    <img src="${u.imagenPerfil}" >
                    <p>${u.nombre}</p>
                </div>`
}) 

categorias.forEach(c => {
    document.getElementById("category").innerHTML += `<div class = "categoria" id="categoria-${c.id}">
                        <i class="${c.icono}" style = "background-color:${c.color};" onclick="renderizarPreguntas(${c.id})"></i>
                    </div>`
})

const usuarioSeleccionado = (imagen, idUsuario) => {
    document.getElementById("profile-img").setAttribute("src", imagen);
    mostrarCategorias();
    const usuarioSeleccionado = usuarios.find(u => u.id == idUsuario);
    usuarioActual = usuarioSeleccionado
    renderizarCoronas();
    renderizarVidas();
}

const renderizarPreguntas = (idCategoria) => {
    mostrarPreguntas();
    document.getElementById("quiz").innerHTML = " ";
    contestada = false;
    let categoria = categorias.find(c => c.id==idCategoria);

    if(contadorPregunta == categoria.preguntas.length){
        alert("Ya respondiste todas las preguntas");
        verificarCategoriaAprobada(idCategoria,categoria.preguntas.length);
        mostrarCategorias();
        
        return;
    }

    document.getElementById("title-question").innerHTML = `${categoria.preguntas[contadorPregunta].palabra}`;
        categoria.preguntas[contadorPregunta].respuestas.forEach(r => {
            document.getElementById("quiz").innerHTML += `
            <div class = "answers " onclick="calificarRespuesta(${r.correcta},this,${idCategoria})">${r.palabra}</div>`;
        })
    document.getElementById("contadorPregunta").innerHTML = `${contadorPregunta+1}/${categoria.preguntas.length}`
    contadorPregunta ++;
    document.getElementById("buttons").innerHTML = `<button class="button" onclick="mostrarCategorias()">
                Cancelar
            </button>
            <button class="button" onclick="renderizarPreguntas(${idCategoria})">
                Continuar
            </button>`;

}

const renderizarCoronas = () => {
  document.querySelector("#streak span").innerHTML = `${usuarioActual.coronas}`
}

const renderizarVidas = () => {
  if(usuarioActual.vidas > 0){
    document.querySelector("#health span").innerHTML = `${usuarioActual.vidas}`;
  }else{
    document.querySelector("#health span").innerHTML = "0";
  }
  
} 

const calificarRespuesta = (resultado,respuesta,idCategoria) => {
    if(contestada){
        alert ("Ya respondiste esta pregunta, por favor continua con la siguiente");
        return;
    }
    else if (resultado){
        respuesta.classList.add("correct");
        contestada = true;
        respuestasCorrectas++;
    }else{
        respuesta.classList.add("incorrect");
        contestada = true;
        respuestasIncorrectas++;
        usuarioActual.vidas--;
        renderizarVidas();
    }
}


const verificarCategoriaAprobada = (id, cantidadPreguntas) => {
  console.log(id);
  usuarioActual.resultados[id-1].correctas = respuestasCorrectas;
  usuarioActual.resultados[id-1].incorrectas = respuestasIncorrectas;

        if(respuestasCorrectas == cantidadPreguntas && respuestasIncorrectas == 0){
          usuarioActual.resultados[id-1].aprobada = true;
          document.querySelector(`#categoria-${id} i`).classList.add("aprobada");
        }

  

}