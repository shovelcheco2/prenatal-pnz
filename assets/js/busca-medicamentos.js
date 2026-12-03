function filterMedicamentos() {
  var input = document.getElementById("search-input");
  var filter = input.value.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "");
  var medicamentos = document.getElementsByClassName("medicamento-item");

  for (var i = 0; i < medicamentos.length; i++) {
    var nome = medicamentos[i].getElementsByClassName("medicamento-nome")[0].textContent.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "");

    if (nome.indexOf(filter) > -1) {
      medicamentos[i].style.display = "";
    } else {
      medicamentos[i].style.display = "none";
    }
  }
}

document.addEventListener("DOMContentLoaded", function () {
  document.getElementById("search-input").addEventListener("input", filterMedicamentos);
});
