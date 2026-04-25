let playerX = "";
let playerO = "";
let turn = "";
const reset = document.getElementById("btnReset");
const menu = document.getElementById("menuRegisterGaming");
const menuGaming = document.querySelectorAll(".cell");
let registered = false; // nao teve registro ainda de players para partida
let startingPlayer = "X";
let powerPlayerX = 0;
let powerPlayerO = 0;
let powerDraw = 0;

// limpar menu register
const clearMenuRegister = function () {
  menu.innerHTML = "";
};

//limpa jogo da velha (apos result)

const clearGaming = function () {
  menuGaming.forEach(function (cell) {
    cell.innerText = "";
  });

  // altenar quem comeca a partida
  if (startingPlayer === "X") {
    turn = playerX;
    startingPlayer = "O";
  } else {
    turn = playerO;
    startingPlayer = "X";
  }
  document.getElementById("turnText").innerText = `Vez de ${turn}`;
};

//declaring winner
const checkWinner = function () {
  const cells = document.querySelectorAll(".cell");
  //transforma a variavel cell em array e pega o valor de Text dela!
  const cellsText = Array.from(cells).map(function (cell) {
    return cell.innerText;
  });
  // combinacoes vencedoras!!
  const combinations = [
    [0, 1, 2], // linha 1
    [3, 4, 5], // linha 2
    [6, 7, 8], // linha 3
    [0, 3, 6], // coluna 1
    [1, 4, 7], // coluna 2
    [2, 5, 8], // coluna 3
    [0, 4, 8], // diagonal
    [2, 4, 6], // diagonal
  ];

  // verifica se alguma combinacao acima venceu
  for (const combo of combinations) {
    const [a, b, c] = combo;
    console.log(combo);
    if (
      cellsText[a] !== "" &&
      cellsText[a] === cellsText[b] &&
      cellsText[a] === cellsText[c]
    ) {
      return cellsText[a];
    }
  }

  //verifica empate
  if (
    Array.from(cells).every(function (cell) {
      return cell.innerText !== "";
    })
  ) {
    return "draw"; // empate
  }
  return null; // jogo ainda nao terminou
};

//Require registration before playing + turno X - O
document.querySelectorAll(".cell").forEach(function (cellBtn) {
  cellBtn.addEventListener("click", function () {
    if (registered === false) {
      window.alert("Clique em nova partida antes de jogar!");
      return;
    }

    if (cellBtn.innerText !== "") return; // célula já marcada, ignora ( evitar duplicadade de marcacao!)

    if (turn === playerX) {
      document.getElementById("turnText").innerText = `Vez de ${playerO}`; // próximo jogador
      cellBtn.innerText = "X";
      turn = playerO; // passa a vez
    } else {
      document.getElementById("turnText").innerText = `Vez de ${playerX}`; // próximo jogador
      cellBtn.innerText = "O";
      turn = playerX; // passa a vez
    }

    // chama checkwinner apos cada jogada

    const result = checkWinner();

    if (result === "X") {
      setTimeout(function () {
        window.alert(`${playerX} venceu!`);
        powerPlayerX += 1;
        updateScore();
        clearGaming();
      }, 100);
    } else if (result === "O") {
      setTimeout(function () {
        window.alert(`${playerO} venceu!`);
        powerPlayerO += 1;
        updateScore();
        clearGaming();
      }, 100);
    } else if (result === "draw") {
      setTimeout(function () {
        window.alert(`A partida empatou!`);
        powerDraw += 1;
        updateScore();
        clearGaming();
      }, 100);
    }
  });
});

//score

const updateScore = function () {
  //playerX
  document.getElementById("score-x").innerText = `${powerPlayerX}`;

  //playerO
  document.getElementById("score-o").innerText = `${powerPlayerO}`;

  //draw
  document.getElementById("score-draw").innerText = `${powerDraw}`;

  winner(); // verificar se alguem ganhou!!
};

reset.addEventListener("click", function () {
  //caso foi feito algum registro, nao sera permitido um novo registro
  if (registered === true) {
    window.alert(
      "Ixi...está rolando uma partida no momento, nao é possivel comecar uma nova partida",
    );
    return;
  }

  const inputX = document.createElement("input");
  inputX.type = "text";
  inputX.placeholder = "Nome jogador X";

  const inputO = document.createElement("input");
  inputO.type = "text";
  inputO.placeholder = "Nome jogador O";

  const btnRegister = document.createElement("button");
  btnRegister.innerText = "Enviar";

  btnRegister.onclick = function () {
    if (!inputX.value || !inputO.value) {
      window.alert("Preencha o campo de nome e tente novamente!");
    } else {
      playerX = inputX.value;
      playerO = inputO.value;
      console.log(`X:${playerX} - O:${playerO}`);

      turn = playerX; // setar quem vai comecar!!

      document.getElementById("playerX").innerText = `${playerX} SERÁ (X)`;
      document.getElementById("playerO").innerText = `${playerO} SERÁ (O)`;
      document.getElementById("turnText").innerText = `Vez de ${playerX}`; // setar quem vai comecar!!
      //-----
      registered = true;
      clearMenuRegister();
    }
  };

  menu.append(inputX, inputO, btnRegister);
});

const winner = function () {
  if (powerPlayerO === 3) {
    setTimeout(function () {
      window.alert(
        `O jogador ${playerO} foi vencedor, comece uma nova partida!`,
      );
      //resetar tudo!
      powerPlayerO = 0;
      powerPlayerX = 0;
      powerDraw = 0;
      registered = false
      updateScore();
      clearGaming();
    }, 150);
  } else if (powerPlayerX === 3) {
    setTimeout(function () {
      window.alert(
        `O jogador ${playerX} ganhou a partida, comece uma nova partida! `,
      );
      powerPlayerO = 0;
      powerPlayerX = 0;
      powerDraw = 0;
      registered = false
      updateScore();
      clearGaming();
    }, 150);
  } else if (powerDraw === 2) {
    setTimeout(function () {
      window.alert("A partida terminou em empate, comece uma nova partida!");
      powerPlayerO = 0;
      powerPlayerX = 0;
      powerDraw = 0;
      registered= false
      updateScore();
      clearGaming();
    }, 150);
  }
};
