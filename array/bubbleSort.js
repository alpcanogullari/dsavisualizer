async function bubbleSort(str) {
    const structArray = str.arr;
    const len = structArray.length;
    let swapped;

    for (let i = 0; i < len-1; i++) {
        swapped = false;
        for (let j = 0; j < len-i-1; j++) {
            structArray[j].highlight(true);
            structArray[j+1].highlight(true);
            await delay (250)
            if (structArray[j].value > structArray[j+1].value) {
                str.swap(j, j+1);
                swapped = true;
                await delay(250);
                structArray[j].resetColor();
                structArray[j+1].resetColor();
                await delay(20);
            } 

            if (structArray[j].value <= structArray[j+1].value) {
                structArray[j].highlight(false);
                structArray[j+1].highlight(false);
            }
            await delay(250);
        }    
        
        if (!swapped) {
            break;
        }  
    }
}



function delay(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
}
