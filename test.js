const Log = require("./logging-middleware/log");

(async () => {
  const res = await Log(
    "backend",
    "info",
    "controller",
    "Test log working"
  );

  console.log(res);
})();