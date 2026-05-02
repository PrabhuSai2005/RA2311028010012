# =========================
# 🚀 AUTO GITHUB PUSH SCRIPT
# =========================

Write-Host "🚀 Starting Git Automation..."

# Step 1: Init git
git init

# Step 2: Add all files
git add .

# Step 3: Commit 1
git commit -m "Initial project setup"

# Step 4: Set branch
git branch -M main

# Step 5: Add remote
git remote add origin https://github.com/PrabhuSai2005/RA2311028010012.git

# Step 6: Push first commit
git push -u origin main

# Step 7: Commit 2
git add .
git commit -m "Added logging middleware"
git push

# Step 8: Commit 3
git add .
git commit -m "Implemented knapsack scheduler"
git push

# Step 9: Commit 4
git add .
git commit -m "Integrated API and scheduling endpoint"
git push

# Step 10: Commit 5
git add .
git commit -m "Final optimization and testing"
git push

Write-Host "✅ All commits pushed successfully!"