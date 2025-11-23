import Lesson17 from "lessons/Lesson17/Lesson17";
import type { RoutePage } from "./types";
import Home from "pages/Home/Home";
import Homework18 from "homeworks/Homework18/Homework18";
import RandomJokes from "components/RandomJokes/RandomJokes";



export const routesData: RoutePage[] = [
  { path: "/", element: <Home /> },
  { path: "/lesson17", element: <Lesson17 /> },
  { path: "/homework18", element: <Homework18/> },
  { path: "/lesson18", element: <RandomJokes/> },
  { path: "*", element: "Page not found" },

];
