import { useState } from "react";
import bookFacade from '../bookFacade';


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
