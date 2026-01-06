import React from "react";
import { useSelector } from "react-redux";

import Counter from "./components/Counter";
import Todo from "./components/Todo";
import ThemeSwitcher from "./components/ThemeSwitcher";
import Auth from "./components/Auth";
import Message from "./components/Message";
import UserList from "./components/UserList";
import WeatherApp from "./components/WeatherApp";
import GithubProfile from "./components/GithubProfile";
import PostViewer from "./posts/PostViewer";

const App = () => {
  const theme = useSelector((state) => state.theme);

  return (
    <div
      style={{
        minHeight: "100vh",
        padding: "20px",
        backgroundColor: theme === "light" ? "#ffffff" : "#121212",
        color: theme === "light" ? "#000000" : "#ffffff",
      }}
    >
        <h1>day21 tasks and miniprojects</h1>
    

      <Counter />
      <Message />
      <Auth />
      <ThemeSwitcher />
      <Todo />
    <h1>  day22 miniprojects</h1>
      <UserList />
      <PostViewer />
      <WeatherApp />
      <GithubProfile />
    </div>
  );
};

export default App;

