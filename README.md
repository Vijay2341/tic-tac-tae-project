# Tic Tac Toe Game

A classic, interactive Tic Tac Toe game built with HTML, CSS, and JavaScript. Play against a friend on the same device with an intuitive user interface.

---

## 📋 Table of Contents

- [Features](#features)
- [Game Rules](#game-rules)
- [Project Structure](#project-structure)
- [How to Play](#how-to-play)
- [File Descriptions](#file-descriptions)
- [Game Logic](#game-logic)
- [How to Run](#how-to-run)

---

## ✨ Features

- **Two-Player Gameplay**: Red (🔴) vs Blue (🔵)
- **3x3 Game Grid**: Classic Tic Tac Toe board
- **Automatic Win Detection**: Game automatically detects when a player wins
- **Draw Detection**: Game identifies when the board is full with no winner
- **Restart Button**: Reset the game to play again
- **Responsive Design**: Works on different screen sizes
- **Clean UI**: Simple and intuitive interface

---

## 🎮 Game Rules

1. The game is played on a 3x3 grid
2. Two players take turns: Red (🔴) goes first, then Blue (🔵)
3. Players click on empty cells to place their symbol
4. **Win Condition**: A player wins by getting 3 of their symbols in a row (horizontally, vertically, or diagonally)
5. **Draw**: If all 9 cells are filled and no player has 3 in a row, the game is a draw
6. Once a cell is clicked, it cannot be changed

---

## 📁 Project Structure

```
Tic Tac Toe project/
├── index.html      # Main game interface and structure
├── index.js        # Game logic and functionality
├── style.css       # Styling and layout
└── README.md       # This file (project documentation)
```

---

## 🎯 How to Play

1. **Open the Game**: Open `index.html` in a web browser
2. **First Player (Red)**: Click on any empty cell to place your 🔴 symbol
3. **Second Player (Blue)**: Click on an empty cell to place your 🔵 symbol
4. **Continue Taking Turns**: Players alternate until someone wins or the board is full
5. **Game Result**: 
   - If a player gets 3 in a row → **Player wins** (modal appears with winner)
   - If all cells are filled with no winner → **Draw** (modal appears with "Game-Draw")
6. **Restart**: Click the "Restart" button to play again

---

## 📄 File Descriptions

### **index.html** - Game Interface
- Contains the basic HTML structure of the game
- Defines the 3x3 grid with 9 cells (`.child` divs)
- Includes a modal (`.winner`) that displays the game result
- Links to `style.css` for styling and `index.js` for game logic

### **index.js** - Game Logic
- **Setup**: Gets all cells and adds click event listeners
- **handleclick()**: Main function that runs when a cell is clicked
  - Places the current player's symbol
  - Checks for a win
  - Checks for a draw
  - Switches to the other player's turn
- **checkwinner()**: Checks if the current player has won
- **checkdraw()**: Checks if the board is full (draw condition)
- **Restart Logic**: Reloads the page when restart button is clicked

### **style.css** - Game Styling
- **Grid Layout**: Uses CSS Grid to create the 3x3 board
- **Cell Styling**: Makes each cell a 100x100px square with borders
- **Border Optimization**: Removes outer borders to create clean grid lines
- **Modal Styling**: Styles the winner announcement with a semi-transparent overlay

---

## 🔧 Game Logic Explained

### **Game State**
- `CircleTurn`: A boolean that tracks whose turn it is (true = Red, false = Blue)
- `allcells`: Array of all 9 game board cells
- `winCondition`: Array of 8 arrays, each representing a winning combination (3 cells in a row)

### **Win Conditions** (8 possible ways to win)
```
Row Wins:          Column Wins:        Diagonal Wins:
[0,1,2]            [0,3,6]             [0,4,8]
[3,4,5]            [1,4,7]             [2,4,6]
[6,7,8]            [2,5,8]
```

### **Turn System**
1. Red (🔴) plays first when `CircleTurn = true`
2. After Red's move, `CircleTurn` switches to `false`
3. Blue (🔵) plays when `CircleTurn = false`
4. The system continues alternating until game ends

### **Win Detection Flow**
```
Player clicks cell
↓
Symbol placed (🔴 or 🔵)
↓
Check if this symbol is in any winning condition
↓
If YES → Display winner modal and stop game
If NO → Check if board is full
   ↓
   If full → Display draw modal and stop game
   If not full → Switch to other player's turn
```

---

## ▶️ How to Run

### Option 1: Direct Browser Open
1. Locate `index.html` in your file explorer
2. Double-click to open in your default web browser

### Option 2: Using a Local Server (Recommended)
1. Open a terminal in the project folder
2. Run a simple HTTP server (Python example):
   ```bash
   python -m http.server 8000
   ```
3. Open your browser and go to: `http://localhost:8000`

### Option 3: Using VS Code Live Server
1. Right-click on `index.html`
2. Select "Open with Live Server"

---

## 🎓 Learning Points

This project demonstrates:

- **DOM Manipulation**: Selecting and modifying HTML elements with JavaScript
- **Event Handling**: Listening for user clicks and responding
- **Game Logic**: Implementing win conditions and game state management
- **Array Methods**: Using `.some()`, `.every()`, and other array functions
- **CSS Grid**: Creating responsive layouts
- **Conditional Logic**: Using if/else statements for game flow
- **Function Organization**: Breaking code into logical, reusable functions

---

## 📝 Notes

- The game resets by reloading the page (simple but effective)
- All symbols are permanent once placed (no undo feature)
- The game prevents players from clicking the same cell twice through the simple approach of replacing content
- The UI updates in real-time as players make moves

---

## 🎉 Enjoy the Game!

Have fun playing Tic Tac Toe! This is a great starting point for learning web development basics.

---

**Created**: 2026  
**Type**: Educational Project  
**Technologies**: HTML, CSS, JavaScript
