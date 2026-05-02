const axios = require("axios");
const getToken = require("../config/token");

async function Log(stack, level, packageName, message) {
  try {
    const token = await getToken();

    const res = await axios.post(
      "http://20.207.122.201/evaluation-service/logs",
      {
        stack,
        level,
        package: packageName,
        message
      },
      {
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json"
        }
      }
    );

    return res.data;

  } catch (err) {
    return { error: err.response?.data || err.message };
  }
}

module.exports = Log;