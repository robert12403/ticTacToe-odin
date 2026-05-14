let Gameboard = (function () {
    let board = [["", "", ""], ["", "", ""], ["", "", ""]]

    const showBoard = function () {
        console.log("--------")
        console.log(board[0])
        console.log(board[1])
        console.log(board[2])
    }

    const announceWinner = function () {
        console.log(`The winner is ${gameController.getCurrentTurn()}!!`)
    }
    return { board, showBoard, announceWinner }
})()

const Player = (name, symbol) => {
    return { name, symbol }
}

let PlayerOne = Player("Name1", "X");
let PlayerTwo = Player("Name2", "O");

let gameController = (function () {
    let selectRow = ""
    let selectCol = ""
    let finish = false
    let currentTurn = PlayerOne.symbol
    const switchTurn = function () {
        if (currentTurn === PlayerOne.symbol)
            currentTurn = PlayerTwo.symbol
        else currentTurn = PlayerOne.symbol
    }
    const selectRowCol = function () {
        selectRow = prompt(`${currentTurn}'s turn. Select row (0-2):`)
        selectCol = prompt(`${currentTurn}'s turn. Select column (0-2):`)
        Gameboard.board[selectRow][selectCol] = currentTurn
    }
    const checkWinner = function () {

        for (let i = 0; i <= 2; i++) {
            if (Gameboard.board[i][0] !== "" && Gameboard.board[i][0] === Gameboard.board[i][1] && Gameboard.board[i][1] === Gameboard.board[i][2]) {
                finish = true
                Gameboard.showBoard()
                Gameboard.announceWinner()
            }
            if (Gameboard.board[0][i] !== "" && Gameboard.board[0][i] === Gameboard.board[1][i] && Gameboard.board[1][i] === Gameboard.board[2][i]) {
                finish = true
                Gameboard.showBoard()
                Gameboard.announceWinner()
            }
        }

        if (Gameboard.board[0][0] !== "" && Gameboard.board[0][0] === Gameboard.board[1][1] && Gameboard.board[1][1] === Gameboard.board[2][2]) {
            finish = true
            Gameboard.showBoard()
            Gameboard.announceWinner()
        }

        if (Gameboard.board[0][2] !== "" && Gameboard.board[0][2] === Gameboard.board[1][1] && Gameboard.board[1][1] === Gameboard.board[2][0]) {
            finish = true
            Gameboard.showBoard()
            Gameboard.announceWinner()
        }

        if (!Gameboard.board.flat().includes("") && !finish) {
            finish = true
            Gameboard.showBoard()
            console.log("It's a draw.")
        }
    }
    const playGame = function () {
        while (finish === false) {
            Gameboard.showBoard()
            selectRowCol()
            checkWinner()
            if (finish === false)
                switchTurn()
        }
    }

    const getCurrentTurn = () => currentTurn

    return { getCurrentTurn, playGame }
})()




gameController.playGame()