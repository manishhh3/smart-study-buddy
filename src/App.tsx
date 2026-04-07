import React, { useState } from "react";

function App() {
  const [activeTab, setActiveTab] = useState("home");

  const navItems = [
    { key: "home", label: "Home" },
    { key: "summary", label: "Summary" },
    { key: "flashcards", label: "Flashcards" },
    { key: "quiz", label: "Quiz" },
    { key: "progress", label: "Progress" },
    { key: "daily", label: "Daily Challenge" },
    { key: "planner", label: "Planner" },
    { key: "exam", label: "Exam Prediction" },
    { key: "mistakes", label: "Mistake Analyzer" },
  ];

  const renderContent = () => {
    switch (activeTab) {
      case "summary":
        return (
          <div className="p-6 bg-white rounded-lg shadow">
            <h2 className="text-2xl font-bold mb-4">📘 Summary</h2>
            <ul className="list-disc pl-6 space-y-2 text-gray-700">
              <li>Algorithm: Step‑by‑step procedure to solve problems.</li>
              <li>Ohm’s Law: Voltage = Current × Resistance.</li>
              <li>Thermodynamics: Energy cannot be created or destroyed.</li>
              <li>Concrete: Composite material used in Civil Engineering.</li>
              <li>Polymerization: Joining monomers to form polymers.</li>
            </ul>
          </div>
        );
      case "flashcards":
        return (
          <div className="p-6 bg-white rounded-lg shadow">
            <h2 className="text-2xl font-bold mb-4">🎯 Flashcards</h2>
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-blue-100 p-4 rounded-lg">Q: Define Algorithm<br/>A: Step‑by‑step procedure</div>
              <div className="bg-green-100 p-4 rounded-lg">Q: Ohm’s Law?<br/>A: V = IR</div>
              <div className="bg-yellow-100 p-4 rounded-lg">Q: 1st Law of Thermodynamics?<br/>A: Energy conservation</div>
              <div className="bg-pink-100 p-4 rounded-lg">Q: Polymerization?<br/>A: Joining monomers</div>
            </div>
          </div>
        );
      case "quiz":
        return (
          <div className="p-6 bg-white rounded-lg shadow">
            <h2 className="text-2xl font-bold mb-4">📝 Quiz</h2>
            <ol className="list-decimal pl-6 space-y-4 text-gray-700">
              <li>Which formula defines Ohm’s Law?<br/>a) V=IR ✅<br/>b) P=VI<br/>c) F=ma</li>
              <li>What is the first law of thermodynamics?<br/>a) Energy is conserved ✅<br/>b) Entropy always increases<br/>c) Heat flows from cold to hot</li>
              <li>Concrete is primarily used in?<br/>a) Civil Engineering ✅<br/>b) Chemistry<br/>c) Computer Science</li>
            </ol>
          </div>
        );
      case "progress":
        return (
          <div className="p-6 bg-white rounded-lg shadow">
            <h2 className="text-2xl font-bold mb-4">📈 Progress Tracker</h2>
            <ul className="space-y-2">
              <li>✅ Algorithms — Mastered</li>
              <li>🔄 Thermodynamics — To Review</li>
              <li>✅ Ohm’s Law — Mastered</li>
              <li>🔄 Polymerization — To Review</li>
            </ul>
          </div>
        );
      case "daily":
        return (
          <div className="p-6 bg-white rounded-lg shadow">
            <h2 className="text-2xl font-bold mb-4">🔥 Daily Challenge</h2>
            <p className="text-lg text-gray-700 mb-4">
              Derive the formula for kinetic energy and explain its physical meaning.
            </p>
            <p className="italic text-gray-600">Tip: Relate energy to motion and mass.</p>
          </div>
        );
      case "planner":
        return (
          <div className="p-6 bg-white rounded-lg shadow">
            <h2 className="text-2xl font-bold mb-4">📅 Study Planner</h2>
            <ul className="list-disc pl-6 space-y-2 text-gray-700">
              <li>Day 1‑10: Summaries of all notes</li>
              <li>Day 11‑20: Flashcards practice</li>
              <li>Day 21‑25: Quizzes + Mistake Analysis</li>
              <li>Day 26‑30: Full revision + mock test</li>
            </ul>
            <p className="mt-4 text-green-700 font-semibold">✅ You’re on track. Small steps matter!</p>
          </div>
        );
      case "exam":
        return (
          <div className="p-6 bg-white rounded-lg shadow">
            <h2 className="text-2xl font-bold mb-4">🎯 Exam Prediction Mode</h2>
            <ul className="space-y-2 text-gray-700">
              <li>[🔥 High Probability] Explain Ohm’s Law with example.</li>
              <li>[⚠️ Moderate Probability] Discuss entropy in thermodynamics.</li>
              <li>[🔥 High Probability] Define Algorithm with real‑world application.</li>
            </ul>
          </div>
        );
      case "mistakes":
        return (
          <div className="p-6 bg-white rounded-lg shadow">
            <h2 className="text-2xl font-bold mb-4">❌ Mistake Analyzer</h2>
            <p className="text-lg text-gray-700 mb-2">Q: Which formula defines Ohm’s Law?</p>
            <p className="text-gray-700">You chose: P=VI ❌</p>
            <p className="text-green-700">Correct Answer: V=IR ✅</p>
            <p className="mt-4 text-gray-700">Explanation: Ohm’s Law relates voltage, current, and resistance. P=VI is Power formula, not Ohm’s Law.</p>
            <p className="italic text-gray-600 mt-2">Exam Tip: Always connect formulas to their physical meaning.</p>
          </div>
        );
      default:
        return (
          <div className="text-center py-20">
            <h2 className="text-4xl font-bold mb-4">Your AI Study Partner</h2>
            <p className="text-lg mb-6 text-gray-700">
              Generate instant summaries, flashcards, and quizzes from your notes.
            </p>
            <button
              onClick={() => setActiveTab("summary")}
              className="px-6 py-3 bg-blue-600 text-white rounded-lg shadow hover:bg-blue-700"
            >
              Generate Study Materials
            </button>
          </div>
        );
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-gray-50 text-gray-900">
      {/* Navbar */}
      <header className="bg-blue-600 text-white shadow">
        <div className="container mx-auto px-6 py-4 flex justify-between items-center">
          <h1 className="text-2xl font-bold">Smart Study Buddy</h1>
          <nav className="space-x-6">
            {navItems.map((item) => (
              <button
                key={item.key}
                onClick={() => setActiveTab(item.key)}
                className={`hover:underline ${
                  activeTab === item.key ? "font-semibold underline" : ""
                }`}
              >
                {item.label}
              </button>
            ))}
          </nav>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-grow container mx-auto px-6 py-10">{renderContent()}</main>

      {/* Footer */}
      <footer className="bg-gray-800 text-gray-200 py-6 text-center">
        <p>© 2026 Smart Study Buddy. All rights reserved.</p>
      </footer>
    </div>
  );
}

export default App;