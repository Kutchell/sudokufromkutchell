const board = document.querySelector(".sudoku-board")
const numberButtons = document.querySelectorAll(".number-btn");
const puzzle = [
    5, 3, 0, 0, 7, 0, 0, 0, 0,
    6, 0, 0, 1, 9, 5, 0, 0, 0,
    0, 9, 8, 0, 0, 0, 0, 6, 0,
    8, 0, 0, 0, 6, 0, 0, 0, 3,
    4, 0, 0, 8, 0, 3, 0, 0, 1,
    7, 0, 0, 0, 2, 0, 0, 0, 6,
    0, 6, 0, 0, 0, 0, 2, 8, 0,
    0, 0, 0, 4, 1, 9, 0, 0, 5,
    0, 0, 0, 0, 8, 0, 0, 7, 9
];

let selectedCell = null;

for (let i = 0; i < 81; i++ ){
    const cell = document.createElement("div")
    cell.classList.add("cell");

    if (puzzle[i] !== 0) {
        cell.textContent = puzzle[i];
        cell.classList.add("fixed");
    }

    const row = Math.floor(i/9)
    const col = i % 9
    cell.dataset.row = row;
    cell.dataset.col = col;

    if (row === 2 || row === 5){
        cell.classList.add("thick-bottom")
    }

    if (col == 2 || col === 5){
        cell.classList.add("thick-right")
    }

    board.appendChild(cell);

    cell.addEventListener("click", function() {

        if (cell.classList.contains("fixed")) {
            return;
        }

        if (selectedCell !== null) {
            selectedCell.classList.remove("selected");
        }

        selectedCell = cell;
        cell.classList.add("selected");
    });
}


numberButtons.forEach(function(button) {

    document.addEventListener("keydown", function(event) {
        const value = event.key;

        if (selectedCell === null) {
            return;
        }

        if (value >= "1" && value <= "9") {
            selectedCell.textContent = value;
            validateBoard();
        } else if (value === "Backspace" || value === "Delete") {
            selectedCell.textContent = "";
        }
    });

    button.addEventListener("click", function() {
        const value = button.textContent.trim();

        if (selectedCell !== null) {
            if (value === "Delete") {
                selectedCell.textContent = "";
            } else {
                selectedCell.textContent = value;
            }

            validateBoard();
        }
    });
});


function checkConflict(cell, value) {
    const row = Number(cell.dataset.row);
    const col = Number(cell.dataset.col);

    const cells = document.querySelectorAll(".cell");
    let conflict = false;

    cells.forEach(function(otherCell) {
        if (otherCell === cell) {
            return;
        }

        const otherRow = Number(otherCell.dataset.row);
        const otherCol = Number(otherCell.dataset.col);
        const otherValue = otherCell.textContent.trim();

        if (otherValue === "") {
            return;
        }

        if (otherValue === value) {

            const sameRow = otherRow === row;
            const sameCol = otherCol === col;

            const sameBlock =
                Math.floor(otherRow / 3) === Math.floor(row / 3) &&
                Math.floor(otherCol / 3) === Math.floor(col / 3);

            if (sameRow || sameCol || sameBlock) {
                conflict = true;
            }
        }
    });

    return conflict;
}


function validateBoard() {
    const cells = document.querySelectorAll(".cell");

    cells.forEach(function(cell) {
        const value = cell.textContent.trim();

        if (value === "") {
            cell.classList.remove("error");
            return;
        }

        const hasConflict = checkConflict(cell, value);

        if (hasConflict) {
            cell.classList.add("error");
        } else {
            cell.classList.remove("error");
        }
    });
}