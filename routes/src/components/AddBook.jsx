import { useState } from "react";
import bookFacade from '../bookFacade';

// Har en form med title og info
// handleSubmit tilføjer bogen til bookFacade.
// Data bliver ikke gemt permanent – det er kun i memory, og refresh nulstiller listen.

function AddBook() {
  const [title, setTitle] = useState("");
  const [info, setInfo] = useState("");

  function handleSubmit(e) {
    e.preventDefault();
    bookFacade.addBook({ title, info });
  }

  return (
    <form onSubmit={handleSubmit}>
      <input placeholder="Title" value={title} onChange={e => setTitle(e.target.value)} />
      <input placeholder="Info" value={info} onChange={e => setInfo(e.target.value)} />
      <button>Add book</button>
    </form>
  );
}

export default AddBook;
