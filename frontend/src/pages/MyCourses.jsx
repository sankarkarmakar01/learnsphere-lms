import React, { useEffect, useState, useContext } from "react";
import axios from "axios";
import MyCourseCard from "../components/MyCourses/MyCourseCard";
import { AuthContext } from "../context/AuthContext";

const MyCourses = () => {
  const { user } = useContext(AuthContext);
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchCourses = async () => {
      if (!user) return;
      try {
        const res = await axios.get(
          window.BACKEND_URL + "/api/purchased-courses",
          {
            headers: { Authorization: `Bearer ${user.token}` },
          }
        );
        setCourses(res.data);
      } catch (err) {
        console.error("Error fetching courses:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchCourses();
  }, [user]);

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-screen bg-gray-100">
        <p className="text-gray-500 animate-pulse text-xl">
          Loading courses...
        </p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <h1 className="text-3xl font-bold text-center mb-8">Purchased Courses</h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {courses.map((course) => (
          <MyCourseCard key={course._id} course={course} />
        ))}
      </div>
    </div>
  );
};

export default MyCourses;
