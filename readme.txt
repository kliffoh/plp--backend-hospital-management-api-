
Project Requirements
This document outlines the software and dependencies needed to run the backend server.

1. System Requirements
Operating System: Linux (Ubuntu/Kali) or macOS. Windows users should use WSL2 (Windows Subsystem for Linux).

Node.js: Version 16.x or higher. You can check your version by running node -v in your terminal.

npm: Version 8.x or higher. This is the Node Package Manager used to install project dependencies.

2. Database
MariaDB or MySQL: The database server where your hospital_db is hosted.

Database Credentials: A user with a strong password and the correct privileges to access the hospital_db. These credentials are stored in your .env file for security.

3. Project Dependencies
These packages are listed in your package.json file and are automatically installed when you run npm install.

express: A web framework for Node.js, used to create the API endpoints.

dotenv: A package that loads environment variables from your .env file, keeping sensitive information like database passwords private.

mysql2: A driver that allows your Node.js application to connect to and communicate with the MySQL or MariaDB database.

4. Project Files
.env file: This file contains your private database credentials and other configuration settings. Crucially, this file should never be shared or pushed to a public repository.

db/db.config.js: The file that contains the code for connecting your application to the database.

index.js: The main entry point for your application, which sets up the server and defines the API routes.

5. How to Run the Server
Once you have all the requirements in place, follow these simple steps:

Install dependencies:
npm install

Start the server:
node index.js