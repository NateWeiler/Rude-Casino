#!/bin/bash

brew update
brew upgrade
brew install python3 python3-pip python3-venv git

# Create virtual environment
python3 -m venv venv
source venv/bin/activate

# Install Python packages
pip install --upgrade pip
pip install -r requirements.txt

# Initialize database
flask db init
flask db migrate
flask db upgrade

echo "Installation complete! Run with: flask run"
