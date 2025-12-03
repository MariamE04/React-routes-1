import { useParams} from "react-router";
import bookFacade from '../bookFacade';

// DetailsView.jsx – dynamisk detalje

const DetailsView = () => {
  const { bookId, val } = useParams(); {/*useParams() henter parametre fra URL, fx /books/101 → bookId = 101. */}

  const id = bookId || val; // Vi kan også bruge val for /dynamic/:val.

  const book = bookFacade.findBook(id);

  if (!book) {
    return <h2>No book found for id: {id}</h2>;  // Hvis bog ikke findes, vises en besked "No book found".
  }

  return (
    <>
      <h1>Detailsview of single book</h1>
      <h3>{book.title}</h3>
      <p>{book.info}</p>
    </>
  );
};

export default DetailsView;
