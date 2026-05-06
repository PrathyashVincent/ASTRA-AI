const BASE_URL = "http://127.0.0.1:8000/api";

export const getLesson = async (topic) => {
  const res = await fetch(`${BASE_URL}/lesson/`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ topic }),
  });

  return res.json();
};

export const getQuiz = async (topic, previous_score = 0) => {
  const res = await fetch(`${BASE_URL}/quiz/`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ topic, previous_score }),
  });

  return res.json();
};