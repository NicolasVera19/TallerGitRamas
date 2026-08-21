console.log("Portafolio cargado correctamente");
function resaltarMenuActivo() {
  console.log("Resaltando el enlace activo del menu");
}
document.addEventListener("DOMContentLoaded", resaltarMenuActivo);
let yaSaludo = false;
function saludarUnaVez() {
  if (!yaSaludo) { saludar(); yaSaludo = true; }
}