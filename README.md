# MonoRepo-boilerplate

### PERN Stack Monorepo Fullstack Development

A professional, structured boilerplate for building full-stack applications using PostgreSQL, Express, React, and Node.js (PERN) within a Monorepo architecture.

## 🚀 Purpose

The goal of this project is to provide a clean, "premium" starting point for developers. By using a Monorepo, you can manage both your frontend and backend in a single repository, making it easier to share types, configurations, and deployment scripts.

## 🛠 Tech Stack

- **Frontend:** React.js (planned)
- **Backend:** Node.js & Express
- **Database:** PostgreSQL (using Sequelize or Knex)
- **Styling:** Mantine UI / Tailwind CSS (suggested)
- **Dev Tools:** Nodemon, Git

---

## 📥 Installation

1. **Clone the repository:**

    - Click the **"Use this template"** button at the top of this repo
    - Select **"Create a new repository"**
    - Fill in your project name and visibility
    - Clone your new repo locally:

    ```bash
    git clone https://github.com/YOUR-USERNAME/YOUR-NEW-PROJECT.git
    cd YOUR-NEW-PROJECT
    ```

2. **Intall Dependencies:**

    ```bash
    # Install root tools
    npm install

    # Navigate to the API folder and install
    cd apps/api
    npm install
    ```

3. **Environment Setup:**
    Create a .env file in apps/api/ and add your database credentials.

## 🚦 How to Use

 **Single Command Development**,
 You don't need to navigate into subfolders to start your project. From the root directory, simply run:

```bash
npm run dev
```

This command uses an orchestration script to:

- Fire up the Express API on http://localhost:5001
- Launch the React Frontend on http://localhost:3000
- Watch for changes in both directories using Nodemon.


## ⚠️ Networking Note

The API is specifically set to Port 5001. We avoid Port 5000 because it is often reserved by Windows System processes (PID 4) or macOS services, which can cause a 403 Forbidden error.

## 📂 Project Structure

```text
projectfuritsu-monorepo-boilerplate/
    ├── README.md
    ├── LICENSE
    ├── package.json
    └── apps/
        ├── api/
        │   ├── index.js
        │   └── package.json
        └── client/
            ├── README.md
            ├── eslint.config.js
            ├── index.html
            ├── package.json
            ├── vite.config.js
            └── src/
                ├── App.jsx
                └── main.jsx
```

## 📥Installation of new packages
If you have set up npm workspaces in your root package.json, you can stay in the root folder and "aim" your install at a specific sub-folder. This is much faster.

**If you wish to add package in Server(API)**
```bash
npm install <package-name> -w apps/api
```

**If you wish to add package in Client(Fronend)**
```bash
npm install <package-name> -w apps/client
```

**Adding "Root" Tools**

```bash 
## Example add a concurrently package
npm install concurrently --save-dev
```

(The -w stands for workspace).
