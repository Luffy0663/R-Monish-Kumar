#!/bin/bash
echo "🚀 Deploying Monish's Cloud Portfolio..."
git add .
git commit -m "Update portfolio $(date)"
git push origin main
echo "✅ Deployed to GitHub Pages!"
echo "Visit: https://monishkumar.github.io"
