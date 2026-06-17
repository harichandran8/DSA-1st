// class Node {
//     constructor(value){
//         this.value = value;
//         this.next = null;
//         this.prev = null;
//     }
// }

// class Doubly{
//     constructor(){
//         this.head = null;
//         this.tail = null;
//     }
//     //append
//     append(value){
//         const newNode = new Node(value);

//         if(!this.head){
//             this.head = newNode;
//             this.tail = newNode;
//             return;
//         }
//         this.tail.next = newNode;
//         newNode.prev = this.tail;
//         this.tail = newNode;
//     }

//     // prepend
//     prepend(value){
//         const newNode = new Node(value);

//         if(!this.head){
//             this.head = newNode;
//             this.tail = newNode;
//             return;
//         }
//         newNode.next = this.head;
//         this.head.prev = newNode;
//         this.head = newNode;
//     }

//     printForward(){
//         let current = this.head;
//         let res = [];
//         while(current){
//             res.push(current.value);
//             current = current.next;
//         }
//         console.log(res)
//     }

//     printBackward(){
//         let current = this.tail;
//         let res = [];
//         while(current){
//             res.push(current.value);
//             current = current.prev
//         }
//         console.log(res)
//     }
// }


//    // delete by value
//     remove(value){
//         if(!this.head)return;

//         while(current && current.value !== value){
//             current = current.next;
//         }
//         if(!current)return;
//         if(current === this.head)this.head = current.next;
//         if(current === this.tail)this.tail = current.prev;

//         if(current.prev) current.prev.next = current.next;
//         if(current.next)current.next.prev = current.prev;
        
//     }
//     // delete by pos
//     // delete(pos){
//     //     if(!this.head)return;
//     //     if(pos === 0){
//     //         this.head = this.head.next;
//     //         if(this.head)this.head.prev = null;
//     //         else this.tail = null;
//     //         this.length--;
//     //         return;
//     //     }
//     //     let current = this.head;
//     //     let count = 0;
//     //     while(current.next && count<pos-1){
//     //         count++;
//     //         current = current.next;
//     //     }
//     //     if(current.next){
//     //         if(current.next.next)current.next.next.prev = current;
//     //         else this.tail = current;
//     //         current.next = current.next.next;
//     //         this.length--;
//     //     }
//     // }

//      // insert at specific position
//     insert(pos,value){
//         let newNode = new Node(value)
//         if(pos <= 0){
//             this.prepend(value)
//             return
//         }
//         if(pos>=this.length){
//             this.append(value);
//             return;
//         }
//         let current = this.head;
//         let count = 0;
//         while(count<pos-1){
//             count++;
//             current = current.next;
//         }
//        let nextNode = current.next;
//        current.next = newNode;
//        newNode.prev = current;
//        newNode.next = nextNode;
//        nextNode.prev = newNode;
//        this.length++;
//     }

//      // reverse doubly linkedlist
//     reverse(){
//         let current = this.head;
//         let temp = null;
        
//         while(current){
//             temp = current.prev;
//             current.prev = current.next;
//             current.next = temp;
            
//             current = current.prev;
//         }
//         if(temp){
//             this.tail = this.head;
//             this.head = temp.prev
//         }
//     }


//     //palindrome
//     pali(){
//         if(!this.head)return false;
        
//         let start = this.head;
//         let end = this.tail;
    
//         while(start !== end && start.prev !== end){
//             if(start.value !== end.value)return false
//             start = start.next;
//             end = end.prev;
//         }
//         return true;
//     }


//     // remove middle element
//     remMid(){
//        if(this.head)return;
//        let mid = Math.floor(this.length/2);
//        let current = this.head;

//        for(let i=0;i<mid;i++)current = current.next;
       
//        if(current.prev)current.prev.next = current.next;
//        if(current.next)current.next.prev = current.prev;

//        if(current === this.head)this.head = current.next;
//        if(current === this.tail)this.tail = current.prev;
       
//        this.length--;
//     }
    

    


// // doubly linked list - middle element insert
// // doubly reverse



class Node{
    constructor(value){
        this.value = value;
        this.next = null;
        this.prev = null;
    }
}

class LinkedList{
    constructor(){
        this.head = null;
        this.tail = null;
        this.length = 0;
    }
    append(value){
        const newNode = new Node(value);
        if(!this.head){
            this.head = newNode;
            this.tail = newNode;
            this.length++;
            return;
        }
        this.tail.next = newNode;
        newNode.prev = this.tail;
        this.tail = newNode;
        this.length++;
    }

    prepend(value){
       const newNode = new Node(value);
       if(!this.head){
        this.head = newNode;
        this.tail = newNode;
        this.length++;
        return;
       }
       newNode.next = this.head;
       this.head.prev = newNode;
       this.head = newNode;
       this.length++;
    }

    rev(){
        let current = this.head;
        let temp = null;
        while(current){
            temp = current.prev;
            current.prev = current.next;
            current.next = temp;
            current = current.prev;
        }
        if(temp){
            this.tail = this.head;
            this.head = temp.prev
        }
    }

    mid(){
        if(!this.head)return;
        let mid = Math.floor(this.length/2);
        let current = this.head;
        for(let i=0;i<mid;i++){
            current = current.next;
        }
        if(current.prev)current.prev.next = current.next;
        if(current.next)current.next.prev = current.prev;

        if(current === this.head) this.head = current.next;
        if(current === this.tail) this.tail = current.prev;
        this.length--;
    }

 print(){
    let current = this.head;
    let res = [];
    while(current){
        res.push(current.value);
        current = current.next
    }
    console.log(res)
 }
}

const list = new LinkedList();
list.prepend(10);
list.prepend(20);
list.prepend(30);
list.prepend(40);
list.prepend(50);
list.print()
list.rev();
list.print();
list.mid();
list.print()










