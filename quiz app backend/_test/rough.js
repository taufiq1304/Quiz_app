// import { useEffect, useState } from "react";

// export default function QuestionsList() {
//   const [question, setQuestion] = useState(null);
//   const [selectedOption, setSelectedOption] = useState("");
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState("");

//   useEffect(() => {
//     const fetchQuestions = async () => {
//       try {
//         const response = await fetch("http://localhost:5000/api/1.0/questions");

//         if (!response.ok) {
//           throw new Error("Failed to fetch questions");
//         }

//         const data = await response.json();
//         setQuestion(data.questions?.[0] || null);
//       } catch (err) {
//         setError(err.message);
//       } finally {
//         setLoading(false);
//       }
//     };

//     fetchQuestions();
//   }, []);

//   const nextQuestion = ()=>{
//     console.log("reacheadddd")
//     setQuestion()
//   }

//   if (loading) return <p>Loading questions...</p>;
//   if (error) return <p>Error: {error}</p>;
//   if (!question) return <p>No questions found.</p>;

//   return (
//     <>
//       <div>
//         <h2>{question.question}</h2>

//         {question.options?.slice(0, 4).map((option) => (
//           <label
//             key={option.option_id}
//             style={{
//               display: "block",
//               marginBottom: "12px",
//               cursor: "pointer",
//             }}
//           >
//             <input
//               type="radio"
//               name={`question-${question.question_id}`}
//               value={option.option_id}
//               checked={selectedOption === String(option.option_id)}
//               onChange={(event) => setSelectedOption(event.target.value)}
//               style={{ marginRight: "8px" }}
//             />
//             {option.option_text}
//           </label>
//         ))}
//       </div>

//       <div>
//        <button onClick={nextQuestion}> Submit & Continue</button>   
//       </div>
//     </>

//   );
// }
