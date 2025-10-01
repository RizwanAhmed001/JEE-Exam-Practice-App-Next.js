// app/dashboard/page.tsx
"use client";

import { useState } from "react";

type Question = {
  id: number;
  question: string;
  options: string[];
  correct: number; // index of correct answer
};

const questions: Question[] =  [
  {
    id: 1,
    question: "What is the value of 2 + 2?",
    options: ["3", "4", "5", "6"],
    correct: 1,
  },
  {
    id: 2,
    question: "The gravitational constant (G) is approximately:",
    options: ["6.67 × 10⁻¹¹ Nm²/kg²", "9.8 m/s²", "3 × 10⁸ m/s", "1.6 × 10⁻¹⁹ C"],
    correct: 0,
  },
  {
    id: 3,
    question: "What is the capital of India?",
    options: ["Mumbai", "Delhi", "Bangalore", "Chennai"],
    correct: 1,
  },
  {
    id: 4,
    question: "The chemical formula for water is:",
    options: ["H2", "H2O", "O2", "CO2"],
    correct: 1,
  },
  {
    id: 5,
    question: "Speed of light in vacuum is approximately:",
    options: ["3 × 10⁸ m/s", "3 × 10⁶ m/s", "1 × 10⁸ m/s", "9.8 m/s²"],
    correct: 0,
  },
  {
    id: 6,
    question: "Which gas is most abundant in the Earth's atmosphere?",
    options: ["Oxygen", "Nitrogen", "Carbon Dioxide", "Hydrogen"],
    correct: 1,
  },
  {
    id: 7,
    question: "If acceleration is constant, velocity is:",
    options: ["Constant", "Changing", "Zero", "Increasing only"],
    correct: 1,
  },
  {
    id: 8,
    question: "What is the SI unit of electric current?",
    options: ["Volt", "Ampere", "Ohm", "Watt"],
    correct: 1,
  },
  {
    id: 9,
    question: "In which year was JEE Main first conducted?",
    options: ["2002", "2013", "2019", "2020"],
    correct: 1,
  },
  {
    id: 10,
    question: "Who proposed the theory of relativity?",
    options: ["Newton", "Einstein", "Maxwell", "Bohr"],
    correct: 1,
  },
];

export default function Dashboard() {
  const [selectedAnswers, setSelectedAnswers] = useState<number[]>([]);

  const handleSelect = (questionId: number, optionIndex: number) => {
    setSelectedAnswers((prev) => {
      const updated = [...prev];
      updated[questionId] = optionIndex;
      return updated;
    });
  };

  return (
    <main className="p-6">
      <h1 className="text-3xl font-bold mb-6">Dashboard - JEE Practice</h1>
      <div className="space-y-6">
        {questions.map((question) => (
          <div key={question.id} className="p-4 border rounded-lg shadow">
            <h2 className="font-semibold mb-3">{question.question}</h2>
            <div className="space-y-2">
              {question.options.map((option, idx) => {
                const isSelected = selectedAnswers[question.id] === idx;
                const isCorrect = question.correct === idx;
                return (
                  <button
                    key={idx}
                    className={`w-full p-2 border rounded text-left text-black ${
                      isSelected
                        ? isCorrect
                          ? "bg-green-200 border-green-500"
                          : "bg-red-200 border-red-500"
                        : "bg-white hover:bg-gray-100"
                    }`}
                    onClick={() => handleSelect(question.id, idx)}
                  >
                    {option}
                  </button>
                );
              })}
            </div>
          </div>
        ))}
      </div>
    </main>
  );
}
