import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter, Routes, Route } from "react-router";
import App from "./app";
import showDetails from "./components/ShowDetails";
import NotFound from "./components/NotFound";

const root = document.getElementById("root");

ReactDOM.createRoot(root).render(
  <BrowserRouter>
    <Routes>
      <Route path="/" element={<App />} >
      <Route path="/newPath" element={<h1>Welcome to the new path</h1>}/>
      <Route path="/secondPath" element={<h1>Welcome to the second path</h1>}/>

  <Route path="/parent">
      <Route index element={<h2> This is the parent index route</h2>} />
        <Route path="childe1" element={<h2>This is child 1 of parent</h2>}/>
        <Route path="childe2" element={<h2>This is child 2 of parent</h2>}/>
        <Route path=":dynamicID" element={<showDetails/>}/>
    </Route>
    </Route>
    <Route path="*" element={<NotFound/>}/>
 </Routes>
  </BrowserRouter>,
);
