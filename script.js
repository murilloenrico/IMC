function calcularIMC() {
    var altura = prompt("Digite sua altura em metros (ex: 1.75):");
    var peso = prompt("Digite seu peso em kg (ex: 70):");
  
    altura = parseFloat(altura);
    peso = parseFloat(peso);
  
    var resultado = document.getElementById("resultado");
  
    if (altura <= 0 || peso <= 0) {
      resultado.textContent = "Digite valores válidos.";
      return;
    }
  
    var imc = peso / (altura * altura);
    var classificacao = "";
  
    if (imc < 18.5) {
      classificacao = "Abaixo do peso";
    } else if (imc < 25) {
      classificacao = "Peso normal";
    } else if (imc < 30) {
      classificacao = "Sobrepeso";
    } else if (imc < 35) {
      classificacao = "Obesidade grau I";
    } else if (imc < 40) {
      classificacao = "Obesidade grau II";
    } else {
      classificacao = "Obesidade grau III";
    }
  
    resultado.textContent = "IMC: " + imc.toFixed(2) + " - " + classificacao;
  }
  