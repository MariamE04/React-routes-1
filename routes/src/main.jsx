import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter, Routes, Route } from "react-router";
import AddBook from "./components/AddBook";
import BookList from "./components/BookList";
import DetailsView from "./components/DetailsView";
import NotFound from "./components/NotFound";
import FindBook from "./components/FindBook";
import App from "./App";

// main.jsx – hvor routing starter

const root = document.getElementById("root");

ReactDOM.createRoot(root).render(
  <BrowserRouter> {/*Holder styr på URL'en i browseren.  Muliggør navigation mellem sider uden at reloade hele siden (SPA: Single Page Application).*/}
    <Routes> {/*Definerer alle ruter i appen.*/}
      <Route path="/" element={<App />} > {/*Alt:  nested under denne rute (/books, /add-book osv.) vises inden i <Outlet /> i App.*/}
        <Route path="/books">
          <Route index element={<BookList/>}/>
          <Route path=":bookId" element={<DetailsView/>}/> {/*:bookId er en parameter, som vi kan hente i komponenten med useParams() */}
        </Route>
        <Route path="/demo" element={<h1>Demo</h1>} />
        <Route path="/dynamic/:val" element={<DetailsView/>}/>
        <Route path="*" element={<NotFound/>}/> {/*(NoMatch / NotFound) */}

        <Route path="/add-book" element={<AddBook />} />
        <Route path="/find-book" element={<FindBook />} />
      </Route>
    </Routes>
  </BrowserRouter>,
);


{/* Teori:
Nested routes giver mulighed for genbrug af layout (App)
:param i path giver dynamiske ruter
index route viser default komponent for en sti /books*/}