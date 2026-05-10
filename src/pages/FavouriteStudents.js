// FavouriteStudents.js

import React, {
  useContext,
} from "react";

import { StudentContext }
from "../context/StudentContext";

import StudentCard
from "../components/StudentCard";

function FavouriteStudents() {

  const {
    favourites,
    removeFavourite,
  } = useContext(StudentContext);

  return (
    <div className="container">

      {/* Banner */}

      <div className="banner">

        <div>

          <h1>
            Favourite Students ❤️
          </h1>

          <p>
            Manage your favourite
            students easily.
          </p>

        </div>

        <img
          src="https://cdn-icons-png.flaticon.com/512/4712/4712109.png"
          alt="favourite-banner"
        />

      </div>

      {/* Title */}

      <div className="title-row">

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

      {/* Favourite Cards */}

      <div className="card-container">

        {
          favourites.length > 0 ? (

            favourites.map((student) => (

              <StudentCard
                key={student.id}
                student={student}
                buttonText="Remove"
                buttonAction={() =>
                  removeFavourite(student.id)
                }
              />

            ))

          ) : (

            <div className="empty-box">

              <img
                src="https://cdn-icons-png.flaticon.com/512/4076/4076478.png"
                alt="empty"
                className="empty-image"
              />

              <h2>
                No favourite students added yet
              </h2>

              <p>
                Add students from the
                student page.
              </p>

            </div>

          )
        }

      </div>

      {/* Footer */}

      <div className="footer">
        🎓 Made with ❤️ Favourite Student Management System 
      </div>

    </div>
  );
}

export default FavouriteStudents;