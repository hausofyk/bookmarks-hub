// reference: https://github.com/severinbunse/Javascript-2026-examples/blob/main/2026-11-05-localstorage/list-of-words/index.html

// One function that sets up a whole column.
// "id" is the letter at the end of that column's ids: 'a', 'b' or 'c'.
function setupColumn(id) {
    // Find this column's elements by building the id names
    const wordInput = document.querySelector('#wordInput-' + id);
    const linkInput = document.querySelector('#linkInput-' + id);
    const addButton = document.querySelector('#addButton-' + id);
    const list      = document.querySelector('#list-' + id);

    // Each column gets its own localStorage key: savedItems-a, savedItems-b, ...
    const storageKey = 'savedItems-' + id;
    let items = [];   // each entry looks like { word: "...", link: "..." }

    function addItemToList(item) {
        const li = document.createElement('li');
        const a = document.createElement('a');
        const deleteButton = document.createElement('button');

        a.textContent = item.word;
        a.setAttribute('href', item.link);
        a.setAttribute('target', '_blank');

        deleteButton.textContent = '×';
        deleteButton.classList.add('delete-button');

        deleteButton.addEventListener('click', function() {
            const index = items.indexOf(item);
            if (index !== -1){
                items.splice(index, 1)
            }
            localStorage.setItem(storageKey, JSON.stringify(items));
            li.remove();
        });

        li.append(a);
        li.append(deleteButton);
        list.append(li);   // "list" is this column's list
    }

    addButton.addEventListener('click', function() {
        const newItem = { word: wordInput.value, link: linkInput.value };

        items.push(newItem);
        addItemToList(newItem);
        localStorage.setItem(storageKey, JSON.stringify(items));

        wordInput.value = '';
        linkInput.value = '';
    });

    // Loading: when the page opens
    const savedJSON = localStorage.getItem(storageKey);

    if (savedJSON) {
        items = JSON.parse(savedJSON);
        items.forEach(function(savedItem) {
            addItemToList(savedItem);
        });
    }
}

// Run it once per column
setupColumn('a');
setupColumn('b');
setupColumn('c');
setupColumn('d');
setupColumn('e');

// ascii bird hover
    const birdBox = document.querySelector('.bird-box');
    const defaultBird = `<span class="default-text" style="white-space: pre-wrap;"> ,_,<br>(.,.)<br>(   )<br>-"-"---</span>`;
    const hoverBird = `<span class="hover-text" style="white-space: pre-wrap;"> ,_,<br>(-,-)<br>(   )<br>-"-"---</span>`;

    birdBox.addEventListener('mouseenter',()=> {
        birdBox.innerHTML = hoverBird;
    });
    birdBox.addEventListener('mouseleave',()=> {
        birdBox.innerHTML = defaultBird;
    });