# 🎬 Movie Name Finder

A modern React application that allows users to search and discover movies using the TMDB (The Movie Database) API. The application also tracks popular search terms using Appwrite Database.

## 🚀 Features

- 🔍 Search movies by title
- 🎥 Browse trending and popular movies
- 🖼️ Display movie posters
- ⭐ View movie ratings
- 📅 View release dates
- ⚡ Debounced search for better performance
- 📊 Store and track search counts using Appwrite
- 📱 Responsive UI built with React and Tailwind CSS

---

## 🛠️ Tech Stack

### Frontend
- React
- Vite
- JavaScript
- Tailwind CSS

### Backend Services
- TMDB API
- Appwrite Database

### Libraries
- react-use
- Appwrite SDK

---

## 📂 Project Structure

```
moviename-finder/
│
├── public/
├── src/
│   ├── components/
│   │   ├── Moviecard.jsx
│   │   ├── Search.jsx
│   │   └── Spinner.jsx
│   │
│   ├── App.jsx
│   ├── appwrite.js
│   └── main.jsx
│
├── .env.local
├── package.json
└── README.md
```

---

## ⚙️ Installation

### Clone the repository

```bash
git clone https://github.com/yourusername/moviename-finder.git
```

### Navigate to the project

```bash
cd moviename-finder
```

### Install dependencies

```bash
npm install
```

### Start the development server

```bash
npm run dev
```

---

## 🔑 Environment Variables

Create a `.env.local` file in the root directory.

```env
VITE_TMDB_API_KEY=YOUR_TMDB_API_KEY
VITE_APPWRITE_PROJECT_ID=YOUR_PROJECT_ID
VITE_APPWRITE_DATABASE_ID=YOUR_DATABASE_ID
VITE_APPWRITE_COLLECTION_ID=YOUR_COLLECTION_OR_TABLE_ID
```

---

## 🗄️ Appwrite Database

Create a database and a collection/table with the following fields:

| Field | Type |
|--------|------|
| searchTerm | String |
| count | Integer |
| movie_id | Integer |
| poster_url | String |

---

## 🎬 TMDB API

This project uses the TMDB API to fetch:

- Popular Movies
- Search Results
- Movie Posters
- Ratings

Get your API Key from:

https://www.themoviedb.org/

---

## 📸 Screenshots

### Home Page

_Add screenshot here_

### Search Results

_Add screenshot here_

---

## 📌 Future Improvements

- Movie Details Page
- Infinite Scrolling
- Watchlist
- Favorites
- Authentication
- Dark/Light Theme
- Pagination
- Genre Filtering

---

## 🤝 Contributing

Contributions are welcome.

1. Fork the repository
2. Create a new branch
3. Commit your changes
4. Push the branch
5. Open a Pull Request

---

## 📄 License

This project is licensed under the MIT License.

---

## 👨‍💻 Author

**Dinesh Govind G C**

GitHub: https://github.com/yourusername

LinkedIn: https://linkedin.com/in/yourprofile
