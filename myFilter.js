//myFilter() - Creates new array with elemensts that pass the test

if(!Array.prototype.myFilter){
    Array.prototype.myFilter = function(callback,thisArg){
        if(typeof callback !== 'function'){
            throw new TypeError(callback+' is not a function');
        }
        if(this == null){
            throw new TypeError('Array.prototype.myFilter called on null or undefined');
        }

        const array = Object(this);
        const length = array.length >>> 0;
        const result =[];

        for(let i=0;i<length;i++){
            if(i in array){
                const value = array[i];
                if(callback.call(thisArg,value,i,array)){
                    result.push(value);
                }
            }
        }
        return result;
    };
}

const arr = [1,2,3,4,5]
const ans = arr.myFilter((x)=>x%2===0);
console.log(ans);

const result = arr.myFilter((value)=>{
    return value > 3;
})
console.log(result);