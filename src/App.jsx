import { useState } from "react";
import "./App.css";

function App() {
  const [page, setPage] = useState("question");

  return (
    <div className="container">

      {/* First Question */}
      {page === "question" && (
        <div className="card first-card">
          <div className="question-number">Question 01</div>

          <div className="icon">🤔</div>

          <h1>Do you have a problem in life?</h1>

          <p className="subtitle">Choose your answer</p>

          <div className="buttons">
            <button
              className="yes-btn"
              onClick={() => setPage("secondQuestion")}
            >
              Yes
            </button>

            <button
              className="no-btn"
              onClick={() => setPage("worryPage")}
            >
              No
            </button>
          </div>
        </div>
      )}

      {/* Second Question */}
      {page === "secondQuestion" && (
        <div className="card second-card">
          <div className="question-number second-number">
            Question 02
          </div>

          <div className="icon second-icon">💡</div>

          <h1>Can you do something about it?</h1>

          <p className="subtitle">
            Think about it for a moment...
          </p>

          <div className="buttons">
            <button
              className="yes-btn"
              onClick={() => setPage("worryPage")}
            >
              Yes, I Can
            </button>

            <button
              className="no-btn"
              onClick={() => setPage("worryPage")}
            >
              No, I Can't
            </button>
          </div>
        </div>
      )}

      {/* Final Page */}
      {page === "worryPage" && (
        <div className="card final-card">
          <div className="final-icon">😌</div>

          <h1>Then Why Worry?</h1>

          <p className="final-text">
            Everything will be okay.
          </p>

          <button
            className="restart-btn"
            onClick={() => setPage("question")}
          >
            Start Again
          </button>
        </div>
      )}

    </div>
  );
}

export default App;