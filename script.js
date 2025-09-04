// Import Firebase modules (v9+)
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-app.js";
import { getDatabase, ref, push, onChildAdded } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-database.js";

// Configuração do Firebase
const firebaseConfig = {
    apiKey: "AIzaSyArzJBx1DY0eA4u4eJbRTrJE0snEoXpNE4",
    authDomain: "site-teste-backend.firebaseapp.com",
    databaseURL: "https://site-teste-backend-default-rtdb.firebaseio.com/",
    projectId: "site-teste-backend",
    storageBucket: "site-teste-backend.firebasestorage.app",
    messagingSenderId: "684579388711",
    appId: "1:684579388711:web:d15026360d1f73344cfd02"
};

// Inicializa Firebase
const app = initializeApp(firebaseConfig);
const db = getDatabase(app);
const mensagensRef = ref(db, "mensagens");

// Variável para guardar nome do usuário
let usuario = "";

// Entrar no chat
function entrarChat() {
    const nome = document.getElementById("nomeInput").value.trim();
    if (nome !== "") {
        usuario = nome;
        document.getElementById("usuarioNome").textContent = usuario;
        document.getElementById("login").style.display = "none";
        document.getElementById("chat").style.display = "block";
        // Foca no campo de mensagem após entrar
        document.getElementById("msgInput").focus();
    } else {
        alert("Por favor, digite seu nome!");
    }
}
  
// Enviar mensagem
function enviarMsg() {
    const msg = document.getElementById("msgInput").value.trim();
    if (msg !== "" && usuario !== "") {
        push(mensagensRef, {
            nome: usuario,
            texto: msg,
            timestamp: Date.now()
        }).catch(error => {
            console.error("Erro ao enviar mensagem:", error);
            alert("Erro ao enviar mensagem. Tente novamente.");
        });
        document.getElementById("msgInput").value = "";
    } else if (msg === "") {
        alert("Digite uma mensagem!");
    }
}
  
// Torna as funções globais para o HTML
window.entrarChat = entrarChat;
window.enviarMsg = enviarMsg;

// Escutar novas mensagens em tempo real
onChildAdded(mensagensRef, (snapshot) => {
    const data = snapshot.val();
    const li = document.createElement("li");
    li.innerHTML = `<span class="nome">${data.nome}:</span> ${data.texto}`;
    document.getElementById("listaMsgs").appendChild(li);
    
    // Auto-scroll para a última mensagem
    const listaMsgs = document.getElementById("listaMsgs");
    listaMsgs.scrollTop = listaMsgs.scrollHeight;
});
  