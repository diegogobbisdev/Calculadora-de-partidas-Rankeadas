# Calculadora de Partidas Rankeadas

## Descrição
Projeto desenvolvido para calcular o nível de ranqueamento de um jogador com base na quantidade de vitórias e derrotas.

## Conceitos Utilizados
- Variáveis
- Operadores
- Laços de repetição
- Estruturas de decisões
- Funções

## Como Usar
A função `calcularNivel()` recebe dois parâmetros:
- `vitorias`: número de vitórias do jogador
- `derrotas`: número de derrotas do jogador

```javascript
calcularNivel(vitorias, derrotas);
```

## Níveis de Ranqueamento
| Vitórias | Nível |
|----------|-------|
| < 10 | Ferro |
| 11-20 | Bronze |
| 21-50 | Prata |
| 51-80 | Ouro |
| 81-90 | Diamante |
| 91-100 | Lendário |
| ≥ 101 | Imortal |

## Saída
A função exibe uma mensagem com o saldo de vitórias e o nível do jogador:
```
O Herói tem de saldo de {saldoVitorias} está no nível de {nivel}
```

## Autor
Diego Gobbis Dev

## Licença
MIT
