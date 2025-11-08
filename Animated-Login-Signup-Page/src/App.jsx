/* eslint-disable no-unused-vars */
import React from "react";
import { Route, Routes } from "react-router-dom";
import AuthContainer from "./components/AuthContainer";

const App = () => {
  return (
    <>
      <div className="min-h-screen bg-linear-to-br from-purple-700 via-indigo-700 to-sky-700 flex items-center justify-center p-6">
        <Routes>
          <Route path="/" element={<AuthContainer />}></Route>
        </Routes>
      </div>
    </>
  );
};

export default App;
