// HENTER ELEMENTER FRA HTML

const titleInput = document.getElementById("title");
const genreInput = document.getElementById("genre");
const pagesInput = document.getElementById("pages");

const addBtn = document.getElementById("addBtn");

const bookList = document.getElementById("bookList");

const totalPages = document.getElementById("totalPages");

const showFavoritesBtn = document.getElementById("showFavorites");

const sortBooksBtn = document.getElementById("sortBooks");

const deleteAllBtn = document.getElementById("deleteAll");


// HENTER DATA FRA LOCALSTORAGE

let books = JSON.parse(localStorage.getItem("books")) || [];


// FUNKSJON SOM LAGRER TIL LOCALSTORAGE

function saveToLocalStorage() {
  localStorage.setItem("books", JSON.stringify(books));
}


// FUNKSJON SOM VISER BØKER

function renderBooks(bookArray) {

  bookList.innerHTML = "";

  bookArray.map((book) => {

    // DESTRUCTURING

    const { id, title, genre, pages, favorite } = book;

    const bookDiv = document.createElement("div");

    bookDiv.classList.add("book");

    bookDiv.innerHTML = `
      <h2>${title}</h2>

      <p>Genre: ${genre}</p>

      <p>Pages: ${pages}</p>

      <p class="${favorite ? "favorite" : ""}">
        ${favorite ? "❤️ Favorite" : ""}
      </p>

      <button onclick="toggleFavorite('${id}')">
        Toggle Favorite
      </button>

      <button onclick="deleteBook('${id}')">
        Delete
      </button>
    `;

    bookList.appendChild(bookDiv);

  });

  
  // REDUCE()

  const total = books.reduce((sum, book) => {
    return sum + Number(book.pages);
  }, 0);

  totalPages.textContent = `Total pages: ${total}`;
}



// ADD BOOK

addBtn.addEventListener("click", () => {

  const newBook = {

    id: Date.now().toString(),

    title: titleInput.value,

    genre: genreInput.value,

    pages: pagesInput.value,

    favorite: false
  };


  books.push(newBook);

  saveToLocalStorage();

  renderBooks(books);

  
  // TØMMER INPUTS

  titleInput.value = "";
  genreInput.value = "";
  pagesInput.value = "";

});




// DELETE BOOK

function deleteBook(id) {

  books = books.filter((book) => {
    return book.id !== id;
  });

  saveToLocalStorage();

  renderBooks(books);

}




// TOGGLE FAVORITE

function toggleFavorite(id) {

  books = books.map((book) => {

    if (book.id === id) {

      return {
        ...book,
        favorite: !book.favorite
      };

    }

    return book;

  });

  saveToLocalStorage();

  renderBooks(books);

}




// FILTER FAVORITES

showFavoritesBtn.addEventListener("click", () => {

  const favoriteBooks = books.filter((book) => {
    return book.favorite;
  });

  renderBooks(favoriteBooks);

});




// SORT A-Z

sortBooksBtn.addEventListener("click", () => {

  books.sort((a, b) => {
    return a.title.localeCompare(b.title);
  });

  renderBooks(books);

});




// DELETE ALL

deleteAllBtn.addEventListener("click", () => {

  books = [];

  saveToLocalStorage();

  renderBooks(books);

});




// VISER BØKER NÅR SIDEN LASTER

renderBooks(books);