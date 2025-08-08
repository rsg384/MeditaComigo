#!/bin/sh
# husky uninstall

# Get the directory of the script
SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"

# Remove the hooks
rm -f "$SCRIPT_DIR"/pre-commit
rm -f "$SCRIPT_DIR"/commit-msg

echo "Husky hooks uninstalled successfully!" 