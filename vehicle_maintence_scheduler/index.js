const express = require("express");
const axios = require("axios");
const knapsack = require("./scheduler");
const Log = require("../logging-middleware/log");
const getToken = require("../config/token");

const app = express();
const PORT = 3000;

app.get("/schedule", async (req, res) => {
  const results = [];

  try {
    await Log("backend", "info", "controller", "Scheduling API started");

    const token = await getToken();

    const headers = {
      Authorization: `Bearer ${token}`
    };

    // 🔥 Fetch Depots (dynamic safe handling)
    const depotsRes = await axios.get(
      "http://20.207.122.201/evaluation-service/depots",
      { headers }
    );

    const depots =
      depotsRes.data.depots ||
      depotsRes.data ||
      [];

    await Log(
      "backend",
      "info",
      "controller",
      `Total depots received: ${depots.length}`
    );

    // 🔥 Fetch Vehicles
    const vehiclesRes = await axios.get(
      "http://20.207.122.201/evaluation-service/vehicles",
      { headers }
    );

    const vehicles =
      vehiclesRes.data.vehicles ||
      vehiclesRes.data ||
      [];

    // 🔥 Process ALL depots (dynamic)
    for (const depot of depots) {
      try {
        if (!depot || depot.ID === undefined) continue;

        await Log(
          "backend",
          "info",
          "service",
          `Processing depot ${depot.ID}`
        );

        const result = await knapsack(
          vehicles,
          depot.MechanicHours
        );

        const totalDuration = result.selectedTasks.reduce(
          (sum, task) => sum + task.Duration,
          0
        );

        results.push({
          depotId: depot.ID,
          totalImpact: result.totalImpact,
          selectedTasks: result.selectedTasks.map(t => t.TaskID),
          totalDuration
        });

      } catch (innerErr) {
        await Log(
          "backend",
          "error",
          "service",
          `Failed depot ${depot.ID}`
        );
      }
    }

    await Log("backend", "info", "controller", "Scheduling completed");

    // 🔥 FINAL RESPONSE
    res.json({
      totalDepots: depots.length,
      results
    });

  } catch (err) {
    await Log(
      "backend",
      "fatal",
      "controller",
      "Critical scheduling failure"
    );

    res.status(500).json({
      error: err.message
    });
  }
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});