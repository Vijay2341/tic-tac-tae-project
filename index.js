// =====================================================
// TIC TAC TOE GAME - JAVASCRIPT LOGIC
// =====================================================
// This file contains all game mechanics:
// - Cell click handling and player turns
// - Winner detection logic
// - Draw detection logic
// - Game restart functionality
// =====================================================

// Get all game board cells from the HTML
let allcells = document.querySelectorAll(".child")

// =====================================================
// EVENT LISTENERS - Set up click handlers for each cell
// =====================================================
// Loop through each cell and add a click event listener
// When a cell is clicked, the handleclick function is called
for (let cell of allcells){
    cell.addEventListener("click", (e) => {
        handleclick(e)
    })
}

// =====================================================
// GAME STATE - Track whose turn it is
// =====================================================
// true = Red circle's turn (🔴)
// false = Blue circle's turn (🔵)
let CircleTurn = true

// =====================================================
// MAIN GAME HANDLER - Process cell clicks
// =====================================================
// This function runs every time a player clicks on a cell
function handleclick(e){
    // Determine current player's symbol based on CircleTurn
    // If it's red's turn, place 🔴, otherwise place 🔵
    let turn = CircleTurn ? "🔴" : "🔵"
    
    // Add the symbol to the clicked cell
    e.target.innerHTML = turn
    
    // Check if the current player has won after their move
    if (checkwinner(turn)){
        // Show the winner modal
        document.querySelector(".winner").classList.add("show")
        // Display which player won
        document.querySelector(".winner-message").innerHTML = `${turn} won the game.`
    }
    // If not won, check if the game is a draw (all cells filled)
    else if (checkdraw()){
        // Show the draw result modal
        document.querySelector(".winner").classList.add("show")
        // Display draw message
        document.querySelector(".winner-message").innerHTML = `Game-Draw`
    }
    // If game is still ongoing, switch to the other player's turn
    else {
        CircleTurn = !CircleTurn
    }
}

// =====================================================
// WIN CONDITIONS - All possible ways to win
// =====================================================
// Each array represents three cells that form a winning line
// [0,1,2] = top row
// [3,4,5] = middle row
// [6,7,8] = bottom row
// [0,3,6] = left column
// [1,4,7] = middle column
// [2,5,8] = right column
// [0,4,8] = diagonal (top-left to bottom-right)
// [2,4,6] = diagonal (top-right to bottom-left)
let winCondition = [
    [0,1,2],
    [3,4,5],
    [6,7,8],
    [0,3,6],
    [1,4,7],
    [2,5,8],
    [0,4,8],
    [2,4,6]
]

// =====================================================
// WINNER CHECK - Determine if a player has won
// =====================================================
// Checks if the current player (identified by their symbol: 🔴 or 🔵)
// has filled all three cells in any winning line
function checkwinner(turn){
    // Check if any winning condition is met
    return winCondition.some((innerArray) => {
        // For each winning line, check if all three cells have the player's symbol
        return innerArray.every((cellIndex) => {
            return allcells[cellIndex].innerHTML == turn
        })
    })
}

// =====================================================
// CELLS ARRAY - Store all cells for draw checking
// =====================================================
// Create an array of all cells to easily check if board is full
let cells = []

for(let cell of allcells){
    cells.push(cell)
}

// =====================================================
// DRAW CHECK - Determine if game is a draw
// =====================================================
// A draw occurs when all cells are filled with symbols
// but no player has won
function checkdraw(){
    // Check if every cell contains either 🔴 or 🔵 (no empty cells)
    return cells.every((el) => {
        return el.innerHTML == "🔴" || el.innerHTML == "🔵"
    })
}

// =====================================================
// RESTART HANDLER - Reset game for new round
// =====================================================
// When the restart button is clicked, reload the page to start fresh
document.querySelector("#restart").addEventListener("click", () => {
    window.location.reload()
})