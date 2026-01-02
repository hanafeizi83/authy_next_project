import React from "react";

const DashboardPage = () => {
  return (
    <div className="space-y-4">
      <h1 className="font-bold text-2xl text-brand-secondary">
        Dashboard Overview
      </h1>
      <p className="text-brand-secondary/70 ">
        This is protect route , only visible to authenticated user
      </p>
    </div>
  );
};

export default DashboardPage;
