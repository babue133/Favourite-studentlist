// StudentList.js

import React, {
  useContext,
} from "react";

import { StudentContext }
from "../context/StudentContext";

import StudentCard
from "../components/StudentCard";

function StudentList() {

  const {
    favourites,
    addFavourite,
    removeFavourite,
  } = useContext(StudentContext);

  const students = [

    {
      id: 101,
      name: "Arun",
      image:
        "https://cdn-icons-png.flaticon.com/512/4140/4140048.png",
    },

    {
      id: 102,
      name: "Priya",
      image:
        "https://cdn-icons-png.flaticon.com/512/4140/4140051.png",
    },

    {
      id: 103,
      name: "Kavin",
      image:
        "https://cdn-icons-png.flaticon.com/512/4140/4140061.png",
    },

    {
      id: 104,
      name: "Meena",
      image:
        "https://cdn-icons-png.flaticon.com/512/4140/4140075.png",
    },

    {
      id: 105,
      name: "Rahul",
      image:
        "https://cdn-icons-png.flaticon.com/512/4140/4140047.png",
    },
  ];

  return (
    <div className="container">

      {/* Banner */}

      <div className="banner">

        <div>

          <h1>
            Welcome Back! 👋
          </h1>

          <p>
            Add students to your
            favourite list and
            manage them easily.
          </p>

        </div>

        <img
          src="https://cdn-icons-png.flaticon.com/512/3135/3135755.png"
          alt="banner"
        />

      </div>

      {/* All Students */}

      <div className="title-row">

        <div className="title-icon">
          👨‍🎓
        </div>

        <div className="title-text">

          <h2>
            All Students
          </h2>

          <p>
            Total Students:
            {students.length}
          </p>

        </div>

        <div className="line"></div>

      </div>

      <div className="card-container">

        {students.map((student) => (

          <StudentCard
            key={student.id}
            student={student}
            buttonText="Add to Favourite"
            buttonAction={() =>
              addFavourite(student)
            }
          />

        ))}

      </div>

      {/* Favourite Students */}

      <div className="title-row fav-space">

        <div className="title-icon heart">
          ❤️
        </div>

        <div className="title-text">

          <h2>
            Favourite Students
          </h2>

          <p className="fav-count">
            Total Favourites:
            {favourites.length}
          </p>

        </div>

        <div className="line"></div>

      </div>

      <div className="card-container">

        {favourites.map((student) => (

          <StudentCard
            key={student.id}
            student={student}
            buttonText="Remove"
            buttonAction={() =>
              removeFavourite(student.id)
            }
          />

        ))}

        {/* Empty Card */}

        <div className="empty-box">

          <img
            src="https://cdn-icons-png.flaticon.com/512/4076/4076478.png"
            alt="empty"
            className="empty-image"
          />

          <h2>
            No more favourites added.
          </h2>

          <p>
            Add more students to your
            favourite list.
          </p>

        </div>

      </div>

      {/* Footer */}

      <div className="footer">
        🎓 Made with ❤️ Favourite Student Management System 
      </div>

    </div>
  );
}

export default StudentList;