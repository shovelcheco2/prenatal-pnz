var DURACAO_GESTACAO_SEMANAS = 40;

function currentDateISO() {
  var currentDate = new Date();
  var year = currentDate.getFullYear();
  var month = (currentDate.getMonth() + 1).toString().padStart(2, "0");
  var day = currentDate.getDate().toString().padStart(2, "0");
  return year + "-" + month + "-" + day;
}

function trimestreDaUSG(semanas) {
  if (semanas < 14) return 1;
  if (semanas < 28) return 2;
  return 3;
}

function confiavel(diffDias, trimestre) {
  if (diffDias === 0) return true;
  if (trimestre === 1) return diffDias <= 7;
  if (trimestre === 2) return diffDias <= 14;
  if (trimestre === 3) return diffDias <= 21;
  return false;
}

function diasEntre(depois, antes) {
  return Math.floor((depois.getTime() - antes.getTime()) / (1000 * 60 * 60 * 24));
}

function limitarNumero(elemento, minimo, maximo) {
  elemento.addEventListener("input", function () {
    if (elemento.value.trim() === "") return;
    var numero = parseInt(elemento.value, 10);
    if (Number.isNaN(numero)) {
      elemento.value = "";
      return;
    }
    if (numero < minimo) elemento.value = String(minimo);
    if (numero > maximo) elemento.value = String(maximo);
  });
}

function atualizarTrimestreEConfiabilidade() {
  var dumVal = document.getElementById("date-input").value;
  var usgDateVal = document.getElementById("date-input2").value;
  var weeksVal = document.getElementById("weeks-input").value;
  var daysVal = document.getElementById("days-input").value;

  var boxDumEl = document.getElementById("resultado-dum-box");
  var boxUsgEl = document.getElementById("resultado-usg-box");
  var icone1 = document.getElementById("trimester-icon1");
  var icone2 = document.getElementById("trimester-icon2");
  var icone3 = document.getElementById("trimester-icon3");

  boxDumEl.classList.remove("resultado-box--confiavel", "resultado-box--dimmed");
  boxUsgEl.classList.remove("resultado-box--confiavel", "resultado-box--dimmed");
  icone1.classList.remove("active");
  icone2.classList.remove("active");
  icone3.classList.remove("active");

  var temDum = dumVal.trim() !== "";
  var temUsg = usgDateVal.trim() !== "" && (weeksVal.trim() !== "" || daysVal.trim() !== "");

  if (!temDum && !temUsg) return;

  var hoje = new Date();
  var trimestreFinal = null;

  if (temDum && temUsg) {
    var dumDate = new Date(dumVal);
    var usgDate = new Date(usgDateVal);
    var weeksAtExam = parseInt(weeksVal, 10) || 0;
    var daysAtExam = parseInt(daysVal, 10) || 0;

    var igDumDaysHoje = diasEntre(hoje, dumDate);
    var igUsgDaysNoExame = weeksAtExam * 7 + daysAtExam;
    var igUsgDaysHoje = igUsgDaysNoExame + diasEntre(hoje, usgDate);
    var diffDias = Math.abs(igDumDaysHoje - igUsgDaysHoje);

    var trimestreUsg = trimestreDaUSG(weeksAtExam);
    var ehConfiavel = confiavel(diffDias, trimestreUsg);

    if (ehConfiavel) {
      boxDumEl.classList.add("resultado-box--confiavel");
      boxUsgEl.classList.add("resultado-box--dimmed");
      trimestreFinal = trimestreDaUSG(Math.floor(igDumDaysHoje / 7));
    } else {
      boxUsgEl.classList.add("resultado-box--confiavel");
      boxDumEl.classList.add("resultado-box--dimmed");
      trimestreFinal = trimestreDaUSG(Math.floor(igUsgDaysHoje / 7));
    }
  } else if (temDum) {
    var dumDateSo = new Date(dumVal);
    trimestreFinal = trimestreDaUSG(Math.floor(diasEntre(hoje, dumDateSo) / 7));
  } else {
    var usgDateSo = new Date(usgDateVal);
    var weeksOnly = parseInt(weeksVal, 10) || 0;
    var daysOnly = parseInt(daysVal, 10) || 0;
    var igUsgDaysHojeSo = weeksOnly * 7 + daysOnly + diasEntre(hoje, usgDateSo);
    trimestreFinal = trimestreDaUSG(Math.floor(igUsgDaysHojeSo / 7));
  }

  if (trimestreFinal === 1) icone1.classList.add("active");
  else if (trimestreFinal === 2) icone2.classList.add("active");
  else if (trimestreFinal === 3) icone3.classList.add("active");

  var card = document.getElementById('trimestre-card');
  var placeholder = document.getElementById('trimestre-placeholder');

  if (!card || !placeholder) return;

  var trimestres = {
    1: { titulo: '1º trimestre', faixa: 'até 13 semanas e 6 dias', href: 'tri1.html' },
    2: { titulo: '2º trimestre', faixa: 'de 14 a 27 semanas e 6 dias', href: 'tri2.html' },
    3: { titulo: '3º trimestre', faixa: '28 semanas ou mais', href: 'tri3.html' }
  };

  if (trimestreFinal && trimestres[trimestreFinal]) {
    var t = trimestres[trimestreFinal];
    document.getElementById('trimestre-card-titulo').textContent = t.titulo;
    document.getElementById('trimestre-card-faixa').textContent = t.faixa;
    var cta = document.getElementById('trimestre-card-cta');
    if (cta) cta.href = t.href;
    card.hidden = false;
    placeholder.hidden = true;
  } else {
    card.hidden = true;
    placeholder.hidden = false;
  }
}

function calculateWeeksAndDays2() {
  var dateInputVal = document.getElementById("date-input2").value;
  var resultElement2 = document.getElementById("resultusg");

  if (dateInputVal.trim() === "") {
    resultElement2.innerHTML = "0 semanas e 0 dias";
    atualizarTrimestreEConfiabilidade();
    updateDppusg();
    return;
  }

  var enteredDate = new Date(dateInputVal);
  var currentDate = new Date();
  var timeDifference = currentDate.getTime() - enteredDate.getTime();

  if (timeDifference < 0) {
    var dateError = document.getElementById('date-error');
    if (dateError) {
      dateError.textContent = 'Data inválida (não pode ser futura)';
      dateError.hidden = false;
      setTimeout(function() { dateError.hidden = true; }, 3000);
    }
    return;
  }

  var weeksInput = document.getElementById("weeks-input").value;
  var daysInput = document.getElementById("days-input").value;

  if (weeksInput.trim() === '') {
    weeksInput = 0;
  }
  if (daysInput.trim() === '') {
    daysInput = 0;
  }

  var totalWeeks = parseInt(weeksInput) + Math.floor(timeDifference / (1000 * 60 * 60 * 24 * 7));
  var totalDays = parseInt(daysInput) + Math.floor((timeDifference % (1000 * 60 * 60 * 24 * 7)) / (1000 * 60 * 60 * 24));

  totalWeeks += Math.floor(totalDays / 7);
  totalDays = totalDays % 7;

  var weeksText = totalWeeks === 1 ? "semana" : "semanas";
  var daysText = totalDays === 1 ? "dia" : "dias";

  resultElement2.innerHTML = totalWeeks + " " + weeksText + " e " + totalDays + " " + daysText;

  atualizarTrimestreEConfiabilidade();
  updateDppusg();
}

function updateDppdum() {
  var resultElement = document.getElementById("result");
  var resultText = resultElement.textContent;
  var resultMatches = resultText.match(/(\d+) semana(s)? e (\d+) dia(s)?/);
  var resultWeeks = parseInt(resultMatches[1]);
  var resultDays = parseInt(resultMatches[3]);

  var calcResultWeeks = DURACAO_GESTACAO_SEMANAS - resultWeeks;
  var calcResultDays = 0 - resultDays;

  var currentDate = new Date();

  var dppdumDate = new Date(currentDate.getTime());
  dppdumDate.setDate(currentDate.getDate() + calcResultDays);
  dppdumDate.setMonth(
    currentDate.getMonth(),
    currentDate.getDate() + calcResultDays + calcResultWeeks * 7
  );

  var dppdumElement = document.getElementById("dppdum");
  dppdumElement.textContent = "D.P.P " + dppdumDate.toLocaleDateString();

  var dpp1Element = document.getElementById("dppdum");
  if (resultWeeks === 0 && resultDays === 0) {
    dpp1Element.style.display = "none";
  } else {
    dpp1Element.style.display = "";
  }
}

function updateDppusg() {
  var resultusgElement = document.getElementById("resultusg");
  var resultusgText = resultusgElement.textContent;
  var resultusgMatches = resultusgText.match(/(\d+) semana(s)? e (\d+) dia(s)?/);
  var resultusgWeeks = parseInt(resultusgMatches[1]);
  var resultusgDays = parseInt(resultusgMatches[3]);

  if (resultusgWeeks === 0 && resultusgDays === 0) {
    var dppusgElement = document.getElementById("dppusg");
    dppusgElement.style.display = "none";
  } else {
    var calcResultusgWeeks = DURACAO_GESTACAO_SEMANAS - resultusgWeeks;
    var calcResultusgDays = 0 - resultusgDays;

    var currentDate = new Date();

    var dppusgDate = new Date(currentDate.getTime());
    dppusgDate.setDate(currentDate.getDate() + calcResultusgDays);
    dppusgDate.setMonth(
      currentDate.getMonth(),
      currentDate.getDate() + calcResultusgDays + calcResultusgWeeks * 7
    );

    var dppusgElement = document.getElementById("dppusg");
    dppusgElement.style.display = "block";
    dppusgElement.textContent = "D.P.P " + dppusgDate.toLocaleDateString();
  }
}

function calculateWeeksAndDays() {
  var dateInputVal = document.getElementById("date-input").value;
  var resultElement = document.getElementById("result");

  if (dateInputVal.trim() === "") {
    resultElement.innerHTML = "0 semanas e 0 dias";
    atualizarTrimestreEConfiabilidade();
    updateDppdum();
    return;
  }

  var enteredDate = new Date(dateInputVal);
  var currentDate = new Date();
  var timeDifference = currentDate.getTime() - enteredDate.getTime();

  if (timeDifference < 0) {
    var dateError = document.getElementById('date-error');
    if (dateError) {
      dateError.textContent = 'Data inválida (não pode ser futura)';
      dateError.hidden = false;
      setTimeout(function() { dateError.hidden = true; }, 3000);
    }
    return;
  }

  var dateErrorOk = document.getElementById('date-error');
  if (dateErrorOk) dateErrorOk.hidden = true;

  var weeks = Math.floor(timeDifference / (1000 * 60 * 60 * 24 * 7));
  var days = Math.floor((timeDifference % (1000 * 60 * 60 * 24 * 7)) / (1000 * 60 * 60 * 24));

  var weeksText = weeks === 1 ? "semana" : "semanas";
  var daysText = days === 1 ? "dia" : "dias";

  resultElement.innerHTML = weeks + " " + weeksText + " e " + days + " " + daysText;

  atualizarTrimestreEConfiabilidade();
  updateDppdum();
}

document.addEventListener("DOMContentLoaded", function () {
  var dateInput = document.getElementById("date-input");
  var dateInput2 = document.getElementById("date-input2");
  var weeksInput = document.getElementById("weeks-input");
  var daysInput = document.getElementById("days-input");

  dateInput.max = currentDateISO();
  dateInput2.max = currentDateISO();

  limitarNumero(weeksInput, 0, 42);
  limitarNumero(daysInput, 0, 6);

  dateInput.addEventListener("input", calculateWeeksAndDays);
  dateInput.addEventListener("change", calculateWeeksAndDays);
  dateInput2.addEventListener("input", calculateWeeksAndDays2);
  dateInput2.addEventListener("change", calculateWeeksAndDays2);
  weeksInput.addEventListener("input", calculateWeeksAndDays2);
  weeksInput.addEventListener("change", calculateWeeksAndDays2);
  daysInput.addEventListener("input", calculateWeeksAndDays2);
  daysInput.addEventListener("change", calculateWeeksAndDays2);

  updateDppdum();
  updateDppusg();

  var resultElementDum = document.getElementById("result");
  var igdumdElement = document.getElementById("igdumd");
  var result = resultElementDum.textContent.trim();
  if (result !== "0 semanas e 0 dias") {
    igdumdElement.style.marginLeft = "20px";
  }
});
