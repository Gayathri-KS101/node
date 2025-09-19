⚡ Installation Guide (Node.js & Express)

These steps cover installing Node.js, npm (Node Package Manager), and running the demo on
Linux (Ubuntu/Debian), Windows, and macOS.

🔵 1. Check if Node.js is Already Installed

Open a terminal (or Command Prompt/PowerShell on Windows) and run:

node -v
npm -v


If you see version numbers, you’re good to go.
If not, follow the steps below for your OS.

🐧 Linux (Ubuntu/Debian)

Update packages

sudo apt update
sudo apt upgrade -y


Install Node.js & npm (recommended LTS version)

sudo apt install -y nodejs npm


Verify installation

node -v
npm -v


💡 Tip: For newer versions, you can also use Node Version Manager (nvm):

curl -o- https://raw.githubusercontent.com/nvm-sh/nvm/v0.39.7/install.sh | bash
source ~/.bashrc
nvm install --lts

🪟 Windows

Download Installer
Go to nodejs.org
 and download the LTS installer (.msi).

Run Installer

Accept license.

Leave default options checked (includes npm).

Click Next → Install.

Verify
Open PowerShell/Command Prompt and run:

node -v
npm -v


💡 Tip: Install Git Bash
 or use Windows Terminal for a better shell.

🍏 macOS

Homebrew (recommended)
If you don’t have Homebrew, install it first:

/bin/bash -c "$(curl -fsSL https://raw.githubusercontent.com/Homebrew/install/HEAD/install.sh)"


Install Node.js

brew install node


Verify

node -v
npm -v


Alternative: Download the LTS macOS installer from nodejs.org
 and follow the wizard.

🟢 Running the Project (All Platforms)

Once Node.js is installed:

# Navigate to the project folder
cd your-project-folder

# Install dependencies (for Express demo)
npm install

# Run a script (example)
node script1.js


Open your browser to the URL shown in the terminal (e.g., http://localhost:3000).

✅ Optional Tools

nodemon – auto-restart server on file changes:

npm install -g nodemon
nodemon script1.js


VS Code – recommended editor