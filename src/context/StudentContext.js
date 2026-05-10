import React, { createContext, useState } from "react";

export const StudentContext = createContext();

const StudentProvider = ({ children }) => {
  const [favourites, setFavourites] = useState([]);

  // Add Student
  const addFavourite = (student) => {
    const alreadyAdded = favourites.find(
      (item) => item.id === student.id
    );

    if (!alreadyAdded) {
      setFavourites([...favourites, student]);
    }
  };

  // Remove Student
  const removeFavourite = (id) => {
    const updatedList = favourites.filter(
      (student) => student.id !== id
    );

    setFavourites(updatedList);
  };

  return (
    <StudentContext.Provider
      value={{
        favourites,
        addFavourite,
        removeFavourite,
      }}
    >
      {children}
    </StudentContext.Provider>
  );
};

export default StudentProvider;