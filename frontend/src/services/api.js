import axios from "axios";

export const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;

// Fetch courses for the given semester
export const fetchCourses = async (semester, signal) => {
  const { data } = await axios.get(`${API_BASE_URL}/courses`, {
    params: { semester },
    signal,
  });
  return data;
};
