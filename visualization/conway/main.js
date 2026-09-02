"use strict";

startGameOfLife({
  title: "Conway",
  // B3/S23
  rule: (alive, neighbors) => {
    if (alive) return neighbors === 2 || neighbors === 3 ? 1 : 0;
    return neighbors === 3 ? 1 : 0;
  },
});
