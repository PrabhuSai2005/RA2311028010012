# Vehicle Maintenance Scheduler 🚗

## 📌 Overview

This project implements a Vehicle Maintenance Scheduler using Node.js.
It optimizes task selection for each depot using the 0/1 Knapsack algorithm.

---

## ⚙️ Features

* Fetches data from external API
* Uses dynamic programming (Knapsack)
* Logging middleware (no console.log)
* Handles multiple depots dynamically
* Constraint-based optimization

---

## 🛠️ Tech Stack

* Node.js
* Express.js
* Axios

---

## 📂 Project Structure

* logging-middleware → Logging system
* vehicle_maintence_scheduler → Core logic
* config → Token management

---

## ▶️ How to Run

```bash
npm install
node vehicle_maintence_scheduler/index.js
```

Open:

```
http://localhost:3000/schedule
```

---

## 📊 Output

Returns optimized maintenance schedule for each depot.

---

## ✅ Status

✔ Fully implemented
✔ API integrated
✔ Optimal solution achieved
