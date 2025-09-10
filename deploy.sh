#!/bin/bash

# Build the library
echo "Building library..."
npm run build

# Build the example app
echo "Building example app..."
cd examples/react-app
npm run build

# Deploy to GitHub Pages
echo "Deploying to GitHub Pages..."
cd ../..
npm run deploy

echo "Deployment complete! Your demo is available at:"
echo "https://pandaofhead.github.io/react-flip-clock-countdownup"
