#!/bin/bash

# SafeVision AI Project Copy Script
# This script helps copy the SafeVision AI project to a local directory

echo "=== SafeVision AI Project Copy Script ==="
echo

# Check if user wants to create a new directory or use current
read -p "Enter target directory name (or press Enter for 'safevision-ai-project'): " TARGET_DIR

if [ -z "$TARGET_DIR" ]; then
    TARGET_DIR="safevision-ai-project"
fi

echo "Creating project directory: $TARGET_DIR"
mkdir -p "$TARGET_DIR"
cd "$TARGET_DIR"

echo "Copying SafeVision AI project files..."
echo "Source: /home/z/my-project/safevision-ai-complete/"
echo "Destination: $(pwd)"
echo

# Copy the complete project structure
echo "Copying main project files..."
cp -r /home/z/my-project/safevision-ai-complete/* .

echo "✅ Project copied successfully!"
echo
echo "Project structure:"
echo "📁 $(pwd)"
echo "📦 $(ls -1 | wc -l) files and directories"
echo
echo "Next steps:"
echo "1. cd $TARGET_DIR"
echo "2. npm install"
echo "3. npm run dev"
echo
echo "Happy coding with SafeVision AI! 🚀"