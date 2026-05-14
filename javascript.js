let Display = (function () {
    const displayBoard = function (array) {
        const squares = document.querySelectorAll(".square");
        const flatBoard = array.flat();
        squares.forEach((square, index) => {
            square.textContent = flatBoard[index];
        });
    }
    const displayText = function (message) {
        document.querySelector("#text").textContent = message
    }
    return { displayText, displayBoard }
})()

let Gameboard = (function () {
    let board = [["", "", ""], ["", "", ""], ["", "", ""]]

    const announceWinner = function () {
        Display.displayText(`The winner is ${gameController.getCurrentTurnSymbol()} (${gameController.getCurrentTurnName()})!!`)
    }

    const reset = () => {
        for (let i = 0; i < 3; i++) {
            for (let j = 0; j < 3; j++) {
                board[i][j] = "";
            }
        }
    };

    return { board, announceWinner, reset }
})()

const Player = (name, symbol) => {
    return { name, symbol }
}

let PlayerOne = Player("Name1", "X");
let PlayerTwo = Player("Name2", "O");

let gameController = (function () {
    let finish = false
    let currentTurn = PlayerOne
    const switchTurn = function () {
        if (currentTurn === PlayerOne)
            currentTurn = PlayerTwo
        else currentTurn = PlayerOne
    }

    const checkWinner = function () {

        for (let i = 0; i <= 2; i++) {
            if (Gameboard.board[i][0] !== "" && Gameboard.board[i][0] === Gameboard.board[i][1] && Gameboard.board[i][1] === Gameboard.board[i][2]) {
                finish = true
                Gameboard.announceWinner()
            }
            if (Gameboard.board[0][i] !== "" && Gameboard.board[0][i] === Gameboard.board[1][i] && Gameboard.board[1][i] === Gameboard.board[2][i]) {
                finish = true
                Gameboard.announceWinner()
            }
        }

        if (Gameboard.board[0][0] !== "" && Gameboard.board[0][0] === Gameboard.board[1][1] && Gameboard.board[1][1] === Gameboard.board[2][2]) {
            finish = true
            Gameboard.announceWinner()
        }

        if (Gameboard.board[0][2] !== "" && Gameboard.board[0][2] === Gameboard.board[1][1] && Gameboard.board[1][1] === Gameboard.board[2][0]) {
            finish = true
            Gameboard.announceWinner()
        }

        if (!Gameboard.board.flat().includes("") && !finish) {
            finish = true
            Display.displayText("It's a draw.")
        }
    }

    const handleTurn = function (row, col) {
        if (finish || Gameboard.board[row][col] !== "") return;
        Gameboard.board[row][col] = currentTurn.symbol
        Display.displayBoard(Gameboard.board)
        checkWinner()
        if (!finish) {
            switchTurn();
            Display.displayText(`${currentTurn.symbol}'s turn (${currentTurn.name})`);
        }
    }

    const resetGame = () => {
        finish = false;
        currentTurn = PlayerOne;
        Gameboard.reset();
        Display.displayBoard(Gameboard.board);
        Display.displayText(`${currentTurn.symbol}'s turn (${currentTurn.name})`);
    };

    const getCurrentTurnSymbol = () => currentTurn.symbol
    const getCurrentTurnName = () => currentTurn.name

    return { getCurrentTurnSymbol, getCurrentTurnName, handleTurn, resetGame }
})()

const squares = document.querySelectorAll(".square")

squares.forEach((square) => {
    square.addEventListener("click", (e) => {
        const row = e.target.dataset.row;
        const col = e.target.dataset.col;
        gameController.handleTurn(row, col);
    })
})

const restart = document.querySelector("#restartBtn")
restart.addEventListener("click", () => {
    gameController.resetGame();
})

PlayerOne.name = prompt("Player 1 name:")
PlayerTwo.name = prompt("Player 2 name:")
Display.displayText(`${gameController.getCurrentTurnSymbol()}'s turn (${gameController.getCurrentTurnName()})`);