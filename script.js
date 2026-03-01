const conatainer = document.querySelector('.container');


let cards = document.createElement('div');
cards.classList.add('cards');

let img = document.createElement('img');
img.src = "sample.jpg";
img.classList.add('img');
let name = document.createElement('h2');
name.textContent = "Alice Smith";
name.classList.add('name');

let status = document.createElement('p');
status.textContent = "Sranger..";
status.style.color = "red";
status.classList.add('status');

let btn = document.createElement('button');
btn.textContent = "Add Friend";
btn.classList.add('btn');

cards.appendChild(img);
cards.appendChild(name);
cards.appendChild(status);
cards.appendChild(btn);

conatainer.appendChild(cards);

btn.addEventListener('click', function() {
    if (btn.textContent === "Add Friend") {
        btn.textContent = "Remove Friend";
        status.textContent = "Friend..";
        status.style.color = "green";
    } else {
        btn.textContent = "Add Friend";
        status.textContent = "Stranger..";
        status.style.color = "red";
    }
});