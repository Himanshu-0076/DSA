class Stack{
    constructor(){
        this.items = []
    }

    push(element){
        this.items.push(element);
    }

    pop(){
        if(this.items.length === 0){
            throw new Error("No items to pop")
        }
        return this.items.pop()
    }

    peep(){
        if(this.items.length === 0){
            return null;
        }
        return this.items[this.items.length -1];
    }

    isEmpty(){
        return this.items.length === 0;
    }

    size(){
        return this.items.length;
    }
}

export default Stack;