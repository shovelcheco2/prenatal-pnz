document.addEventListener("DOMContentLoaded", function () {
  var toggle = document.getElementById("modo-avancado-toggle");
  if (!toggle) return;
  toggle.addEventListener("change", function () {
    document.body.classList.toggle("modo-avancado", toggle.checked);
  });
});
