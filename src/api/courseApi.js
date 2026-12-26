import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:8080",
});

export const getCourses = () => {
  return API.get("/courses");
};

export const getStudents = () => {
  return API.get("/courses/enrolled");
};

export const registerStudent = (data) => {
  return API.post("/course/register", null, {
    params: {
      name: data.name,
      email: data.email,
      course: data.course,
    },
  });
};