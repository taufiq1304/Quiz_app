import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

export default function QuestionsList() {
  const [questions, setQuestions] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState("");
  const [answers, setAnswers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    const fetchQuestions = async () => {
      try {
        const response = await fetch(
          "http://localhost:5000/api/1.0/questions"
        );

        if (!response.ok) {
          throw new Error("Failed to fetch questions");
        }

        const data = await response.json();
        setQuestions(data.questions || []);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchQuestions();
  }, []);

  const nextQuestion = async () => {
    if (!selectedOption) {
      alert("Please select an option");
      return;
    }

    const currentAnswer = {
      question_id: question.question_id,
      option_id: Number(selectedOption),
    };

    const updatedAnswers = [
      ...answers.filter(
        (answer) => answer.question_id !== question.question_id
      ),
      currentAnswer,
    ];

    if (currentIndex < questions.length - 1) {
      setAnswers(updatedAnswers);
      setCurrentIndex((prev) => prev + 1);
      setSelectedOption("");
    } else {
      const userId = localStorage.getItem("user_id");

      if (!userId) {
        alert("Please login again");
        navigate("/login");
        return;
      }

      try {
        setSubmitting(true);

        const response = await fetch("http://localhost:5000/api/1.0/submit", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            user_id: Number(userId),
            answers: updatedAnswers,
          }),
        });

        const data = await response.json();

        if (!response.ok || !data.success) {
          throw new Error(data.message || "Failed to submit quiz");
        }

        navigate("/result", {
          state: {
            score: data.marks,
            totalQuestions: questions.length,
          },
        });
      } catch (err) {
        alert(err.message);
      } finally {
        setSubmitting(false);
      }
    }
  };

  if (loading) return <p>Loading questions...</p>;
  if (error) return <p>Error: {error}</p>;
  if (!questions.length) return <p>No questions found.</p>;

  const question = questions[currentIndex];

  return (
    <div className="quiz-container">
      <div className="quiz-card">
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "20px" }}>
          <span style={{ fontSize: "0.9rem", fontWeight: "600", color: "#6366f1", letterSpacing: "1px", textTransform: "uppercase" }}>
            Quiz Challenge
          </span>
          <span style={{ fontSize: "0.9rem", color: "#94a3b8", fontWeight: "600" }}>
            {currentIndex + 1} / {questions.length}
          </span>
        </div>

        {/* Progress Bar */}
        <div style={{ width: "100%", height: "6px", backgroundColor: "rgba(255,255,255,0.05)", borderRadius: "3px", marginBottom: "30px", overflow: "hidden" }}>
          <div style={{
            height: "100%",
            width: `${((currentIndex + 1) / questions.length) * 100}%`,
            background: "linear-gradient(90deg, #6366f1, #38bdf8)",
            transition: "width 0.3s ease"
          }} />
        </div>

        <h2 style={{ fontSize: "1.3rem", fontWeight: "700", textAlign: "left", lineHeight: "1.5", marginBottom: "24px", minHeight: "60px" }}>
          {question.question}
        </h2>

        <div style={{ marginBottom: "30px" }}>
          {question.options?.slice(0, 4).map((option) => {
            const isSelected = selectedOption === String(option.option_id);
            return (
              <label
                key={option.option_id}
                className={`option-label ${isSelected ? "selected" : ""}`}
              >
                <input
                  type="radio"
                  name={`question-${question.question_id}`}
                  value={option.option_id}
                  checked={isSelected}
                  onChange={(event) => setSelectedOption(event.target.value)}
                />
                {option.option_text}
              </label>
            );
          })}
        </div>

        <div>
          <button onClick={nextQuestion} disabled={submitting}>
            {currentIndex === questions.length - 1
              ? submitting
                ? "Submitting..."
                : "Submit Quiz"
              : "Submit & Continue"}
          </button>
        </div>
      </div>
    </div>
  );
}
