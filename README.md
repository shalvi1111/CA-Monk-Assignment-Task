# CA Monk Blog Application

A modern blog application built as part of the CA Monk frontend assignment.  
The project focuses on clean architecture, server-state management, and a UI inspired by the provided design references.

---

##  Features

- Blog listing page with latest articles
- Blog detail page with full content view
- Server-side data fetching with caching
- Responsive UI inspired by provided design references
- Clean and scalable project structure

---

##  Tech Stack

- **React** (with TypeScript)
- **Vite** (development & build tool)
- **TanStack Query** (server-state management)
- **Tailwind CSS** (styling)
- **React Router DOM** (routing)
- **JSON Server** (mock backend API)

---

## 📁 Project Structure
src/
├── api/
│ └── blogs.ts # API functions
├── components/
│ └── Navbar.tsx # Navigation bar
├── pages/
│ ├── BlogList.tsx # Blog listing page
│ └── BlogDetail.tsx # Blog detail page
├── types/
│ └── blog.ts # TypeScript interfaces
├── App.tsx
└── main.tsx

## 📦 Installation & Setup

### Prerequisites
- Node.js (v18 or higher)
- npm

---

### 1️⃣ Clone the repository
```bash
git clone <your-repo-url>
cd camonk-interview
2️ Install dependencies
npm install
3️ Start JSON Server (Backend)
npm run server
The API will run at:

http://localhost:3001/blogs
4️ Start Development Server
npm run dev
The app will run at:

http://localhost:5173
 API Endpoints
Method	Endpoint	Description
GET	/blogs	Fetch all blogs
GET	/blogs/:id	Fetch blog by ID
POST	/blogs	Create a new blog
 UI Implementation Notes
The UI is implemented based on the provided reference designs

Focus was placed on:

Layout structure

Spacing and hierarchy

Content flow

Pixel-perfect matching was not required; visual similarity and usability were prioritized

 Key Learnings
Effective use of TanStack Query for server state

Clean separation of concerns (API, types, pages, components)

Responsive UI using utility-first CSS


👤 Author
Shalvi Shukla

📄 License
This project was created as part of a hiring assignment and is intended for evaluation purposes only.











