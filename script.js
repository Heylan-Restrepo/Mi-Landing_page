document.addEventListener("DOMContentLoaded", () => {
  // Código para el formulario de contacto
  const form = document.getElementById("contactForm");
  const formMessage = document.getElementById("formMessage");

  form.addEventListener("submit", function(e) {
    e.preventDefault();

    // Mostrar mensaje
    formMessage.textContent = "✅ ¡Mensaje enviado con éxito!";
    formMessage.style.display = "block";
    setTimeout(() => {
      formMessage.style.opacity = "1";
    }, 50);

    // Resetear campos
    form.reset();

    // Ocultar mensaje después de 3s con animación
    setTimeout(() => {
      formMessage.style.opacity = "0";
      setTimeout(() => {
        formMessage.style.display = "none";
      }, 500);
    }, 3000);
  });

  // Código para el año dinámico
  document.getElementById('year').textContent = new Date().getFullYear();
});