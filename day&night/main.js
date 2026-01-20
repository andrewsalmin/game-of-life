"use strict";

document.title = "Day & Night";
let canvas = document.getElementById("canvas");
let ctx = canvas.getContext("2d");

let side = 5;
let gap = 1;

let fieldHeight;
let fieldWidth;

let field;
let newField;
let age;

let initialFill = 0.5;

let relatedBoundaries = true;

initialization();

setInterval(go, 50);

function initialization() {
  canvas.height =
    window.innerHeight - (window.innerHeight % (side + gap)) - gap;
  canvas.width = window.innerWidth - (window.innerWidth % (side + gap)) - gap;

  fieldHeight = (canvas.height + gap) / (side + gap);
  fieldWidth = (canvas.width + gap) / (side + gap);

  field = [];
  for (let i = 0; i < fieldHeight; i++) {
    field.push([]);
  }
  for (let i = 0; i < fieldHeight; i++) {
    for (let j = 0; j < fieldWidth; j++) {
      field[i].push();
    }
  }

  newField = [];
  for (let i = 0; i < fieldHeight; i++) {
    newField.push([]);
  }
  for (let i = 0; i < fieldHeight; i++) {
    for (let j = 0; j < fieldWidth; j++) {
      newField[i].push();
    }
  }

  age = [];
  for (let i = 0; i < fieldHeight; i++) {
    age.push([]);
  }
  for (let i = 0; i < fieldHeight; i++) {
    for (let j = 0; j < fieldWidth; j++) {
      age[i].push();
    }
  }

  // field determination
  for (let i = 0; i < fieldHeight; i++) {
    for (let j = 0; j < fieldWidth; j++) {
      if (Math.random() <= initialFill) {
        field[i][j] = 1;
      } else {
        field[i][j] = 0;
      }
    }
  }

  // age determination
  for (let i = 0; i < fieldHeight; i++) {
    for (let j = 0; j < fieldWidth; j++) {
      if (field[i][j] == 1) {
        age[i][j] = 0;
      }
    }
  }

  // field drawing
  ctx.fillStyle = "#00FF00";
  for (let i = 0; i < fieldHeight; i++) {
    for (let j = 0; j < fieldWidth; j++) {
      if (field[i][j] == 1) {
        ctx.fillRect(j * (side + gap), i * (side + gap), side, side);
      }
    }
  }
}

function go() {
  newField = field.map((row) => row.slice());

  for (let i = 0; i < fieldHeight; i++) {
    for (let j = 0; j < fieldWidth; j++) {
      let neighbors = 0;

      // up left
      if (i != 0 && j != 0 && field[i - 1][j - 1] == 1) {
        neighbors++;
      }

      // up
      if (i != 0 && field[i - 1][j] == 1) {
        neighbors++;
      }

      // up right
      if (i != 0 && j != fieldWidth - 1 && field[i - 1][j + 1] == 1) {
        neighbors++;
      }

      // left
      if (j != 0 && field[i][j - 1] == 1) {
        neighbors++;
      }

      // right
      if (j != fieldWidth - 1 && field[i][j + 1] == 1) {
        neighbors++;
      }

      // down left
      if (i != fieldHeight - 1 && j != 0 && field[i + 1][j - 1] == 1) {
        neighbors++;
      }

      // down
      if (i != fieldHeight - 1 && field[i + 1][j] == 1) {
        neighbors++;
      }

      // down right
      if (
        i != fieldHeight - 1 &&
        j != fieldWidth - 1 &&
        field[i + 1][j + 1] == 1
      ) {
        neighbors++;
      }

      if (relatedBoundaries) {
        // top row
        if (i == 0) {
          if (j == 0) {
            if (field[fieldHeight - 1][fieldWidth - 1] == 1) {
              neighbors++;
            }
          } else {
            if (field[fieldHeight - 1][j - 1] == 1) {
              neighbors++;
            }
          }

          if (field[fieldHeight - 1][j] == 1) {
            neighbors++;
          }

          if (j == fieldWidth - 1) {
            if (field[fieldHeight - 1][0] == 1) {
              neighbors++;
            }
          } else {
            if (field[fieldHeight - 1][j + 1] == 1) {
              neighbors++;
            }
          }
        }

        // left column
        if (j == 0) {
          if (i != 0) {
            if (field[i - 1][fieldWidth - 1] == 1) {
              neighbors++;
            }
          }

          if (field[i][fieldWidth - 1] == 1) {
            neighbors++;
          }

          if (i != fieldHeight - 1) {
            if (field[i + 1][fieldWidth - 1] == 1) {
              neighbors++;
            }
          }
        }

        // right column
        if (j == fieldWidth - 1) {
          if (i != 0) {
            if (field[i - 1][0] == 1) {
              neighbors++;
            }
          }

          if (field[i][0] == 1) {
            neighbors++;
          }

          if (i != fieldHeight - 1) {
            if (field[i + 1][0] == 1) {
              neighbors++;
            }
          }
        }

        // bottom row
        if (i == fieldHeight - 1) {
          if (j == 0) {
            if (field[0][fieldWidth - 1] == 1) {
              neighbors++;
            }
          } else {
            if (field[0][j - 1] == 1) {
              neighbors++;
            }
          }

          if (field[0][j] == 1) {
            neighbors++;
          }

          if (j == fieldWidth - 1) {
            if (field[0][0] == 1) {
              neighbors++;
            }
          } else {
            if (field[0][j + 1] == 1) {
              neighbors++;
            }
          }
        }
      }

      // day&night B3678/S34678
      if (field[i][j] == 0) {
        if (neighbors == 3 || neighbors >= 6) {
          newField[i][j] = 1;
        }
      } else {
        if (neighbors <= 2 || neighbors == 5) {
          newField[i][j] = 0;
        }
      }
    }
  }

  // age changing
  for (let i = 0; i < fieldHeight; i++) {
    for (let j = 0; j < fieldWidth; j++) {
      if (field[i][j] == 0) {
        if (newField[i][j] == 1) {
          age[i][j] = 0;
        }
      } else {
        if (newField[i][j] == 0) {
          age[i][j] = undefined;
        } else {
          if (age[i][j] < 8) {
            age[i][j]++;
          }
        }
      }
    }
  }

  for (let i = 0; i < fieldHeight; i++) {
    for (let j = 0; j < fieldWidth; j++) {
      field[i][j] = newField[i][j];
    }
  }

  // field removing
  ctx.fillStyle = "#000000";
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  // field drawing
  for (let i = 0; i < fieldHeight; i++) {
    for (let j = 0; j < fieldWidth; j++) {
      if (field[i][j] == 1) {
        switch (age[i][j]) {
          case 0:
            ctx.fillStyle = "#00FF00"; // green
            break;
          case 1:
            ctx.fillStyle = "#33FF00";
            break;
          case 2:
            ctx.fillStyle = "#66FF00";
            break;
          case 3:
            ctx.fillStyle = "#99FF00";
            break;
          case 4:
            ctx.fillStyle = "#CCFF00";
            break;
          case 5:
            ctx.fillStyle = "#FFFF00"; // yellow
            break;
          case 6:
            ctx.fillStyle = "#FFCC00";
            break;
          case 7:
            ctx.fillStyle = "#FF9900";
            break;
          case 8:
            ctx.fillStyle = "#FF6600"; // orange
            break;
        }
        ctx.fillRect(j * (side + gap), i * (side + gap), side, side);
      }
    }
  }

  currentFillCalculation();
}
