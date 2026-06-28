import { initializeApp } from "https://www.gstatic.com/firebasejs/12.1.0/firebase-app.js";

import {
  getAuth,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  onAuthStateChanged
} from "https://www.gstatic.com/firebasejs/12.1.0/firebase-auth.js";

import {
  getFirestore,
  collection,
  addDoc,
  getDocs,
  deleteDoc,
  doc,
  updateDoc
} from "https://www.gstatic.com/firebasejs/12.1.0/firebase-firestore.js";

// CONFIGURACIÓN FIREBASE
const firebaseConfig = {
  apiKey: "AIzaSyBrVTMkT8n4EGgTB4lcSqCYaTDX4y91VVY",
  authDomain: "cba-task-manager.firebaseapp.com",
  projectId: "cba-task-manager",
  storageBucket: "cba-task-manager.firebasestorage.app",
  messagingSenderId: "346661843288",
  appId: "1:346661843288:web:e5df7247b47e810cea352d",
  measurementId: "G-5C1JE5B5TP"
};

// INICIALIZAR FIREBASE
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);

// ELEMENTOS HTML
const email = document.getElementById("email");
const password = document.getElementById("password");

const authDiv = document.getElementById("auth");
const panel = document.getElementById("panel");

const btnCrearProyecto = document.getElementById("crearProyecto");
const listaProyectos = document.getElementById("listaProyectos");
const nombreProyecto = document.getElementById("nombreProyecto");

// REGISTRO
document.getElementById("btnRegister")
.addEventListener("click", async () => {

  try {

    await createUserWithEmailAndPassword(
      auth,
      email.value,
      password.value
    );

    alert("Usuario registrado correctamente");

  } catch(error){

    alert(error.code + " - " + error.message);
  }
});

// LOGIN
document.getElementById("btnLogin")
.addEventListener("click", async () => {

  try {

    await signInWithEmailAndPassword(
      auth,
      email.value,
      password.value
    );

    alert("Bienvenido");

  } catch(error){

    alert(error.code + " - " + error.message);
  }
});

// LOGOUT
document.getElementById("logout")
.addEventListener("click", async () => {

  await signOut(auth);
});

// CONTROL DE SESIÓN
onAuthStateChanged(auth, (user) => {

    if(user){

        authDiv.style.display = "none";
        panel.style.display = "block";

        cargarProyectos();
        cargarTareas();

    }else{

        authDiv.style.display = "block";
        panel.style.display = "none";

    }

});
// CREAR PROYECTO
document.getElementById("crearProyecto")
.addEventListener("click", async () => {

  const nombreProyecto =
    document.getElementById("nombreProyecto").value;

  if(nombreProyecto === ""){

    alert("Ingrese un nombre");
    return;
  }

 
});

// LISTAR PROYECTOS
async function cargarProyectos(){

  const lista =
    document.getElementById("listaProyectos");

  lista.innerHTML = "";

  const querySnapshot =
    await getDocs(
      collection(db, "CBA_Proyectos")
    );

  querySnapshot.forEach((proyecto) => {

    const li =
      document.createElement("li");

    li.innerHTML = `
      ${proyecto.data().nombre}

      <button class="editar">
        Editar
      </button>

      <button class="eliminar">
        Eliminar
      </button>
    `;

    lista.appendChild(li);

    // EDITAR PROYECTO
    li.querySelector(".editar")
    .addEventListener("click", async () => {

      const nuevoNombre = prompt(
        "Nuevo nombre del proyecto:",
        proyecto.data().nombre
      );

      if(!nuevoNombre) return;

      await updateDoc(
        doc(
          db,
          "CBA_Proyectos",
          proyecto.id
        ),
        {
          nombre: nuevoNombre
        }
      );

      cargarProyectos();
    });

    // ELIMINAR PROYECTO
    li.querySelector(".eliminar")
    .addEventListener("click", async () => {

      if(confirm("¿Desea eliminar este proyecto?")){
        await deleteDoc(
          doc(
            db,
            "CBA_Proyectos",
            proyecto.id
          )
        );
      }

      cargarProyectos();
    });

  });
}


// CREAR TAREA
document.getElementById("crearTarea")
.addEventListener("click", async () => {

  const titulo =
    document.getElementById("tituloTarea").value;

  const estado =
    document.getElementById("estadoTarea").value;

  if(titulo === ""){

    alert("Ingrese un título");
    return;
  }

  try{

    await addDoc(
      collection(db, "CBA_Tareas"),
      {
        titulo: titulo,
        estado: estado,
        fechaCreacion: new Date(),
        usuarioId: auth.currentUser.uid
      }
    );

    document.getElementById("tituloTarea").value = "";

    cargarTareas();

  }catch(error){

    alert(error.message);
  }

});

async function cargarTareas(){

  const lista =
    document.getElementById("listaTareas");

  lista.innerHTML = "";

  const querySnapshot =
    await getDocs(
      collection(db, "CBA_Tareas")
    );

  querySnapshot.forEach((tarea) => {

    const li =
      document.createElement("li");

    li.innerHTML = `
      ${tarea.data().titulo}
      - ${tarea.data().estado}
    `;

    lista.appendChild(li);

  });

}