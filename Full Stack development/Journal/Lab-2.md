# FULL STACK DEVELOPMENT – INSTALLATION JOURNAL

## 1. Introduction

Full Stack Development is the process of developing both the frontend and backend of a web application.

A full-stack application consists of different technologies that work together to create a complete website or web application.

The technologies covered in this journal are:

1. Node.js
2. Express.js
3. Angular
4. React.js
5. MongoDB

## 2. What is Frontend?

Frontend refers to the client-side part of a website that users can see and interact with.

It includes:
- Website layout and structure.
- Buttons, forms and navigation menus.
- Images, animations and styling.
- User interaction and page updates.

**Common frontend technologies:**
- HTML – Defines the structure of a webpage.
- CSS – Defines the appearance and styling.
- JavaScript – Adds functionality and interactivity.
- Angular – Frontend framework.
- React.js – JavaScript library for building user interfaces.

## 3. What is Backend?

Backend refers to the server-side part of a web application. It handles the operations that users cannot directly see.

It includes:
- Processing user requests.
- Handling login and registration.
- Managing application logic.
- Connecting to databases.
- Sending responses to the frontend.

**Common backend technologies:**
- Node.js – JavaScript runtime environment.
- Express.js – Backend web framework.
- MongoDB – Database management system.

## 4. Relationship Between Frontend and Backend

Frontend and backend work together to provide a complete web application.

The frontend sends requests to the backend. The backend processes those requests, communicates with the database when necessary, and sends responses back to the frontend.

### Architecture Diagram

```text
        USER
          |
          v
   +--------------+
   |   FRONTEND   |
   |              |
   | Angular /    |
   | React.js     |
   +--------------+
          |
          | HTTP Request
          v
   +--------------+
   |    BACKEND   |
   |              |
   |   Node.js    |
   | Express.js   |
   +--------------+
          |
          | Database Query
          v
   +--------------+
   |   DATABASE   |
   |              |
   |   MongoDB    |
   +--------------+
          |
          | Data Response
          v
      BACKEND
          |
          | HTTP Response
          v
      FRONTEND
          |
          v
     USER OUTPUT
```

### Working Procedure

1. The user interacts with the frontend.
2. The frontend sends an HTTP request to the backend.
3. Node.js runs the backend JavaScript code.
4. Express.js handles the incoming request and defines API routes.
5. The backend communicates with MongoDB to store or retrieve information.
6. MongoDB returns the requested data.
7. The backend sends a response to the frontend.
8. The frontend displays the result to the user.

---

# 5. Installation and Purpose of Technologies

## 5.1 Node.js

### Definition

Node.js is an open-source, cross-platform JavaScript runtime environment. It allows JavaScript code to execute outside a web browser.

### Purpose

- Executes JavaScript on the server side.
- Helps develop backend applications.
- Supports building APIs and web servers.
- Provides the npm package manager.
- Provides the runtime required by many frontend development tools.

### Installation Procedure

1. Open the official Node.js website.
2. Visit https://nodejs.org/en/download/
3. Select the LTS (Long Term Support) version.
4. Download the Windows Installer (.msi).
5. Open the downloaded installer.
6. Accept the license agreement.
7. Select the installation location.
8. Complete the installation using the default options.
9. Restart the terminal.

### Verification

Open Command Prompt or VS Code Terminal and execute:

```bash
node -v
```

To check npm:

```bash
npm -v
```

If version numbers are displayed, Node.js and npm are successfully installed.

### Uses of Node.js

- Server-side JavaScript execution.
- Backend development.
- API development.
- Real-time applications.
- Running frontend development tools.

---

## 5.2 Express.js

### Definition

Express.js is a lightweight and flexible web application framework built on top of Node.js.

It simplifies the process of developing web servers and APIs.

### Purpose

- Handles HTTP requests and responses.
- Creates REST APIs.
- Defines application routes.
- Connects backend applications with databases.
- Provides middleware for processing requests.

### Installation Procedure

**Step 1:** Make sure Node.js is installed.

**Step 2:** Create a project folder.

```bash
mkdir express-project
cd express-project
```

**Step 3:** Initialize the Node.js project.

```bash
npm init -y
```

This creates a package.json file.

**Step 4:** Install Express.js.

```bash
npm install express
```

**Step 5:** Create a file named `app.js`.

**Step 6:** Add the following code:

```javascript
const express = require('express');

const app = express();

app.get('/', (req, res) => {
    res.send('Welcome to Express.js');
});

app.listen(3000, () => {
    console.log('Server running on port 3000');
});
```

**Step 7:** Run the application.

```bash
node app.js
```

**Step 8:** Open the browser and visit:

```text
http://localhost:3000
```

Output:

```text
Welcome to Express.js
```

### Uses of Express.js

- Creating backend servers.
- Developing RESTful APIs.
- Handling user requests.
- Managing application routes.
- Connecting frontend applications with databases.

---

## 5.3 Angular

### Definition

Angular is an open-source frontend web application framework maintained by Google.

It is used to develop dynamic and interactive web applications.

**Note:** Angular is the modern framework. AngularJS is its older, separate predecessor.

### Purpose

- Creates dynamic user interfaces.
- Organizes applications using components.
- Supports data binding.
- Provides routing between pages.
- Supports form handling and validation.
- Helps develop large-scale web applications.

### Installation Procedure

**Step 1:** Install Node.js and npm.

**Step 2:** Open Command Prompt or Terminal.

**Step 3:** Install Angular CLI globally.

```bash
npm install -g @angular/cli
```

Angular CLI is a command-line tool used to create and manage Angular projects.

**Step 4:** Verify the installation.

```bash
ng version
```

**Step 5:** Create a new Angular project.

```bash
ng new my-angular-app
```

**Step 6:** Move into the project folder.

```bash
cd my-angular-app
```

**Step 7:** Run the Angular application.

```bash
ng serve --open
```

The application opens in the browser, usually at:

```text
http://localhost:4200
```

### Uses of Angular

- Developing single-page applications.
- Creating dynamic web pages.
- Building enterprise-level applications.
- Developing interactive dashboards.
- Managing frontend application components.

---

## 5.4 React.js

### Definition

React.js is an open-source JavaScript library developed by Meta for building interactive user interfaces.

It uses reusable components to organize and develop frontend applications.

### Purpose

- Builds interactive user interfaces.
- Creates reusable UI components.
- Updates webpage content efficiently.
- Manages user interface state.
- Supports single-page application development.

### Installation Procedure

React projects can be created using tools such as Vite.

**Step 1:** Install Node.js and npm.

**Step 2:** Open the terminal.

**Step 3:** Create a React project using Vite.

```bash
npm create vite@latest my-react-app -- --template react
```

**Step 4:** Move into the project directory.

```bash
cd my-react-app
```

**Step 5:** Install the required dependencies.

```bash
npm install
```

**Step 6:** Start the development server.

```bash
npm run dev
```

**Step 7:** Open the local URL displayed in the terminal.

Usually:

```text
http://localhost:5173
```

### Uses of React.js

- Developing interactive websites.
- Creating reusable components.
- Building dynamic dashboards.
- Developing single-page applications.
- Managing user interface updates.

---

## 5.5 MongoDB

### Definition

MongoDB is an open-source NoSQL document-oriented database management system.

It stores information in flexible, JSON-like documents called BSON documents.

Unlike relational databases, MongoDB stores data in collections instead of traditional tables.

### Purpose

- Stores application data.
- Retrieves information when requested.
- Manages user accounts and profiles.
- Stores product and transaction information.
- Provides flexible document-based data storage.

### Installation Procedure

**Step 1:** Open the official MongoDB website.

https://www.mongodb.com/try/download/community

**Step 2:** Select the following options:

- Version: Latest stable version.
- Platform: Windows.
- Package: MSI.

**Step 3:** Download the installer.

**Step 4:** Open the downloaded MSI file.

**Step 5:** Accept the license agreement.

**Step 6:** Select the Complete installation option.

**Step 7:** Configure MongoDB as a Windows service using the default settings.

**Step 8:** Optionally select MongoDB Compass to install its graphical user interface.

**Step 9:** Complete the installation.

### Verification

Open Command Prompt and execute:

```bash
mongod --version
```

If MongoDB is installed successfully, its version information will be displayed.

To connect using MongoDB Shell (mongosh), install it separately if it is not already available.

Verify using:

```bash
mongosh --version
```

Connect to the local MongoDB server:

```bash
mongosh
```

The default local connection address is:

```text
mongodb://localhost:27017
```

### Uses of MongoDB

- Storing user information.
- Managing application data.
- Storing documents and records.
- Supporting scalable web applications.
- Connecting backend applications with persistent storage.

---

# 6. Difference Between the Technologies

| Technology | Category | Main Purpose |
|---|---|---|
| Node.js | JavaScript runtime | Executes JavaScript outside browsers |
| Express.js | Backend framework | Develops servers and APIs |
| Angular | Frontend framework | Builds user interfaces |
| React.js | Frontend library | Builds reusable UI components |
| MongoDB | NoSQL database | Stores and manages data |

## 7. Which Technologies Can Be Downloaded?

Not all technologies require a separate software installer.

| Technology | Installation Method |
|---|---|
| Node.js | Download and install using MSI installer |
| Express.js | Install using npm |
| Angular | Install using Angular CLI and npm |
| React.js | Create a project using npm and Vite |
| MongoDB | Download and install using MSI installer |

### Important Note

Node.js and MongoDB Community Server are standalone software installations.

Express.js, Angular and React are installed as JavaScript packages using npm.

MongoDB Compass is an optional graphical tool used to view and manage databases.

---

# 8. How These Technologies Work Together

A full-stack application can be developed using the following combination:

**Frontend:**
- React.js or Angular.

**Backend:**
- Node.js.
- Express.js.

**Database:**
- MongoDB.

For example, consider a student registration website.

1. The student enters their details in a React or Angular form.
2. The frontend sends the information to an Express API.
3. Node.js executes the backend application.
4. Express processes the request.
5. MongoDB stores the student details.
6. The backend sends a success response.
7. The frontend displays the registration status.

This combination is commonly known as the MERN stack when React is used:

- M – MongoDB
- E – Express.js
- R – React.js
- N – Node.js

When Angular is used with the other three technologies, it is commonly described as an Angular-based full-stack application.

---

# 9. Conclusion

Full Stack Development involves combining frontend, backend and database technologies to develop complete web applications.

Node.js provides the runtime environment, Express.js simplifies backend development, Angular and React help create interactive user interfaces, and MongoDB provides database storage.

Understanding the installation and purpose of these technologies provides a foundation for developing modern full-stack web applications.