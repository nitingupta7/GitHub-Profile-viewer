import React from "react";
import ReactDOM from "react-dom/client";
import Header from "./component/Header";
import Body from "./component/Body";

function GithubProfile() {
  return (
    <div className="app">
      <Header />
      <Body />
    </div>
  );
}

ReactDOM.createRoot(document.getElementById("root")).render(<GithubProfile />);