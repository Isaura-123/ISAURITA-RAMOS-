const heroBtn = document.getElementById("hero-btn");
heroBtn.addEventListener("click", function () {
  alert("Gracias por visitar Ramos de rosas Tsaurita 👇");
});
const enviarBtn = document.getElementById("enviar-btn");
const estadoEnvio = document.getElementById("estado-envio");
enviarBtn.addEventListener("click", function () {
  estadoEnvio.textContent = "✅ En breve nos pondremos en contacto contigo para atender tu pedido";
});