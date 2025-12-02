import { useParams} from "react-router";
import bookFacade from '../bookFacade';

const DetailsView = () => {
  const { bookId, val } = useParams();

  const id = bookId || val; // brug det der findes

  const book = bookFacade.findBook(id);

  if (!book) {
    return <h2>No book found for id: {id}</h2>; 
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
