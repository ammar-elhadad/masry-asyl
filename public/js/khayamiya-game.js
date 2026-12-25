// =========================================
// لعبة: صمم خيامية بنفسك!
// لما تلون مربع، المربعات اللي قصاده تتلون كمان
// (زي المراية) فالرسمة تطلع حلوة زي الخيامية
// =========================================

let currentColor = "#A51C24";  // اللون اللي مختاره دلوقتي
const size = 8;                // اللوحة 8 × 8 مربعات

function pickColor(color) {
  currentColor = color;
}

function makeBoard() {
  let board = document.getElementById("board");
  board.innerHTML = "";

  for (let row = 0; row < size; row++) {
    for (let col = 0; col < size; col++) {
      let cell = document.createElement("div");
      cell.id = "cell-" + row + "-" + col;
      cell.onclick = function () {
        colorWithMirrors(row, col);
      };
      board.appendChild(cell);
    }
  }
}

// بتلون المربع و3 مربعات قصاده (يمين/شمال وفوق/تحت)
function colorWithMirrors(row, col) {
  let otherRow = size - 1 - row;
  let otherCol = size - 1 - col;
  paint(row, col);
  paint(row, otherCol);
  paint(otherRow, col);
  paint(otherRow, otherCol);
}

function paint(row, col) {
  document.getElementById("cell-" + row + "-" + col).style.background = currentColor;
}
