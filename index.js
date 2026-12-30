let array = [];


function addToArray(e) {
    array.push(e);
}

function removeLast() {
    array.pop(array.length-1);
}


function elementsToIndex(element) {
    const parent = document.querySelector(".arrayElement");
    var head = document.createElement("div");
    head.textContent = element;
    head.style.height = element*2 + "px";
    head.style.maxHeight = 200 + "px";
    parent.appendChild(head);
    console.log(element);
}

function removeLastElementFromIndex() {
    const parent = document.querySelector(".arrayElement")
    parent.removeChild(parent.lastChild);
}

function bubbleSort() {
    
}

window.onload = function() {
    var inputInteger;

    document.getElementById("arrayAdd").onclick = function() {
        inputInteger = document.getElementById("numberId").value;
        addToArray(inputInteger);
        elementsToIndex(inputInteger);
    }

    document.getElementById('arrayRemove').onclick = function() {
        removeLast();
        removeLastElementFromIndex();
    }


}
