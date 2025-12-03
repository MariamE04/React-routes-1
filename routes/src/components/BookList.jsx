import { useState } from 'react';
import { NavLink } from 'react-router'
import bookFacade from '../bookFacade';

// BookList.jsx – liste over bøger

const BookList = () => {
    {/* Vi bruger useState for at komponenten reagerer på ændringer i listen. */}
    const [books, setBooks] = useState(bookFacade.getBooks()); {/*bookFacade håndterer data (add, delete, find). */}
    console.log(books)
    const handleDelete = (evt) => {
        console.log('TARGET: ',evt.target)
        bookFacade.deleteBook(Number(evt.target.id));
        setBooks([...bookFacade.getBooks()])
        console.log(books);
    }
    // const handleEdit = () => {}
    return (
        <>
        <table>
            <thead>
                <tr><th>Id</th><th>Title</th><th>Info</th></tr>
            </thead>
            <tbody>
                {books.map((book)=>
                    <tr key={book.id}><td>{book.id}</td><td>
                        {/*Gør hver bog klikbar til DetailsView (dynamisk route). */}
                     <NavLink to={`/books/${book.id}`} end>
                    {book.title}
                    </NavLink></td>
                    <td>{book.info}</td>
                    {/* Sletter bog fra bookFacade og opdaterer state (setBooks([...])*/}
                    <td><button id={book.id} onClick={handleDelete}>delete</button></td>
                    </tr>
                )}
            </tbody>
        </table>
        </>
    );
};
export default BookList;