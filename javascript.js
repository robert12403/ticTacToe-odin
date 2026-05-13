let board = [["", "", ""], ["", "", ""], ["", "", ""]]

let finish = false

let currentTurn = "O"

function showBoard() {
    console.log("--------")
    console.log(board[0])
    console.log(board[1])
    console.log(board[2])
}

while (finish === false) {

    showBoard()

    if (currentTurn === "X")
        currentTurn = "O"
    else currentTurn = "X"

    let selectRow = prompt(`${currentTurn}'s turn. Select row (0-2):`)
    let selectCol = prompt(`${currentTurn}'s turn. Select column (0-2):`)

    board[selectRow][selectCol] = currentTurn;

    for (let i = 0; i <= 2; i++) {
        if (board[i][0] !== "" && board[i][0] === board[i][1] && board[i][1] === board[i][2]) {
            finish = true
            showBoard()
            console.log(`The winner is ${currentTurn}!!`)
        }
        if (board[0][i] !== "" && board[0][i] === board[1][i] && board[1][i] === board[2][i]) {
            finish = true
            showBoard()
            console.log(`The winner is ${currentTurn}!!`)
        }
    }

    if (board[0][0] !== "" && board[0][0] === board[1][1] && board[1][1] === board[2][2]) {
        finish = true
        showBoard()
        console.log(`The winner is ${currentTurn}!!`)
    }

    if (board[0][2] !== "" && board[0][2] === board[1][1] && board[1][1] === board[2][0]) {
        finish = true
        showBoard()
        console.log(`The winner is ${currentTurn}!!`)
    }

    if (!board.flat().includes("") && !finish) {
        finish = true
        showBoard()
        console.log("It's a draw.")
    }

}