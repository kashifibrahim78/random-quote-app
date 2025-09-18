import { useEffect, useState } from "react";

const QUOTES = [
  { text: "The only way to do great work is to love what you do.", author: "Steve Jobs" },
  { text: "Be yourself; everyone else is already taken.", author: "Oscar Wilde" },
  { text: "Simplicity is the ultimate sophistication.", author: "Leonardo da Vinci" },
  { text: "Do what you can, with what you have, where you are.", author: "Theodore Roosevelt" },
  { text: "The journey of a thousand miles begins with one step.", author: "Lao Tzu" }
];

export default function App() {
  const [quote, setQuote] = useState({ text: "", author: "" });

  const getRandomQuote = () => {
    const random = QUOTES[Math.floor(Math.random() * QUOTES.length)];
    setQuote(random);
  };

  useEffect(() => {
    getRandomQuote();
  }, []);

  return (
    <div style={{ fontFamily: "sans-serif", textAlign: "center", marginTop: "50px" }}>
      <h1>Random Quote Generator</h1>
      <p style={{ fontSize: "20px", margin: "20px 0" }}>“{quote.text}”</p>
      <p style={{ fontWeight: "bold", marginBottom: "20px" }}>— {quote.author}</p>
      <button
        onClick={getRandomQuote}
        style={{ padding: "10px 20px", fontSize: "16px", cursor: "pointer" }}
      >
        New Quote
      </button>
    </div>
  );
}
