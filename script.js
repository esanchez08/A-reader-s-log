const addBtn = document.getElementById('add-btn');
const bookTitleInput = document.getElementById('book-title');
const booksList = document.getElementById('books');

addBtn.addEventListener('click', () => {
    const title = bookTitleInput.value.trim();
    if (title) {
        const li = document.createElement('li');
        li.textContent = title;
        booksList.appendChild(li);
        bookTitleInput.value = '';
    }
});
