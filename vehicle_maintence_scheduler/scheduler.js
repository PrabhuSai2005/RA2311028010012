const Log = require("../logging-middleware/log");

// 0/1 Knapsack Algorithm
async function knapsack(vehicles, capacity) {
  await Log("backend", "info", "service", "Knapsack started");

  const n = vehicles.length;

  const dp = Array.from({ length: n + 1 }, () =>
    Array(capacity + 1).fill(0)
  );

  for (let i = 1; i <= n; i++) {
    const { Duration, Impact } = vehicles[i - 1];

    for (let w = 0; w <= capacity; w++) {
      if (Duration <= w) {
        dp[i][w] = Math.max(
          Impact + dp[i - 1][w - Duration],
          dp[i - 1][w]
        );
      } else {
        dp[i][w] = dp[i - 1][w];
      }
    }
  }

  // Backtrack to find selected tasks
  let w = capacity;
  const selectedTasks = [];

  for (let i = n; i > 0; i--) {
    if (dp[i][w] !== dp[i - 1][w]) {
      selectedTasks.push(vehicles[i - 1]);
      w -= vehicles[i - 1].Duration;
    }
  }

  await Log("backend", "info", "service", "Knapsack completed");

  return {
    totalImpact: dp[n][capacity],
    selectedTasks: selectedTasks.reverse()
  };
}

module.exports = knapsack;