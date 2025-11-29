import React from "react";
import "./Books.css";

const books = [
  // Quant / Maths
  {
    title: "Arithmetic",
    img: "https://images.pexels.com/photos/102032/pexels-photo-102032.jpeg?auto=compress&w=500",
  },
  {
    title: "Quantitative Aptitude",
    img: "https://images.pexels.com/photos/590561/pexels-photo-590561.jpeg?auto=compress&w=500",
  },

  // General Awareness
  {
    title: "General Awareness",
    img: "https://images.unsplash.com/photo-1528207776546-365bb710ee93?w=500",
  },
  {
    title: "Current Affairs",
    img: "https://images.unsplash.com/photo-1581092580497-e0d23cbdf1dc?w=500",
  },

  // English
  {
    title: "English Grammar",
    img: "https://images.unsplash.com/photo-1519682337058-a94d519337bc?w=500",
  },
  {
    title: "English Vocabulary",
    img: "https://images.unsplash.com/photo-1517849845537-4d257902454a?w=500",
  },

  // General Knowledge
  {
    title: "General Knowledge",
    img: "https://images.unsplash.com/photo-1521587760476-6c12a4b040da?w=500",
  },
  {
    title: "World General Facts",
    img: "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=500",
  },

  // Reasoning
  {
    title: "Logical Reasoning",
    img: "https://images.unsplash.com/photo-1551836022-4c4c79ecde51?w=500",
  },
  {
    title: "Analytical Reasoning",
    img: "https://images.unsplash.com/photo-1509223197845-458d87318791?w=500",
  },

  // History
  {
    title: "Indian History",
    img: "https://images.unsplash.com/photo-1504199367642-35d0a4f8556e?w=500",
  },
  {
    title: "World History",
    img: "https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?w=500",
  },

  // Geography
  {
    title: "Indian Geography",
    img: "https://images.unsplash.com/photo-1502920917128-1aa500764b43?w=500",
  },
  {
    title: "World Geography",
    img: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?w=500",
  },

  // Science
  {
    title: "General Science",
    img: "https://images.unsplash.com/photo-1505666287802-931dc83948e1?w=500",
  },
  {
    title: "Physics Basics",
    img: "https://images.unsplash.com/photo-1509223197845-458d87318791?w=500",
  },

  // Competitive Exams
  {
    title: "SSC Exam Guide",
    img: "https://images.pexels.com/photos/256417/pexels-photo-256417.jpeg?auto=compress&w=500",
  },
  {
    title: "Banking Exam Prep",
    img: "https://images.unsplash.com/photo-1503676382389-4809596d5290?w=500",
  },
  {
    title: "UPSC Basics",
    img: "https://images.unsplash.com/photo-1517730114765-324f0b54c5fa?w=500",
  },
];

export default function Books() {
  return (
    <div className="books-page">
      <header className="books-header">
        <h1>📚 Library Collection</h1>
        <p>Study Material for Competitive Exams</p>
      </header>

      <div className="books-grid">
        {books.map((book, index) => (
          <div key={index} className="book-card">
            <img src={book.img} alt={book.title} className="book-img" />
            <div className="book-title">{book.title}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
