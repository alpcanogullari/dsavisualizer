class ArrayBox {
    constructor(value) {
        this.value = value;
        this.parent = document.querySelector(".arrayElement");
        this.element = document.createElement("div");
    }

    remove() {
        this.element.remove();
    }

    render() {
        this.updateVisual();
        this.parent.appendChild(this.element);
    }

    highlight(isSwap) {
        if (isSwap) {
            this.element.style.borderColor = "rgba(250, 7, 7, 1)";
        } else {
            this.element.style.borderColor = "rgba(79, 247, 12, 1)";
        }
    }

    resetColor() {
        this.element.style.borderColor = "rgb(0,0,0)";
    }

   updateHeight() {
        this.element.style.height = this.value*2 + "px";
   }

   updateText() {
        this.element.textContent = this.value;
   }

   updateVisual() {
        this.updateHeight();
        this.updateText();
   }

}