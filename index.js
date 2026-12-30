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

    document.getElementById('removeAll').onclick = function() {
        emptyArray();
        removeAllFromIndex(); 
    }
    


}
