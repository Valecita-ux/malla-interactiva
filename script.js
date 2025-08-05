const correlativas = {
  "algebra2": ["algebra1"],
  "analisis2": ["analisis1"],
  "intro-info": ["fundamentos"],
  "teologia": ["filosofia"],
  "estructuras": ["intro-info"],
  "arquitectura": ["intro-info"],
  // ...y así con todas
};


document.addEventListener("DOMContentLoaded", () => {
  const materias = document.querySelectorAll(".materia");

  const correlativas = {
    "algebra2": ["algebra1"],
    "analisis2": ["analisis1"],
    "intro-info": ["fundamentos"],
    "teologia": ["filosofia"],
    "estructuras": ["intro-info"],
    "arquitectura": ["intro-info"],
    "analisis3": ["analisis2"],
    "lenguajes1": ["intro-info"],
    "fisica2": ["fisica1"],
    "economia": ["algebra2"],
    "proba1": ["algebra2"],
    "calculo": ["analisis3"],
    "lenguajes2": ["lenguajes1"],
    "sistemas1": ["lenguajes1"],
    "intro-so": ["analisis2", "intro-info"],
    "fisica-aplicada": ["fisica2"],
    "proba2": ["proba1"],
    "economia2" : ["economia"],
    "redes1": ["arquitectura"],
    "sistemas2": ["sistemas1"],
    "sistemasop" : ["intro-so"],
    "doctrina": ["teologia"],
    "analisis-numerico": ["algebra2", "analisis2"],
    "lenguajes3": ["lenguajes2"],
    "bdd1": ["estructuras"],
    "proyectos1": ["sistemas1"],
    "lenguajes4": ["lenguajes3", "bdd1"],
    "bdd2": ["bdd1", "algebra2"],
    "proyectos2": ["proyectos1", "economia"],
    "higiene": ["quimica"],
    "ingenieria-software": ["sistemas2", "proyectos2"],
    "sistemas3": ["sistemas2", "proyectos2"],
    "redes2": ["redes1", "calculo"],
    "bdd3": ["bdd2"],
    "invo1": ["proba2", "analisis-numerico"],
    "dir-proyectos": ["sistemas2", "proyectos2"],
    "compiladores": ["lenguajes4"],
    "analisis-datos": ["bdd2", "proba2"],
    "invo2": ["invo1"],
    "modelos": ["invo2", "analisis-numerico"],
    "inteligencia": ["analisis-datos"],
    "auditoria": ["ingenieria-software"],
    "tecnicas-datos": ["analisis-datos"],
    "rrhh": ["dir-proyectos"],
    "legal": ["dir-proyectos"],
    "proyecto": ["ingenieria-software"],
    "seguridad": ["auditoria"],
    "estrategia": ["ingenieria-software", "analisis-datos"],
    "redes3": ["redes2"],
    "legislacion": ["legal"]
  };

  const materiasAprobadas = JSON.parse(localStorage.getItem("materiasAprobadas")) || [];

  function actualizarEstados() {
    materias.forEach(materia => {
      const id = materia.dataset.id;
      const requisitos = correlativas[id] || [];

      if (materiasAprobadas.includes(id)) {
        materia.classList.add("aprobada");
        materia.classList.remove("bloqueada", "desbloqueada");
        return;
      }

      const requisitosCumplidos = requisitos.every(req => materiasAprobadas.includes(req));

      if (requisitos.length === 0 || requisitosCumplidos) {
        materia.classList.remove("bloqueada");
        materia.classList.add("desbloqueada");
      } else {
        materia.classList.remove("desbloqueada");
        materia.classList.add("bloqueada");
      }
    });
  }

  actualizarEstados();

  materias.forEach(materia => {
    materia.addEventListener("click", () => {
      const id = materia.dataset.id;
      const requisitos = correlativas[id] || [];

      if (materia.classList.contains("bloqueada")) {
        alert("Para cursar esta materia debés aprobar las correlativas.");
        return;
      }

      materia.classList.toggle("aprobada");

      if (materia.classList.contains("aprobada")) {
        if (!materiasAprobadas.includes(id)) {
          materiasAprobadas.push(id);
        }
      } else {
        const index = materiasAprobadas.indexOf(id);
        if (index !== -1) {
          materiasAprobadas.splice(index, 1);
        }
      }

      localStorage.setItem("materiasAprobadas", JSON.stringify(materiasAprobadas));
      actualizarEstados();
      actualizarProgreso();
      

    });
  });
});

function actualizarProgreso() {
  const totalMaterias = document.querySelectorAll(".materia").length;
  const aprobadas = document.querySelectorAll(".materia.aprobada").length;

  const porcentaje = Math.round((aprobadas / totalMaterias) * 100);

  const barra = document.getElementById("barra-progreso");
  const texto = document.getElementById("porcentaje-progreso");

  barra.value = porcentaje;
  texto.textContent = `${porcentaje}%`;
}

// Mostrar/ocultar el menú de temas
const botonConfig = document.getElementById('boton-config');
const menuTemas = document.getElementById('menu-temas');

botonConfig.addEventListener('click', () => {
  menuTemas.classList.toggle('oculto');
});

// Cambiar el tema y guardarlo
document.querySelectorAll('.boton-tema').forEach(boton => {
  boton.addEventListener('click', () => {
    const tema = boton.getAttribute('data-theme');
    document.documentElement.setAttribute('data-theme', tema);
    localStorage.setItem('tema-actual', tema);
    menuTemas.classList.add('oculto'); // Ocultar menú luego de elegir
  });
});

// Aplicar el tema guardado al cargar la página
document.addEventListener('DOMContentLoaded', () => {
  const temaGuardado = localStorage.getItem('tema-actual');
  if (temaGuardado) {
    document.documentElement.setAttribute('data-theme', temaGuardado);
  }
});
