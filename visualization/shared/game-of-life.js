"use strict";

function startGameOfLife({ title, rule }) {
  document.title = title;

  const canvas = document.getElementById("canvas");
  const ctx = canvas.getContext("2d");

  const side = 5;
  const gap = 1;
  const initialFill = 0.4;
  const relatedBoundaries = true;

  const AGE_COLORS = [
    "#00FF00", // green
    "#33FF00",
    "#66FF00",
    "#99FF00",
    "#CCFF00",
    "#FFFF00", // yellow
    "#FFCC00",
    "#FF9900",
    "#FF6600", // orange
  ];

  let fieldHeight;
  let fieldWidth;
  let field;
  let newField;
  let age;
  let step = 0;

  function countNeighbors(i, j) {
    let neighbors = 0;
    for (let di = -1; di <= 1; di++) {
      for (let dj = -1; dj <= 1; dj++) {
        if (di === 0 && dj === 0) continue;

        let ni = i + di;
        let nj = j + dj;
        if (relatedBoundaries) {
          ni = (ni + fieldHeight) % fieldHeight;
          nj = (nj + fieldWidth) % fieldWidth;
        } else if (ni < 0 || ni >= fieldHeight || nj < 0 || nj >= fieldWidth) {
          continue;
        }

        neighbors += field[ni][nj];
      }
    }
    return neighbors;
  }

  function initialization() {
    canvas.height =
      window.innerHeight - (window.innerHeight % (side + gap)) - gap;
    canvas.width = window.innerWidth - (window.innerWidth % (side + gap)) - gap;

    fieldHeight = (canvas.height + gap) / (side + gap);
    fieldWidth = (canvas.width + gap) / (side + gap);

    field = [];
    age = [];
    for (let i = 0; i < fieldHeight; i++) {
      field.push([]);
      age.push([]);
      for (let j = 0; j < fieldWidth; j++) {
        const alive = Math.random() <= initialFill ? 1 : 0;
        field[i].push(alive);
        age[i].push(alive ? 0 : undefined);
      }
    }
    newField = field.map((row) => row.slice());

    ctx.fillStyle = AGE_COLORS[0];
    for (let i = 0; i < fieldHeight; i++) {
      for (let j = 0; j < fieldWidth; j++) {
        if (field[i][j] === 1) {
          ctx.fillRect(j * (side + gap), i * (side + gap), side, side);
        }
      }
    }
  }

  function go() {
    for (let i = 0; i < fieldHeight; i++) {
      for (let j = 0; j < fieldWidth; j++) {
        newField[i][j] = rule(field[i][j], countNeighbors(i, j));
      }
    }

    for (let i = 0; i < fieldHeight; i++) {
      for (let j = 0; j < fieldWidth; j++) {
        if (field[i][j] === 0) {
          if (newField[i][j] === 1) age[i][j] = 0;
        } else if (newField[i][j] === 0) {
          age[i][j] = undefined;
        } else if (age[i][j] < AGE_COLORS.length - 1) {
          age[i][j]++;
        }
      }
    }

    field = newField.map((row) => row.slice());

    ctx.fillStyle = "#000000";
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    for (let i = 0; i < fieldHeight; i++) {
      for (let j = 0; j < fieldWidth; j++) {
        if (field[i][j] === 1) {
          ctx.fillStyle = AGE_COLORS[age[i][j]];
          ctx.fillRect(j * (side + gap), i * (side + gap), side, side);
        }
      }
    }

    step++;
    document.title = `${title}: step ${step}`;
  }

  initialization();
  setInterval(go, 50);
}
