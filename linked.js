//create Node
class Node{
    constructor(value){
        this.value = value;
        this.next = null;
    }
}

//create linked list
class LinekedList{
    constructor(){
        this.head = null;
    }

    //append
    append(value){
        const newNode = new Node(value);
        if(!this.head){
            this.head = newNode;
            return
        }
        let current = this.head;
        while(current.next){
            current = current.next;
        }
        current.next = newNode
    }

    //prepend
    prepend(value){
        const newNode = new Node(value);
 
        newNode.next = this.head;
        this.head = newNode;
    }

    //print
    print(){
        let current = this.head;
        let res = [];
        while(current){
            res.push(current.value);
            current = current.next
        }
        console.log(res)
    }

    //delete node by value
    delete(value){
        if(!this.head)return;

        if(this.head.value === value){
            this.head = this.head.next;
            return
        }
        let current = this.head
        while(current.next && current.next.value!==value){
            current = current.next 
        }
        if(current.next){
            current.next = current.next.next;
        }
    }

    //delete node by position
    delpos(pos){
        if(!this.head)return;

        if(pos === 0){
            this.head = this.head.next;
            return;
        }
        let current  = this.head;
        let count = 0;

        while(current.next && count<pos-1){
            current = current.next
            count++
        }
        if(current.next){
            current.next = current.next.next;
        }
    }

    //search by value
    search(value){
        if(this.head.value === value)return true;
        let current = this.head;
        while(current){
            if(current.value === value)return true;
            current = current.next;
        }
        return false;
    }

    //remove middle element
    remMid(){
        if(!this.head || !this.head.next){
            this.head = null;
            return;
        }
        let slow = this.head;
        let fast = this.head;
        let prev = null

        while(fast && fast.next){
            prev = slow
            slow = slow.next;
            fast = fast.next.next;
        }
        //prev is the node before middle
         prev.next = slow.next
    }

    //insert a value at a specific position
    insert(value,pos){
        const newNode = new Node(value);

        if(pos === 0){
            newNode.next = this.head;
            this.head = newNode;
        }

        let current =  this.head;
        let count = 0;
        while(current && count<pos-1){
            current = current.next
            count++
        }
        if(!current){
            return;
        }
        newNode.next = current.next
        current.next = newNode;
    }

    //reverse the linkedlist
    reverse(){
        let prev = null;
        let current = this.head;
        let next = null;
        while(current){
            next = current.next;
            current.next = prev;
            prev = current
            current = next 
        }
        this.head = prev;
    }

    //palindrome checking
    pali(){
        if(!this.head || !this.head.next)return true;

        //find middle
        let slow = this.head;
        let fast = this.head;
        while(fast && fast.next){
            slow = slow.next;
            fast = fast.next.next;
        }

        //reverse second half
        let prev = null;
        let current = slow
        while(current){
            let next = current.next;
            current.next = prev;
            prev = current;
            current = next;
        }

        //compare halves
        let left = this.head;
        let right = prev;
        while(right){
            if(left.value!==right.value)return false;
            left = left.next;
            right = right.next;
        }
        return true;
    }

    //remove odd or even numbers 
    odd(){
        while(this.head && this.head.value%2!==0){
            this.head = this.head.next;
        }

        if(!this.head)return;

        let current = this.head;
        while(current.next){
            if(current.next.value%2!==0){
                current.next = current.next.next;
            }else{
                current = current.next;
            }
        }
    }

    //remove duplicates
    dup(){
        if(!this.head)return;

        let current = this.head;
        let seen = new Set();
        seen.add(current.value);

        while(current.next){
            if(seen.has(current.next.value)){
                current.next = current.next.next
            }else{
                seen.add(current.next.value);
                current = current.next
            }
        }
    }

    //merge
    merge(list1,list2){
        if(!list1)return list2;
        if(!list2)return list1;

        let dummy = new Node();
        let current = dummy;

        while(list1 && list2){
            if(list1.value<list2.value){
                current.next = list1;
                list1 = list1.next
            }else{
                current.next = list2;
                list2 = list2.next;
            }
            current = current.next
        }
        if(list1)current.next = list1;
        if(list2)current.next = list2;

        return dummy.next;
    }

}

const list = new LinekedList();
list.append(78);
list.append(43);
list.append(42);
list.append(34);
list.append(4);
list.prepend(7);
list.print()
list.delete(42)
list.print()
list.reverse();
list.print()