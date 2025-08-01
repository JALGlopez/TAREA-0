function enviarDatos() {
  const nombres = document.getElementById("nombres").value;
  const apellidos = document.getElementById("apellidos").value;
  const telefono = document.getElementById("telefono").value;
  const correo = document.getElementById("correo").value;
  const fecha = document.getElementById("fecha").value;
  const mensaje = document.getElementById("mensaje").value;

  alert(
    `Datos Ingresados:\n\n` +
    `Nombres: ${nombres}\n` +
    `Apellidos: ${apellidos}\n` +
    `Teléfono: ${telefono}\n` +
    `Correo: ${correo}\n` +
    `Fecha de Nacimiento: ${fecha}\n` +
    `Mensaje: ${mensaje}`
  );
}
