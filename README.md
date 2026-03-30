# 🚀 Interactive Data Explorer

A responsive web application built using React.js that allows users to browse and search products fetched from a public API.

---

## 📌 Live Demo
🔗 [Add Your Vercel Link Here]

---

## 📂 GitHub Repository
🔗 [Add Your GitHub Repo Link Here]

---

## 🧠 Project Overview

The Interactive Data Explorer is a single-page application that fetches product data from an external API and displays it in a clean, responsive UI. Users can search for products dynamically, and the application handles loading and error states to enhance user experience.

---

## ✨ Features

- 📦 Fetch and display products from API  
- 🔍 Real-time search functionality  
- 📱 Fully responsive design (mobile, tablet, desktop)  
- ⏳ Loading state handling  
- ❌ Error handling for API failures  
- 🧩 Component-based architecture  

---

## 🛠️ Tech Stack

- **Frontend:** React.js (Vite)  
- **Styling:** Tailwind CSS  
- **API Handling:** Axios  
- **Version Control:** Git & GitHub  
- **Deployment:** Vercel  

---

## 🌐 API Used

- Fake Store API  
🔗 https://fakestoreapi.com/products  

---

## 📁 Folder Structure

src/
├── components/
│ ├── Navbar.jsx
│ ├── ProductCard.jsx
│ ├── Loader.jsx
│ └── Error.jsx
├── pages/
│ └── Home.jsx
├── App.jsx
└── main.jsx


---

## ⚙️ Installation & Setup

1. Clone the repository:
```bash
git clone https://github.com/your-username/product-explorer.git

Navigate to project folder:
cd product-explorer
Install dependencies:
npm install
Run the development server:
npm run dev


🧩 Key Architectural Decisions
Component-Based Structure:
The application is divided into reusable components like Navbar, ProductCard, Loader, and Error.
State Management:
Used React's useState and useEffect hooks for managing API data and UI state.
API Handling:
Axios is used for cleaner and more readable HTTP requests.
Search Optimization:
Implemented client-side filtering for real-time search experience.
📱 Responsiveness
Mobile-first design approach
Grid layout adapts using Tailwind breakpoints (sm, md, lg)
⚡ Performance Considerations
Efficient state updates to avoid unnecessary re-renders
Lightweight components
Optimized API calls

🚧 Future Improvements
Pagination or infinite scrolling
Debounced search for better performance
Product detail page
Dark mode support
Skeleton loaders
🎥 Demo Video

📹 [Add your video link here]

🙌 Conclusion

This project demonstrates strong fundamentals in React, API handling, responsive design, and clean component architecture while maintaining a focus on user experience.
