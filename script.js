let N = 0;
let board = [];

$("#createGrid").click(function () {
    N = parseInt($("#size").val());
    let root = Math.sqrt(N);

    $("#message").text("");

    if (!Number.isInteger(root)) {
        $("#message").text("Grid size must be a perfect square!");
        return;
    }

    createGrid(N);
});

function createGrid(n) {
    $("#gridContainer").empty();

    let table = $("<table></table>");
    board = Array.from({ length: n }, () => Array(n).fill(0));

    let root = Math.sqrt(n);

    for (let i = 0; i < n; i++) {
        let row = $("<tr></tr>");
        for (let j = 0; j < n; j++) {
            let cell = $("<td></td>");
            let input = $("<input>")
                .addClass("cell")
                .attr("type", "number")
                .attr("min", 1)
                .attr("max", n)
                .attr("data-row", i)
                .attr("data-col", j);

            if ((j + 1) % root === 0 && j !== n - 1)
                cell.addClass("subgrid-right");

            if ((i + 1) % root === 0 && i !== n - 1)
                cell.addClass("subgrid-bottom");

            cell.append(input);
            row.append(cell);
        }
        table.append(row);
    }

    $("#gridContainer").append(table);
}

$("#solve").click(function () {
    if (N === 0) return;

    if (!readInput()) {
        $("#message").text("Invalid input detected!");
        return;
    }

    if (solveSudoku()) {
        updateGrid();
        $("#message").text("Sudoku Solved!");
    } else {
        $("#message").text("No solution exists for this input!");
    }
});

$("#clear").click(function () {
    $("input.cell").val("");
    $("#message").text("");
});

function readInput() {
    for (let i = 0; i < N; i++) {
        for (let j = 0; j < N; j++) {
            let val = $(`input[data-row=${i}][data-col=${j}]`).val();
            board[i][j] = val === "" ? 0 : parseInt(val);

            if (board[i][j] !== 0 && !isSafe(i, j, board[i][j])) {
                board[i][j] = 0;
                return false;
            }
        }
    }
    return true;
}

function isSafe(row, col, num) {
    for (let x = 0; x < N; x++) {
        if (board[row][x] === num && x !== col) return false;
        if (board[x][col] === num && x !== row) return false;
    }

    let root = Math.sqrt(N);
    let startRow = row - row % root;
    let startCol = col - col % root;

    for (let i = 0; i < root; i++) {
        for (let j = 0; j < root; j++) {
            let r = startRow + i;
            let c = startCol + j;
            if (board[r][c] === num && (r !== row || c !== col))
                return false;
        }
    }
    return true;
}

function solveSudoku() {
    for (let row = 0; row < N; row++) {
        for (let col = 0; col < N; col++) {
            if (board[row][col] === 0) {
                for (let num = 1; num <= N; num++) {
                    if (isSafe(row, col, num)) {
                        board[row][col] = num;
                        if (solveSudoku()) return true;
                        board[row][col] = 0;
                    }
                }
                return false;
            }
        }
    }
    return true;
}

function updateGrid() {
    for (let i = 0; i < N; i++) {
        for (let j = 0; j < N; j++) {
            $(`input[data-row=${i}][data-col=${j}]`).val(board[i][j]);
        }
    }
}
