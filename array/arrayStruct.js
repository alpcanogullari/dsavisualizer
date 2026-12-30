class ArrayStruct {
    constructor(arr) {
        this.arr = arr;
    }

    add(e) {
        const box = new ArrayBox(e);
        this.arr.push(box);
        box.render();
    }

    remove() {
        const lastBox = this.arr.pop();   
        if (lastBox) {
            lastBox.remove();
        }
    }

    removeAll() {
        while (this.arr.length > 0) {
            this.remove();
        }
    }

    swap(a,b) {
        [this.arr[a].value, this.arr[b].value] = [this.arr[b].value, this.arr[a].value];
        this.arr[a].updateVisual();
        this.arr[b].updateVisual();
    }
}