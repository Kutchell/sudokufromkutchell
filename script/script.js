const board = document.querySelector(".sudoku-board")
const numberButtons = document.querySelectorAll(".number-btn");

let selectedCell = null;

for (let i = 0; i < 81; i++ ){
    const cell = document.createElement("div")
    cell.classList.add("cell");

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
        if (selectedCell !== null) {
            selectedCell.classList.remove("selected");
        }

        selectedCell = cell;
        cell.classList.add("selected");
    });
}


numberButtons.forEach(function(button) {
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