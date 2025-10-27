import React, { useState, useEffect } from "react";
import lessons from "./icao_lessons.json"; // your JSON file (place in src folder)

function App() {
  const [currentLesson, setCurrentLesson] = useState(0);
  const [isSpeaking, setIsSpeaking] = useState(false);

  const lesson = lessons[currentLesson];

  const speak = (text) => {
    if (!window.speechSynthesis) {
      alert("Sorry, your browser does not support speech synthesis.");
      return;
    }

    // Stop any ongoing speech
    window.speechSynthesis.cancel();

    const utterance = new SpeechSynthesisUtterance(text);
    utterance.rate = 1; // speed
    utterance.pitch = 1;
    utterance.lang = "en-US";

    utterance.onstart = () => setIsSpeaking(true);
    utterance.onend = () => setIsSpeaking(false);

    window.speechSynthesis.speak(utterance);
  };

  const stopSpeaking = () => {
    window.speechSynthesis.cancel();
    setIsSpeaking(false);
  };

  const nextLesson = () => {
    stopSpeaking();
    if (currentLesson < lessons.length - 1) {
      setCurrentLesson(currentLesson + 1);
    } else {
      alert("You've completed all lessons!");
    }
  };

  useEffect(() => {
    stopSpeaking(); // Stop speech when switching lessons
  }, [currentLesson]);

  return (
    <div style={styles.container}>
      <h1 style={styles.title}>📘 ICAO Voice Lessons</h1>
      <div style={styles.lessonBox}>
        <h2>{lesson.title}</h2>
        <p><strong>Summary:</strong> {lesson.summary}</p>
        <div style={styles.textBox}>{lesson.content}</div>
      </div>

      <div style={styles.buttons}>
        <button
          onClick={() => speak(`${lesson.title}. ${lesson.summary}. ${lesson.content}`)}
          disabled={isSpeaking}
          style={styles.btnSpeak}
        >
          🔊 {isSpeaking ? "Speaking..." : "Play Lesson"}
        </button>

        <button onClick={stopSpeaking} style={styles.btnStop}>
          ⏹ Stop
        </button>

        <button onClick={nextLesson} style={styles.btnNext}>
          ⏭ Next Lesson
        </button>
      </div>

      <p style={styles.footer}>
        Lesson {currentLesson + 1} of {lessons.length}
      </p>
    </div>
  );
}

const styles = {
  container: {
    fontFamily: "Arial, sans-serif",
    maxWidth: "800px",
    margin: "auto",
    padding: "20px",
    lineHeight: "1.6"
  },
  title: { textAlign: "center", marginBottom: "20px" },
  lessonBox: {
    background: "#f5f5f5",
    borderRadius: "10px",
    padding: "20px",
    boxShadow: "0 2px 5px rgba(0,0,0,0.1)"
  },
  textBox: {
    whiteSpace: "pre-wrap",
    marginTop: "10px"
  },
  buttons: {
    display: "flex",
    justifyContent: "space-between",
    marginTop: "20px"
  },
  btnSpeak: { background: "#4caf50", color: "white", padding: "10px 20px", border: "none", borderRadius: "5px" },
  btnStop: { background: "#f44336", color: "white", padding: "10px 20px", border: "none", borderRadius: "5px" },
  btnNext: { background: "#2196f3", color: "white", padding: "10px 20px", border: "none", borderRadius: "5px" },
  footer: { textAlign: "center", marginTop: "15px", color: "#666" }
};

export default App;
