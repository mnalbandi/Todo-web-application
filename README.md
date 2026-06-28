# 📝 Full-Stack MVC Todo Application

A robust, full-stack Todo web application built using the **MVC (Model-View-Controller)** architecture pattern. This project leverages **Node.js**, **Express**, and the **EJS** template engine to deliver a highly structured, scalable, and secure task management platform with server-side rendering (SSR) and user authentication.

---

## 🚀 Key Features

* **User Authentication & Security:** Secure registration and login functionality backed by a dedicated authentication middleware (`authmiddleware.js`) to protect private user routes.
* **Full CRUD Functionality:** Users can seamlessly Create, Read, Update, and Delete their personal todo tasks.
* **MVC Architecture:** Strict separation of concerns (based on the layout in `image_26ad7a.png`) separating data schemas, business logic, and UI views for maximum maintainability.
* **Server-Side Rendering (SSR):** Powered by EJS to render dynamic views swiftly on the server side.
* **Centralized Error Handling:** Integrated error-handling middleware (`errorhandler.js`) ensuring application resilience and preventing server crashes.
* **Automated Testing:** Configured with **Jest** for writing unit and integration tests to ensure code reliability.

---

## 📁 Project Structure

The project directory is structured as follows:

```text
├── __tests__/           # Automated test files (Jest)
├── controllers/         # Business logic handlers
│   ├── contrllers.js    # General or shared controller logic
│   └── usercontroler.js # User-specific logic (Auth, profile, etc.)
├── middleware/          # Request interceptors / pipelines
│   ├── authmiddleware.js# Route protection and token validation
│   └── errorhandler.js  # Global error handling middleware
├── models/              # Database schemas and data layer
│   ├── dataschema.js    # Todo task data structure
│   └── user.js          # User profile data structure
├── routes/              # Express route definitions
│   ├── routesUser.js    # Authentication and user-related endpoints
│   └── todoroutes.js    # Todo task CRUD endpoints
├── views/               # Frontend templates (EJS & assets)
│   ├── index.js         # Main dashboard view (displays todos)
│   ├── login.js         # Login page template
│   ├── register.js      # Registration page template
│   └── style.css        # Core stylesheet for UI branding
├── public/              # Static assets directly served to clients (e.g., index2.html)
├── .env                 # Environment variables (hidden from Git)
├── index.js             # Main application entry point & Express server config
└── jest.config.js       # Jest testing framework configuration

🛠️ Tech Stack
Backend: Node.js, Express.js

Database: MongoDB & Mongoose (Implied by Schema structure)

Template Engine: EJS (Embedded JavaScript templates)

Testing: Jest

Styling: CSS3

💻 Getting Started
Follow these steps to set up and run the project locally:

1. Clone the Repository
git clone [https://github.com/](https://github.com/)[your-username]/[your-repo-name].git
cd [your-project-folder]

2. Install Dependencies
npm install

3. Configure Environment Variables
Create a .env file in the root directory of your project and populate it with your specific configurations:
PORT=3000
DATABASE_URL=your_mongodb_connection_string
JWT_SECRET=your_secret_key

4. Start the Application
Run the following command to spin up the local development server:
npm start

5. Run Tests
To execute the automated Jest test suite, run:
npm test

👤 Developer: mnalbandi82@gmail.com
📌telgram id: @devloper_mn
