
// reference: https://github.com/severinbunse/Javascript-2026-examples/blob/main/2026-11-05-localstorage/list-of-words/index.html

// // first column
    const wordInput1 = document.querySelector('#wordInput1');
    const linkInput1 = document.querySelector('#linkInput1');
    const addButton1 = document.querySelector('#addButton1');
    const list1 = document.querySelector('#list1');
    let words1 = [];

    function addWordToList1(word1) {
        const newListItem1 = document.createElement('li');
        const newLinkItem1 = document.createElement('a');
        newLinkItem1.textContent = word1.text1;
        newLinkItem1.setAttribute("href", link1);
        newListItem1.append(newLinkItem1);
        list1.append(newListItem1);
    }

    addButton1.addEventListener('click', function() {
        const newWord1 = { text1: wordInput1.value, link1: linkInput1.value };
        words1.push(newWord1);
        addWordToList1(newWord1);
        localStorage.setItem('savedWords1', JSON.stringify(words1));
        wordInput1.value = '';
        linkInput1.value = '';
});

    const savedJSON1 = localStorage.getItem('savedWords1');

    if (savedJSON1) { 
        words1 = JSON.parse(savedJSON1);
        words1.forEach(function(savedWord1) {
            addWordToList1(savedWord1);
        });
    }


// second column
    const wordInput2 = document.querySelector('#wordInput2');
    const addButton2 = document.querySelector('#addButton2');
    const list2 = document.querySelector('#list2');
    let wordsArray2 = [];

    function addWordToList2(word2) {
        const newListItem2 = document.createElement('li');
        newListItem2.textContent = word2;
        list2.append(newListItem2);
    }

    addButton2.addEventListener('click', function() {
        wordsArray2.push(wordInput2.value); 
        addWordToList2(wordInput2.value);
        localStorage.setItem('savedWordsList2', JSON.stringify(wordsArray2)); 
        wordInput2.value = '';   
    });

    const savedJSON2 = localStorage.getItem('savedWordsList2');

    if (savedJSON2) { 
        wordsArray2 = JSON.parse(savedJSON2);   

        wordsArray2.forEach(function(savedWord1) { 
            addWordToList2(savedWord1);
        });
    }
// third column
    const wordInput3 = document.querySelector('#wordInput3');
    const addButton3 = document.querySelector('#addButton3');
    const list3 = document.querySelector('#list3');
    let wordsArray3 = [];

    function addWordToList3(word3) {
        const newListItem3 = document.createElement('li');
        newListItem3.textContent = word3;
        list3.append(newListItem3);
    }

    addButton3.addEventListener('click', function() {
        wordsArray3.push(wordInput3.value); 
        addWordToList3(wordInput3.value);
        localStorage.setItem('savedWordsList3', JSON.stringify(wordsArray3)); 
        wordInput3.value = '';   
    });

    const savedJSON3 = localStorage.getItem('savedWordsList3');

    if (savedJSON3) { 
        wordsArray3 = JSON.parse(savedJSON3);   

        wordsArray3.forEach(function(savedWord3) { 
            addWordToList3(savedWord3);
        });
    }