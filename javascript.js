let Gameboard = {
    board: [["", "", ""], ["", "", ""], ["", "", ""]],

    showBoard: function () {
        console.log("--------")
        console.log(this.board[0])
        console.log(this.board[1])
        console.log(this.board[2])
    },

    announceWinner: function () {
        console.log(`The winner is ${gameController.currentTurn}!!`)
    }

}

let PlayerOne = {
    name: "Name1",
    symbol: "X"
}

let PlayerTwo = {
    name: "Name2",
    symbol: "O"
}

let gameController = {
    selectRow: "",
    selectCol: "",
    finish: false,
    currentTurn: PlayerOne.symbol,
    switchTurn: function () {
        if (gameController.currentTurn === PlayerOne.symbol)
            gameController.currentTurn = PlayerTwo.symbol
        else gameController.currentTurn = PlayerOne.symbol
    },
    selectRowCol: function () {
        this.selectRow = prompt(`${this.currentTurn}'s turn. Select row (0-2):`)
        this.selectCol = prompt(`${this.currentTurn}'s turn. Select column (0-2):`)
        Gameboard.board[this.selectRow][this.selectCol] = this.currentTurn
    },
    checkWinner: function () {

        for (let i = 0; i <= 2; i++) {
            if (Gameboard.board[i][0] !== "" && Gameboard.board[i][0] === Gameboard.board[i][1] && Gameboard.board[i][1] === Gameboard.board[i][2]) {
                this.finish = true
                Gameboard.showBoard()
                Gameboard.announceWinner()
            }
            if (Gameboard.board[0][i] !== "" && Gameboard.board[0][i] === Gameboard.board[1][i] && Gameboard.board[1][i] === Gameboard.board[2][i]) {
                this.finish = true
                Gameboard.showBoard()
                Gameboard.announceWinner()
            }
        }

        if (Gameboard.board[0][0] !== "" && Gameboard.board[0][0] === Gameboard.board[1][1] && Gameboard.board[1][1] === Gameboard.board[2][2]) {
            this.finish = true
            Gameboard.showBoard()
            Gameboard.announceWinner()
        }

        if (Gameboard.board[0][2] !== "" && Gameboard.board[0][2] === Gameboard.board[1][1] && Gameboard.board[1][1] === Gameboard.board[2][0]) {
            this.finish = true
            Gameboard.showBoard()
            Gameboard.announceWinner()
        }

        if (!Gameboard.board.flat().includes("") && !this.finish) {
            this.finish = true
            Gameboard.showBoard()
            console.log("It's a draw.")
        }
    },
    playGame: function () {
        while (this.finish === false) {
            Gameboard.showBoard()
            this.selectRowCol()
            this.checkWinner()
            this.switchTurn()
        }
    }
}




gameController.playGame()