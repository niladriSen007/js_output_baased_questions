let obj1 = {}
console.log(10 + obj1) // 10[object Object]

let obj2 = { a: 8 }
console.log(10 + obj2) // 10[object Object] because obj2 does not have valueOf or toString method, so it falls back to the default Object.prototype.toString() method which returns "[object Object]"

let obj3 = { a: 8, valueOf() { return this.a } }
console.log(10 + obj3) // 18 because obj3 has a valueOf method that returns a primitive value, so when we try to add it to a number, JavaScript calls the valueOf method to get the primitive value and performs the addition.

let obj4 = { a: 6, toString() { return this.a } }
console.log(10 + obj4) // 16 because obj4 has a toString method that returns a primitive value, so when we try to add it to a number, JavaScript calls the toString method to get the primitive value and performs the addition.

let obj5 = { a: 6, valueOf() { return this.a }, toString() { return this.a } }
console.log(10 + obj5) // 16 because when both valueOf and toString methods are present, JavaScript will first try to call the valueOf method to get the primitive value. If the valueOf method returns a primitive value, it will use that value for the addition. If the valueOf method does not return a primitive value, it will then call the toString method to get the primitive value for the addition. In this case, since the valueOf method returns a primitive value (6), it is used for the addition, resulting in 16.





// ---------------------Subtraction-----------------------

console.log(10 - obj1) // NaN because when we try to subtract an object from a number, JavaScript tries to convert the object to a primitive value. Since obj1 does not have a valueOf or toString method, it cannot be converted to a primitive value, resulting in NaN.

console.log(10 - obj2) // NaN for the same reason as obj1, obj2 does not have a valueOf or toString method, so it cannot be converted to a primitive value, resulting in NaN.

console.log(10 - obj3) // 2 because obj3 has a valueOf method that returns a primitive value (8), so when we try to subtract it from a number, JavaScript calls the valueOf method to get the primitive value and performs the subtraction.

console.log(10 - obj4) // 4 because obj4 has a toString method that returns a primitive value (6), so when we try to subtract it from a number, JavaScript calls the toString method to get the primitive value and performs the subtraction.

console.log(10 - obj5) // 4 because when both valueOf and toString methods are present, JavaScript will first try to call the valueOf method to get the primitive value. If the