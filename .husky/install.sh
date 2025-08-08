#!/bin/sh
# husky install

# Get the directory of the script
SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"

# Create .husky directory if it doesn't exist
mkdir -p "$SCRIPT_DIR"

# Make the hooks executable
chmod +x "$SCRIPT_DIR"/pre-commit
chmod +x "$SCRIPT_DIR"/commit-msg

echo "Husky hooks installed successfully!" 