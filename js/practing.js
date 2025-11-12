let text = '';
const cards = document.querySelectorAll('.book');
const object = document.getElementById('JS');


cards.forEach(book => {
    book.addEventListener('click', () => {
        text = book.innerText;
        console.log('Text:', text);
        if(text == "JavaScript"){
            object.style.opacity = 1;
        }
    });
});


