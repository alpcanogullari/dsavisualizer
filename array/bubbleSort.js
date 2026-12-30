function bubbleSort(str) {
    const structArray = str.arr;
    const len = structArray.length;
    let swapped;

    for (let i = 0; i < len-1; i++) {
        swapped = false;
        for (let j = 0; j < len-i-1; j++) {
            if (structArray[j].value > structArray[j+1].value) {
                str.swap(j, j+1);
                swapped = true;
            }
        }

        if (!swapped) 
            break;
        
    }
}
