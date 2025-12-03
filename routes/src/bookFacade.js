function bookFacade() {
let books = [
    { id: 100,title: "How to Learn JavaScript - Vol 1", info: "Study hard"},
    { id: 101,title: "How to Learn ES6", info: "Complete all exercises :-)"},
    { id: 102,title: "How to Learn React",info: "Complete all your CA's"},
    { id: 103,title: "Learn React", info: "Don't drink beer(s), until Friday (after four)"
    }
  ]
let nextId = 104;  
const getBooks = () => { return books}
const findBook = (id) => {
  const bookId = isNaN(id) ? id : Number(id);
  return books.find(book=>book.id===bookId)
}
const deleteBook = (id) => {    
  const bookId = isNaN(id) ? Number(id) : id;
   books = books.filter(book=>book.id!==bookId)
}
const addBook = (book) => {
  book.id = nextId
  books.push(book)
  nextId++;
}

return {
  // Remember all statements below are a shortcut for this version: getBooks: getBooks
  getBooks,
  findBook,
  deleteBook,
  addBook,
}
}

let returnVal =  bookFacade()
export default returnVal;

//Indeholder alle CRUD-metoder:
  // getBooks() – returnerer liste
  // findBook(id) – finder en bog
  // addBook(book) – tilføjer en bog
  // deleteBook(id) – sletter en bog
  // Vi returnerer et objekt med metoderne, som vi importerer i komponenter.
  // Simulerer backend i memory.