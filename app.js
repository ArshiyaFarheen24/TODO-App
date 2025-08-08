
let btn = document.querySelector("#add-btn");
let ul = document.querySelector('#task-list');
let input = document.querySelector('#task-input');

btn.addEventListener('click', function() {
    let li = document.createElement('li');
    let span = document.createElement('span');
    span.innerText = input.value;
    
    // Create a delete button with the trash icon
    let delBtn = document.createElement('button');
    delBtn.classList.add('delete-btn');
    delBtn.innerHTML = '<i class="fas fa-trash-alt"></i>';

    // Append elements to the list item
    li.appendChild(span);
    li.appendChild(delBtn);
    ul.appendChild(li);

    // Clear the input field
    input.value = "";
});

// Use event delegation on the parent <ul>
ul.addEventListener('click', function(event) {
    // Check if the clicked element is the delete button or its icon
    if (event.target.classList.contains('delete-btn') || event.target.parentElement.classList.contains('delete-btn')) {
        let listItem = event.target.closest('li');
        if (listItem) {
            listItem.remove();
        }
    }
});