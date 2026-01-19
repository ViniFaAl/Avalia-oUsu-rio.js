import entradaDados from "readline-sync";
// Avaliação de Usuário em um Sistema de Pontuação

// Solicita a pontuação atual do usuário
let pontos = entradaDados.questionInt("Digite a pontuacao atual do usuario: ");

// Inicializa a variável para o nível do usuário
let nivel = "";

// Exibe o menu de ações disponíveis
console.log("\n=== Menu de ações ===");
console.log("1 - Ajudar outro jogador (+2 pontos)");
console.log("2 - Cometer falta leve (-1 ponto)");
console.log("3 - Cometer falta grave (-3 pontos)");
console.log("4 - Concluir desafio bônus (+1 ponto)");

// Solicita ao usuário que escolha uma ação
let acao = entradaDados.questionInt("Escolha uma acao de 1 ate 4: ");

// Processa a ação escolhida e atualiza a pontuação e o nível do usuário
switch (acao) {
  case 1: // Ajudar outro jogador
    pontos += 2;

    if (pontos >= 10) {
      nivel = "Usuário EXEMPLAR";
    } else {
      nivel = "Usuário COLABORATIVO";
    }
    break;

  case 2: // Cometer falta leve
    pontos--;

    if (pontos < 4) {
      nivel = "Usuário EM ALERTA";
    } else {
      nivel = "Usuário com advertência";
    }
    break;

  case 3: // Cometer falta grave
    pontos -= 3;

    if (pontos <= 0) {
      nivel = "Usuário SUSPENSO";
    } else {
      nivel = "Usuário penalizado";
    }
    break;

  case 4: // Concluir desafio bônus
    pontos++;

    if (pontos === 6) {
      nivel = "Bônus especial atingido";
    } else {
      nivel = "Desafio concluído";
    }
    break;

  default: // Ação inválida
    nivel = "Ação inválida";
    break;
}

// Garante que a pontuação não seja negativa
if (pontos < 0) {
  pontos = 0;
}

// Exibe o nível e a pontuação final do usuário
console.log("\nNível do usuário: " + nivel);
console.log("Pontuação final: " + pontos + " pontos");
