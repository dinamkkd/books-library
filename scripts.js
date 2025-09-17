const books = [];
let currentIndex = -1;
const bookForm = document.getElementById("book-form");

bookForm.addEventListener("submit", function (event) {
  event.preventDefault();

  const formData = new FormData(event.target);
  let data = Object.fromEntries(formData.entries());

  if (currentIndex < 0) {
    books.push(data);
  } else {
    books[currentIndex] = data;
    currentIndex = -1;
  }

  event.target.reset();
  renderTable();

  console.log(data, books);
});
const renderTable = () => {
  const tBody = document.getElementById("table-body");
  tBody.innerHTML = "";
  for (let index = 0; index < books.length; index++) {
    const book = books[index];
    const row = document.createElement("tr");

    // THIS APPENDS THE ROW ID
    const id = document.createElement("td");
    id.innerText = index + 1;
    row.appendChild(id);

    Object.values(book).map((value) => {
      const td = document.createElement("td");
      td.innerText = value;
      row.appendChild(td);
    });

    const actionBtn = document.createElement("td");
    actionBtn.innerHTML = `<div> 
    <button class="btn btn-primary" onclick='handleEdit(${index})'>Edit</button>
    <button class="btn btn-danger" onclick='handleDelete(${index})'>Delete</button>
    </div>`;
    row.appendChild(actionBtn);

    console.log(row);
    tBody.appendChild(row);
  }
};

const handleEdit = (index) => {
  currentIndex = index;
  const book = books[index];

  Object.entries(book).forEach(([key, value]) => {
    console.log(key, value);
    if (bookForm.elements[key]) {
      bookForm.elements[key].value = value;
    }
  });
};
const handleDelete = (index) => {
  books.splice(index, 1);
  console.log(books);

  renderTable();
};
