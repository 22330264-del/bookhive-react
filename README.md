# 📚 BookHive – Online Library Platform

> A fully responsive online library web application built with ReactJS.

## Description

BookHive is a modern online library platform that allows users to discover, search, and browse a curated collection of books across all genres. This project was developed as Phase 2 of a web development course project, migrating from a basic HTML/CSS website (Phase 1) to a full ReactJS single-page application.

## Features

- 🏠 **Home Page** – Hero section, featured books, feature highlights, and a statistics bar
- 📖 **Collection Page** – Full book library with live search and genre filtering
- ℹ️ **About Page** – Mission, team profiles, and project timeline
- 📬 **Contact Page** – Fully functional contact form with success state
- 🔍 **Book Modal** – Detailed popup view for each book with borrow/save actions
- 📱 **Responsive Design** – Works on desktop, tablet, and mobile
- 🎨 **Dark Theme** – Polished deep-purple design system with consistent tokens

## Technologies Used

| Technology | Purpose |
|------------|---------|
| React 18 | Frontend UI framework |
| React Router DOM v6 | Client-side routing |
| CSS3 (custom) | Styling with CSS variables |
| Google Fonts | Playfair Display + DM Sans |
| Open Library API | Book cover images |

## Setup Instructions

### Prerequisites
- Node.js 16+ and npm

### Installation

```bash
# 1. Clone the repository
git clone https://github.com/YOUR_USERNAME/bookhive.git
cd bookhive

# 2. Install dependencies
npm install

# 3. Start development server
npm start
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Build for Production

```bash
npm run build
```

### Deploy to GitHub Pages

```bash
# Add to package.json: "homepage": "https://YOUR_USERNAME.github.io/bookhive"
npm install --save-dev gh-pages
# Add scripts: "predeploy": "npm run build", "deploy": "gh-pages -d build"
npm run deploy
```

## Project Structure

```
src/
├── components/
│   ├── Navbar.jsx        # Sticky navigation with mobile hamburger
│   └── BookCard.jsx      # Book card + modal components
├── pages/
│   ├── Home.jsx          # Landing page
│   ├── Collection.jsx    # Full book library with search/filter
│   ├── About.jsx         # About us + team
│   └── Contact.jsx       # Contact form
├── data/
│   └── books.js          # Book data and genre list
├── App.jsx               # Router setup + layout
├── App.css               # Global design system
└── index.js              # React entry point
```

## Screenshots

> Add screenshots of your deployed app here.

| Home | Collection | About | Contact |
|------|-----------|-------|---------|
| ![Home](screenshots/home.png) | ![Collection](screenshots/collection.png) | ![About](screenshots/about.png) | ![Contact](screenshots/contact.png) |

## Group Contribution

| Member | Student ID | Contribution |
|--------|-----------|-------------|
| Amal Farhat | XXXXX | React components, routing, styling |
| Leen Shehadi | XXXXX | UI/UX design, About page, data |

## License

This project was created for educational purposes as part of a web development course.
