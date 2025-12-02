import { useState } from "react";
import bookFacade from '../bookFacade';

function FindBook() {
  const [id, setId] = useState("");
  const [book, setBook] = useState(null);

  function handleFind() {
    setBook(bookFacade.findBook(id));
  }

  return (
    <>
      <input value={id} onChange={e => setId(e.target.value)} placeholder="Book ID" />
      <button onClick={handleFind}>Find</button>

      {book && (
        <div>
          <h3>{book.title}</h3>
          <p>{book.info}</p>
        </div>
      )}
    </>
  );
}

export default FindBook;
