# CodeNest – A Smart Learning Platform for Developers

CodeNest is an interactive, AI-powered learning platform designed for computer science students and developers.  
It provides a unified space for:

- DSA practice with progress tracking  
- A discussion section for blogs & resources  
- AI-powered quiz & interview preparation  
- JWT authentication & user personalization  

This project is built using React, Express.js, MongoDB, and an integrated AI layer.

---

## 🚀 Features

### DSA Module
- Topic-wise question listing  
- Filters: difficulty, topic, search by title  
- LeetCode question syncing via GraphQL API  
- Mark problems as solved, attempted, or not-started  
- Direct redirect to LeetCode for problem solving  
- User progress tracking   

### AI Quiz & Interview Section
- AI-generated quizzes  
- Stores user history  
- Generates summaries and improvement suggestions  

### Discussion / Blogs
- Upload blogs  
- Upload resources  
- Community sharing environment  

### Authentication
- JWT-based authentication  
- Protected routes  
- Role-based access  

---

## 📂 Folder Structure
```
Codenest/
│── app/
│── components/
│── config/
│── contexts/
│── hooks/
│── services/
│── store/
│── utils/
│── styles/
│── public/
│── backend/
│── prisma/
│── package.json
│── .env.example
└── README.md
```

---

## ⚙️ Tech Stack

### Frontend
- React  
- TailwindCSS  
- Zustand  
- Axios  

### Backend
- Node.js  
- Express.js  
- MongoDB   
- Mongoose ORM

### AI Layer
- Groq API (Integration)

---

## 🛠 Installation & Setup

### 1. Clone the Repository
```
git clone https://github.com/Keval-Hingu/CodeNest-v2.git
cd codenest
```

### 2. Install Frontend Dependencies
```
npm install
```

### 3. Install Backend Dependencies
```
cd backend
npm install
```

### 4. Environment Variables
Create a `.env` file or use the provided `.env.example`:
```
NEXT_PUBLIC_API_URL=http://localhost:5000/api
JWT_SECRET=your_secret
DATABASE_URL=your_db_url
```

---

## ▶️ Running the Project

### Start Frontend
```
npm run dev
```

### Start Backend
```
cd backend
npm run dev
```

App available at:  
http://localhost:3000

---

## 📈 Roadmap
- Contest module  
- Learning paths / Roadmaps  
- Badges & achievements  
- Collaborative code editor  

---

## 🤝 Contributing
1. Fork this repo  
2. Create a feature branch  
3. Submit a pull request  

---

## 📝 License
MIT License
---

## 💬 Support
Feel free to reach out anytime for help or improvements.
