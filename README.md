# CodeLearn

A modern, interactive web application to explore programming courses such as **JavaScript**, **React**, and **CSS**. Each course page provides personalized learning methodology suggestions, prerequisites, project ideas, and curated learning resources.

---

## 🌟 Features

- Clean and responsive UI built with **React/Next.js** and **Tailwind CSS**.
- Individual course pages for:
  - **JavaScript Fundamentals**
  - **React Basics**
  - **CSS Advanced**
- Personalized **learning methodology suggestions**.
- List of **prerequisites** for each course.
- Estimated **duration** and **projects to build**.
- Curated **external learning resources** with safe links.
- Environment variable support via `.env` (kept private, not pushed to GitHub).
- Easy deployment to **Vercel**.

---

## 🛠️ Technologies Used

- **Frontend:** React / Next.js, Tailwind CSS
- **Routing:** React Router
- **Version Control:** Git & GitHub
- **Deployment:** Vercel
- **Environment Variables:** `.env` for API keys or configs

---

## 📁 Project Structure

```

course-dashboard/
├── public/
├── src/
│   ├── components/
│   ├── pages/
│   │   └── Course.tsx
│   └── App.tsx
├── .gitignore
├── package.json
└── README.md

````

---

## 🚀 Getting Started

1. **Clone the repository:**

```bash
git clone https://github.com/YOUR_USERNAME/course-dashboard.git
cd course-dashboard
````

2. **Install dependencies:**

```bash
npm install
```

3. **Create a `.env` file** in the project root for any environment variables (optional):

```
REACT_APP_API_KEY=your_api_key_here
```

> Make sure `.env` is ignored by Git. See `.gitignore`.

4. **Run the development server:**

```bash
npm run dev      # for Next.js
# OR
npm start        # for Create React App
```

5. **Open in browser:**

```
http://localhost:3000   # or http://localhost:8080 if configured differently
```

---

## 🌐 Deployment on Vercel

1. Sign in to [Vercel](https://vercel.com/) and import the GitHub repository.
2. Add environment variables in the **Vercel dashboard** (matching your `.env` keys).
3. Deploy the project.
4. Access your live site at the Vercel-provided URL.

---

## 📖 Available Courses

| Course     | Description                                     | Duration | Projects                                                |
| ---------- | ----------------------------------------------- | -------- | ------------------------------------------------------- |
| JavaScript | Basics of JS: variables, loops, DOM, etc.       | 20h      | To-Do App, Calculator, Interactive Quiz                 |
| React      | Build interactive UIs with components/hooks     | 25h      | To-Do App with React, Weather App, Simple Blog          |
| CSS        | Advanced styling with Flexbox, Grid, Animations | 15h      | Portfolio Page, Landing Page, Responsive Navigation Bar |

---

## 🔒 Notes

* **Do not commit `.env` files** to GitHub.
* All external links open in a **new tab** for safety.
* Designed for **hands-on learners** with real projects.

---

## ✨ Contribution

1. Fork the repository
2. Create a new branch (`git checkout -b feature/my-feature`)
3. Commit your changes (`git commit -m "Add feature"`)
4. Push to branch (`git push origin feature/my-feature`)
5. Open a **Pull Request**

---

## 📄 License

This project is licensed under the **MIT License**.

---

**Made with ❤️ by Anjali Arya**

```

---


