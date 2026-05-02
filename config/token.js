const axios = require("axios");

const AUTH_URL = "http://20.207.122.201/evaluation-service/auth";

const credentials = {
  email: "pk6048@srmist.edu.in",
  name: "kumbham prabhu sai",
  rollNo: "ra2311028010012",
  accessCode: "QkbpxH",
  clientID: "b596df4d-0e65-4775-9fbe-fafd75774749",
  clientSecret: "JUEQSZuTYFXjDYtp"
};

let cachedToken = null;

async function getToken() {
  try {
    // reuse token if already fetched
    if (cachedToken) return cachedToken;

    const res = await axios.post(AUTH_URL, credentials);

    cachedToken = res.data.access_token;
    return cachedToken;

  } catch (err) {
    throw new Error("Failed to fetch token");
  }
}

module.exports = getToken;