function elementsToIndex(element) {
    const parent = document.querySelector(".arrayElement");
    var head = document.createElement("div");
    head.textContent = element;
    head.style.height = element*2 + "px";
    parent.appendChild(head);
    console.log(element);
}

function removeLastElementFromIndex() {
    const parent = document.querySelector(".arrayElement")
    parent.removeChild(parent.lastChild);
}

function removeAllFromIndex() {
    const parent = document.querySelector(".arrayElement");
    while (parent.lastElementChild) {
        parent.removeChild(parent.lastChild);
    }
}