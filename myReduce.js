// myReduce()- Reduces value to a single value(from left to right)

if(!Array.prototype.myReduce){
    Array.prototype.myReduce = function(callback,initialValue){
        if(typeof callback !== 'function'){
            throw new TypeError(callback +' is not a function');
        }
        if(this == null){
            throw new TypeError('Array.prototype.myReduce called on null or undefined');
        }
        const array = Object(this);
        const length = array.length >>> 0;

        let accumulator;
        let startIndex=0;
        //initial value not provided
        if(arguments.length < 2){
            let foundFirst = false;
            for(let i=0;i<length;i++){
                if(i in array){
                    accumulator = array[i];
                    startIndex = i+1;
                    foundFirst = true;
                    break;
                }
            }

            if(!foundFirst){
                throw new TypeError('Reduce of empty array with no initial value');
            }
        }else{
            accumulator = initialValue;
        }

        for(let i=startIndex;i<length;i++){
            if(i in array){
                accumulator = callback(accumulator,array[i],i,array);
            }
        }
        return accumulator;
    };
}

const arr =[1,2,3,4,5];
const result = arr.myReduce((acc,val)=>{
    return acc + val;
},0);

console.log(result);