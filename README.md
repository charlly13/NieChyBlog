# Nicole "NieChy" Matanguihan's Portfolio & Blog

This is a dynamic, personal portfolio website for Nicole Charlly A. Matanguihan, a student at New Era University. It showcases her skills, projects, and insights into the world of technology, with a focus on cloud computing and cybersecurity. The project also features a fully collaborative blog.

## ✨ Features

- **Dynamic Content:** Blog posts are managed through a Firestore database, making content creation and updates seamless.
- **Collaborative Blogging:** Anyone can contribute! Create, edit, and delete blog posts in a shared, open environment.
- **Direct Image Uploads:** Easily upload and manage featured images for blog posts, which are stored securely in Firebase Storage.
- **AI-Powered Features:**
  - **Sentiment Analysis:** The feedback form uses a Genkit AI flow to analyze the sentiment of user comments.
  - **Content Suggestions:** The blog page can generate new topic ideas based on the content of existing posts.
- **Responsive Design:** A clean, modern, and fully responsive layout that looks great on all devices.
- **Dark/Light Mode:** A theme toggle allows users to switch between light and dark modes for comfortable viewing.
- **Comprehensive Portfolio Sections:**
  - **Homepage:** A welcoming introduction and a summary of key skills.
  - **About Me:** A detailed personal background and journey into tech.
  - **Blog:** A collaborative space for sharing knowledge.
  - **Projects:** A section ready to be filled with completed work.
  - **Feedback:** A form for visitors to leave comments and suggestions.

## 🚀 Tech Stack

This project is built with a modern, robust, and scalable tech stack:

- **Framework:** [Next.js](https://nextjs.org/) (App Router)
- **Language:** [TypeScript](https://www.typescriptlang.org/)
- **Styling:** [Tailwind CSS](https://tailwindcss.com/)
- **UI Components:** [Shadcn/ui](https://ui.shadcn.com/)
- **Database:** [Firebase Firestore](https://firebase.google.com/docs/firestore)
- **File Storage:** [Firebase Storage](https://firebase.google.com/docs/storage)
- **Generative AI:** [Genkit (Firebase)](https://firebase.google.com/docs/genkit)
- **Deployment:** Firebase App Hosting

## 🛠️ Getting Started & Running Locally

### Prerequisites

- [Node.js](https://nodejs.org/) (v18 or later recommended)
- An NPM package manager

### Installation & Setup

1.  **Install Dependencies:**
    The necessary packages are already listed in `package.json`. In a local environment, you would run the following command to install them.

    ```bash
    npm install
    ```

2.  **Firebase Configuration:**
    This project is pre-configured to connect to a Firebase project. The configuration details are located in `src/firebase/config.ts`. All backend services (Firestore, Storage) will work automatically with this setup.

### Running the Development Server

To start the application in development mode, run the following command. This will launch the app, typically on port 9002.

```bash
npm run dev
```

You can now open your browser and navigate to `http://localhost:9002` to see the application in action.

## 📝 How to Use the Blog

The blog is designed to be fully collaborative.

- **To Create a New Post:** Navigate to the `/blog` page and click the "New Post" button. Fill out the form, upload a featured image, and submit.
- **To Edit a Post:** On the main `/blog` page, hover over any blog card, and an "Edit" button will appear. You can also navigate directly to a blog post's page to find the edit link.
