const board = document.querySelector(".sudoku-board")

let selectedCell = null;

for (let i = 0; i < 81; i++ ){
    const cell = document.createElement("div")
    cell.classList.add("cell");

    const row = Math.floor(i/9)
    const col = i % 9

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