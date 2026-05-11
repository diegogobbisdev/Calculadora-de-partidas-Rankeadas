// Função que calcula o saldo e nível de ranqueamento
function calcularNivel(vitorias, derrotas) {
  // Calcula o saldo de vitórias
  const saldoVitorias = vitorias - derrotas;
  
  // Determina o nível baseado na quantidade de vitórias
  let nivel;
  
  if (vitorias < 10) {
    nivel = "Ferro";
  } else if (vitorias >= 11 && vitorias <= 20) {
    nivel = "Bronze";
  } else if (vitorias >= 21 && vitorias <= 50) {
    nivel = "Prata";
  } else if (vitorias >= 51 && vitorias <= 80) {
    nivel = "Ouro";
  } else if (vitorias >= 81 && vitorias <= 90) {
    nivel = "Diamante";
  } else if (vitorias >= 91 && vitorias <= 100) {
    nivel = "Lendário";
  } else if (vitorias >= 101) {
    nivel = "Imortal";
  }
  
  // Exibe o resultado
  console.log(`O Herói tem de saldo de ${saldoVitorias} está no nível de ${nivel}`);
  
  return {
    saldoVitorias: saldoVitorias,
    nivel: nivel
  };
}

// Exemplos de uso:
calcularNivel(10, 5);    // Ferro (saldo 5)
calcularNivel(15, 8);    // Bronze (saldo 7)
calcularNivel(30, 10);   // Prata (saldo 20)
calcularNivel(60, 15);   // Ouro (saldo 45)
calcularNivel(85, 20);   // Diamante (saldo 65)
calcularNivel(95, 10);   // Lendário (saldo 85)
calcularNivel(105, 5);   // Imortal (saldo 100)
