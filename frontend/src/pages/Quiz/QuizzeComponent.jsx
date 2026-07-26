import React, { useContext, useEffect, useState } from "react";
import { AuthContext } from "../../context/AuthContext";
import axios from "axios";
import AddQuiz from "../../components/Quiz/AddQuiz";
import QuizApp from "../../components/Quiz/QuizApp";

const QuizzeComponent = () => {
  const { user, logout } = useContext(AuthContext);
  const [data, setData] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await axios.get(
          window.BACKEND_URL + "/api/dashboard",
          {
            headers: { Authorization: `Bearer ${user.token}` },
          }
        );
        setData(response.data);
      } catch (error) {
        console.error("Error fetching protected data:", error);
        logout();
      }
    };
    if (user) fetchData();
  }, [user, logout]);
  return data?.userId?.role === "student" ? (
    <div className="min-h-screen bg-gray-100">
      <QuizApp />
    </div>
  ) : (
    <AddQuiz />
  );
};

export default QuizzeComponent;
