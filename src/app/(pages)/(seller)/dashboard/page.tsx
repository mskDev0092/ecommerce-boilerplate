import React from "react";
import ManagementPage from "../management/page";
import CheckUser from "./usercheck";

const DashboardPage = () => {
  return (
    <>
      {/* Use a ternary operator to conditionally render */}
      {true /* Replace this with your actual condition */ ? (
        <CheckUser />
      ) : (
        <ManagementPage />
      )}
    </>
  );
};

export default DashboardPage;
