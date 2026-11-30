
"use client";

import { useState } from "react";
import styles from "./Quiz.module.css";

const questions = [
  {
    question: "In 2018, who turned part of Kond into an open-air gallery?",
    choices: [
      "Sergey Navasardyan (Yerevantropics)",
      "Banksy",
      "The Berlin Wall artists",
    ],
    answer: 0,
  },
  {
    question:
      "What was announced in 2021 involving Yerevan Municipality and the Friedrich Naumann Foundation?",
    choices: [
      "A graffiti ban",
      "A contest for large murals on designated walls",
      "A new gallery in Kond",
    ],
    answer: 1,
  },
  {
    question: "What is the East Side Gallery?",
    choices: [
      "A legal mural program in Philadelphia",
      "A stretch of the Berlin Wall painted after 1989",
      "A Singapore law",
    ],
    answer: 1,
  },
  {
    question: "What happened to the 5Pointz building in 2013?",
    choices: [
      "It was whitewashed by its owner",
      "It was turned into a museum",
      "It was moved to Berlin",
    ],
    answer: 0,
  },
  {
    question:
      "Which city is described as having a mural program that redirected graffiti writers toward public murals?",
    choices: ["Singapore", "Yerevan", "Philadelphia"],
    answer: 2,
  },
];

export default function Quiz() {
  const [started, setStarted] = useState(false);
  const [current, setCurrent] = useState(0);
  const [selected, setSelected] = useState(null);
  const [answers, setAnswers] = useState({});
  const [finished, setFinished] = useState(false);

  const score = questions.reduce(
    (total, q, i) => total + (answers[i] === q.answer ? 1 : 0),
    0
  );

  const question = questions[current];

  function chooseAnswer(index) {
    if (selected !== null) return;

    setSelected(index);
    setAnswers((prev) => ({
      ...prev,
      [current]: index,
    }));
  }

  function nextQuestion() {
    if (current === questions.length - 1) {
      setFinished(true);
      return;
    }

    setCurrent((prev) => prev + 1);
    setSelected(null);
  }

  function restartQuiz() {
    setStarted(false);
    setCurrent(0);
    setSelected(null);
    setAnswers({});
    setFinished(false);
  }

  return (
    <main className={styles.page}>
      <div className={styles.wrapper}>
        <header className={styles.header}>
          <p className={styles.kicker}>
            ART OR VANDALISM · CHALLENGE
          </p>

          <h1>THE STREET ART QUIZ</h1>

          <p className={styles.headerText}>
            How much do you remember about the exhibition?
          </p>
        </header>

        {!started && !finished && (
          <section className={styles.intro}>
            <span className={styles.introLabel}>
              YOUR CHALLENGE STARTS HERE
            </span>

            <h2>
              DID YOU
              <br />
              <span>PAY ATTENTION?</span>
            </h2>

            <p>
              Five questions. One exhibition.
              <br />
              How much do you really remember?
            </p>

            <div className={styles.introMeta}>
              <span>05 QUESTIONS</span>
              <span>NO SECOND CHANCES</span>
            </div>

            <button
              className={styles.button}
              onClick={() => setStarted(true)}
            >
              START THE QUIZ <span>↗</span>
            </button>
          </section>
        )}

        {started && !finished && (
          <section className={styles.quiz}>
            <div className={styles.progressInfo}>
              <span>
                QUESTION {String(current + 1).padStart(2, "0")}
              </span>

              <span>
                {String(questions.length).padStart(2, "0")}
              </span>
            </div>

            <div className={styles.progressTrack}>
              <div
                className={styles.progressBar}
                style={{
                  width: `${((current + 1) / questions.length) * 100}%`,
                }}
              />
            </div>

            <article className={styles.card}>
              <span className={styles.questionLabel}>
                QUESTION {current + 1}
              </span>

              <h2>{question.question}</h2>

              <div className={styles.choices}>
                {question.choices.map((choice, index) => {
                  const isSelected = selected === index;
                  const isCorrect = index === question.answer;
                  const showFeedback = selected !== null;

                  let choiceClass = styles.choice;

                  if (showFeedback && isCorrect) {
                    choiceClass += ` ${styles.correct}`;
                  } else if (isSelected && !isCorrect) {
                    choiceClass += ` ${styles.wrong}`;
                  } else if (isSelected) {
                    choiceClass += ` ${styles.selected}`;
                  }

                  return (
                    <button
                      key={index}
                      className={choiceClass}
                      onClick={() => chooseAnswer(index)}
                      disabled={selected !== null}
                    >
                      <span className={styles.choiceLetter}>
                        {String.fromCharCode(65 + index)}
                      </span>

                      <span className={styles.choiceText}>
                        {choice}
                      </span>

                      {showFeedback && isCorrect && (
                        <span className={styles.choiceIcon}>✓</span>
                      )}

                      {isSelected && !isCorrect && (
                        <span className={styles.choiceIcon}>×</span>
                      )}
                    </button>
                  );
                })}
              </div>

              {selected !== null && (
                <div className={styles.feedback}>
                  <p className={styles.feedbackTitle}>
                    {selected === question.answer
                      ? "CORRECT!"
                      : "NOT QUITE!"}
                  </p>

                  <p>
                    {selected === question.answer
                      ? "Nice! You remembered that one."
                      : "The correct answer is highlighted above."}
                  </p>
                </div>
              )}
            </article>

            {selected !== null && (
              <button
                className={styles.button}
                onClick={nextQuestion}
              >
                {current === questions.length - 1
                  ? "SEE MY RESULT"
                  : "NEXT QUESTION"}
                <span>↗</span>
              </button>
            )}
          </section>
        )}

        {finished && (
          <section className={styles.result}>
            <p className={styles.resultLabel}>CHALLENGE COMPLETED</p>

            <h2>YOUR SCORE</h2>

            <div className={styles.score}>
              <span>{score}</span>
              <span className={styles.scoreDivider}>/</span>
              <span className={styles.scoreTotal}>
                {questions.length}
              </span>
            </div>

            <h3>
              {score === 5
                ? "STREET ART EXPERT!"
                : score >= 3
                ? "NOT BAD AT ALL!"
                : "TIME TO EXPLORE AGAIN!"}
            </h3>

            <p className={styles.resultText}>
              {score === 5
                ? "Perfect score. You paid attention to every detail."
                : score >= 3
                ? "Good job! You know quite a bit about the exhibition."
                : "Explore the exhibition again and see what you missed."}
            </p>

            <button
              className={styles.button}
              onClick={restartQuiz}
            >
              PLAY AGAIN <span>↗</span>
            </button>
          </section>
        )}
      </div>
    </main>
  );
}
