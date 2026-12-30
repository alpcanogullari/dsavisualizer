window.onload = function() {
    var inputInteger;
    struct = new ArrayStruct([]);

    document.getElementById("arrayAdd").onclick = function() {
        inputInteger = document.getElementById("numberId").valueAsNumber;
        struct.add(inputInteger);
    }

    document.getElementById('arrayRemove').onclick = function() {
        struct.remove();
    }

    document.getElementById('removeAll').onclick = function() {
        struct.removeAll();
    }
    
    document.getElementById("bubbleSort").onclick = function() {
        bubbleSort(struct);
    }


}
