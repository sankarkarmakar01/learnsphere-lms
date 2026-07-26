import axios from "axios";
import React, { useEffect, useState } from "react";
import { createContext } from "react";

const QuizContext = createContext();

export default function QuizHolder(props) {
  const [start, setStart] = useState(false);
  const [exit, setExit] = useState(false);
  const [correct, setCorrect] = useState(0);
  const [userName, setUserName] = useState("");
  const [quizzes, setQuizzes] = useState([]);
  const [currentQuiz, setCurrentQuiz] = useState(0);
  const [selectedOption, setSelectedOption] = useState(null);
  const [showResult, setShowResult] = useState(false);

  useEffect(() => {
    const fetchQuizzes = async () => {
      try {
        const response = await axios.get(window.BACKEND_URL + "/api/quizzes");
        setQuizzes(response.data);
      } catch (error) {
        console.error("Error fetching quizzes:", error);
      }
    };
    fetchQuizzes();
  }, []);

  const handleOptionSelect = (option) => {
    setSelectedOption(option);
  };

  const handleSubmit = () => {
    if (selectedOption === quizzes[currentQuiz].correctAnswer) {
      setCorrect((prev) => prev + 1);
    }

    if (currentQuiz < quizzes.length - 1) {
      setCurrentQuiz(currentQuiz + 1);
      setSelectedOption(null);
    } else {
      setShowResult(true);
    }
  };

  const resetQuiz = () => {
    setCurrentQuiz(0);
    setCorrect(0);
    setSelectedOption(null);
    setShowResult(false);
  };

  return (
    <QuizContext.Provider
      value={{
        start,
        exit,
        setStart,
        setExit,
        quizzes,
        correct,
        setCorrect,
        userName,
        setUserName,
        currentQuiz,
        setCurrentQuiz,
        selectedOption,
        setSelectedOption,
        showResult,
        setShowResult,
        handleOptionSelect,
        handleSubmit,
        resetQuiz,
      }}
    >
      {props.children}
    </QuizContext.Provider>
  );
}

export { QuizContext };
