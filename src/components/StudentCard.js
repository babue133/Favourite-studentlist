// StudentCard.js

import React from "react";

function StudentCard({
  student,
  buttonText,
  buttonAction,
}) {
  return (
    <div className="card">

      <img
        src={student.image}
        alt={student.name}
        className="student-image"
      />

      <h3>{student.name}</h3>

      <p>Roll No: {student.id}</p>

      <button
        className={
          buttonText === "Remove"
            ? "remove-btn"
            : "add-btn"
        }
        onClick={buttonAction}
      >
        {buttonText}
      </button>

    </div>
  );
}

export default StudentCard;