"use strict";

startGameOfLife({
  title: "Day & Night",
  // B3678/S34678
  rule: (alive, neighbors) => {
    if (alive) return [3, 4, 6, 7, 8].includes(neighbors) ? 1 : 0;
    return [3, 6, 7, 8].includes(neighbors) ? 1 : 0;
  },
});
