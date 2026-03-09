//myMap()- Creates a new array with results of calling a function on every element.
if(!Array.prototype.myMap){
    Array.prototype.myMap = function(callback,thisArgs){
        if(typeof callback !== 'function'){
            throw new TypeError(callback + ' is not a function');
        }
        if(this==null){
            throw new TypeError('Array.prototype.myMap called on null or undefined');
        }

        const array = Object(this);
        const length = array.length >>> 0 ;
        const result = new Array(length);

        for(let i=0;i<length;i++){
            if(i in array){
                result[i] = callback.call(thisArgs,array[i],i,array);
            }
        }
        return result;
    };
}

const arr = [1,2,3,4,5];
const result = arr.myMap((x) => x *5);
console.log(result);