//  Addition operator

// Basic Coercion Questions

/* Left-to-right evaluation
Once string appears → everything becomes string */
console.log("--------------Basic Coercion---------------")
console.log(10 + 20); // 30
console.log(10 + "20"); // "1020" becaause of coercion, 10 is converted to "10" and then concatenated with "20" aas it is checking that if any of the operands is a string then it will convert the other operand to a string and then concatenate them.
console.log("10"+20) // "1020" because of coercion, 20 is converted to "20" and then concatenated with "10" as it is checking that if any of the operands is a string then it will convert the other operand to a string and then concatenate them.
console.log(10 + 20 + "30") // "3030" because of coercion, 10 + 20 is evaluated first which gives 30 and then it is concatenated with "30" as it is checking that if any of the operands is a string then it will convert the other operand to a string and then concatenate them.
console.log("10" + 20 + 30) // "102030" because of coercion, "10" is concatenated with 20 which gives "1020" and then it is concatenated with 30 which gives "102030" as it is checking that if any of the operands is a string then it will convert the other operand to a string and then concatenate them.





// Tricky Boolean + Number
// true → 1, false → 0
console.log("------------Tricky Boolean + Number -----------------")
console.log(true + 1) // 2 because of coercion, true is converted to 1 and then added to 1 which gives 2.
console.log(false + 1) // 1 because of coercion, false is converted to 0 and then added to 1 which gives 1.
console.log(true + true) // 2 because of coercion, true is converted to 1 and then added to true which gives 2.
console.log(false + false) // 0 because of coercion, false is converted to 0 and then added to false which gives 0.
console.log(true + "1") // "true1" because of coercion, true is converted to "true" and then concatenated with "1" which gives "true1".


console.log("---------------Null & Undefined------------------")
/*   null → 0 , undefined → NaN */
console.log(null + 1) // 1 because of coercion, null is converted to 0 and then added to 1 which gives 1.
console.log(undefined + 1) // NaN because of coercion, undefined is converted to NaN and then added to 1 which gives NaN.
console.log(null + "1") // "null1" because of coercion, null is converted to "null" and then concatenated with "1" which gives "null1".
console.log(undefined + "1") // "undefined1" because of coercion, undefined is converted to "undefined" and then concatenated with "1" which gives "undefined1".
console.log(null+undefined) // NaN because of coercion, null is converted to 0 and undefined is converted to NaN and then added together which gives NaN.


console.log("------------------Arrays---------------------")
// Arrays (VERY IMPORTANT)
/* Arrays → .toString() */
/* [] → ""
[1,2] → "1,2" */
console.log([] + []) // "" because of coercion, both arrays are converted to empty strings and then concatenated which gives "".
console.log([]+1) // "1" because of coercion, the empty array is converted to an empty string and then concatenated with "1" which gives "1".
console.log([1] + 1) // "11" because of coercion, the array is converted to a string and then concatenated with "1" which gives "11".
console.log([1,2] + 1) // "1,21" because of coercion, the array is converted to a string and then concatenated with "1" which gives "1,21".
console.log([1,2] + [3,4]) // "1,23,4" because of coercion, both arrays are converted to strings and then concatenated which gives "1,23,4".
console.log([1,2] + 3) // "1,23" because of coercion, the array is converted to a string and then concatenated with "3" which gives "1,23".
console.log(1 + [2,3]) // "12,3" because of coercion, the array is converted to a string and then concatenated with "1" which gives "12,3".



console.log("----------------Objects-----------------")
/* Objects → [object Object]
Parsing ambiguity with {} as block vs object */
console.log({
    valueOf(){
        return 9;
    }
} + {
    toString(){
        return 10
    }
}) // 19 because of coercion, the first object has a valueOf method that returns 9, so when we try to add it to the second object, JavaScript calls the valueOf method to get the primitive value and performs the addition. The second object has a toString method that returns 10, but since the first object has a valueOf method that returns a primitive value, it is used for the addition instead of the toString method.
console.log({}+{}) // "[object Object][object Object]" because of coercion, both objects are converted to strings and then concatenated which gives "[object Object][object Object]".
console.log([] + {}) // "[object Object]" because of coercion, the empty array is converted to an empty string and the empty object is converted to "[object Object]" and then concatenated which gives "[object Object]".
console.log({} + []) // "[object Object]" because of coercion, the empty object is converted to "[object Object]" and the empty array is converted to an empty string and then concatenated which gives "[object Object]".



console.log("--------------Mixed Complex Expressions-------------------")
/* evaluation order
implicit string conversion */
console.log(1 + [] + {} )// "1[object Object]" because of coercion, the empty array is converted to an empty string and then concatenated with "1" which gives "1". Then the empty object is converted to "[object Object]" and concatenated with "1" which gives "1[object Object]".
console.log({} + [] + 1) // "[object Object]1" because of coercion, the empty object is converted to "[object Object]" and then concatenated with the empty array which gives "[object Object]". Then "1" is concatenated with "[object Object]" which gives "[object Object]1".
console.log([] + {} + 1) // "[object Object]1" because of coercion, the empty array is converted to an empty string and then concatenated with the empty object which gives "[object Object]". Then "1" is concatenated with "[object Object]" which gives "[object Object]1".
console.log({} + 1 + []) // "[object Object]1" because of coercion, the empty object is converted to "[object Object]" and then concatenated with "1" which gives "[object Object]1". Then the empty array is converted to an empty string and concatenated with "[object Object]1" which gives "[object Object]1".
console.log(1+ {} + []) // "1[object Object]" because of coercion, "1" is concatenated with the empty object which gives "1[object Object]". Then the empty array is converted to an empty string and concatenated with "1[object Object]" which gives "1[object Object]".
console.log([] + 1 + {}) // "1[object Object]" because of coercion, the empty array is converted to an empty string and then concatenated with "1" which gives "1". Then the empty object is converted to "[object Object]" and concatenated with "1" which gives "1[object Object]".


console.log("-------------------Unary + Hidden Trick --------------------------")
// Unary + converts to number
console.log(+"2") // 2 because of coercion, the unary plus operator converts the string "2" to a number which gives 2.
console.log(+"hello") // NaN because of coercion, the unary plus operator tries to convert the string "hello" to a number but it is not a valid number which gives NaN.
console.log(+true) // 1 because of coercion, the unary plus operator converts true to 1 which gives 1.
console.log(+false) // 0 because of coercion, the unary plus operator converts false to 0 which gives 0.
console.log(+null) // 0 because of coercion, the unary plus operator converts null to 0 which gives 0.
console.log(+undefined) // NaN because of coercion, the unary plus operator converts undefined to NaN which gives NaN.
console.log(+"") // 0 because of coercion, the unary plus operator converts the empty string to a number which gives 0.
console.log(+" ") // 0 because of coercion, the unary plus operator converts the string with a space to a number which gives 0.
console.log(+"-") // NaN because of coercion, the unary plus operator tries to convert the string "-" to a number but it is not a valid number which gives NaN.


console.log("--------------------String Wrapping Traps------------------------")
// 👉 Parentheses change everything
console.log("" + 1 + 2) // "12" because of coercion, the empty string is concatenated with "1" which gives "1". Then "2" is concatenated with "1" which gives "12".
console.log("" + 1 - 2) // -1 because of coercion, the empty string is concatenated with "1" which gives "1". Then "1" is converted to a number and "2" is subtracted from it which gives -1.
console.log(1 + 2 + "") // "3" because of coercion, "1" is added to "2" which gives 3. Then the result is concatenated with the empty string which gives "3".
console.log("" + (1 + 2)) // "3" because of coercion, the expression inside the parentheses is evaluated first, giving 3. Then the result is concatenated with the empty string which gives "3".
console.log(1 - 2 + "") // "-1" because of coercion, "1" is subtracted from "2" which gives -1. Then the result is concatenated with the empty string which gives "-1".



console.log("----------------------Interview Puzzle Level------------------------")
/* ![] → false
!![] → true */
console.log([] + ![]) // "false" because of coercion, the empty array is converted to an empty string and then concatenated with the result of ![] which is false. So it gives "false".
console.log(![] + []) // "false" because of coercion, the result of ![] which is false is concatenated with the empty array which is converted to an empty string. So it gives "false".
console.log([] + ![] + []) // "false" because of coercion, the empty array is converted to an empty string and then concatenated with the result of ![] which is false. So it gives "false". Then the empty array is converted to an empty string and concatenated with "false" which gives "false".
console.log([] + !![] ) // "true" because of coercion, the empty array is converted to an empty string and then concatenated with the result of !![] which is true. So it gives "true".
console.log(!![] + []) // "true" because of coercion, the result of !![] which is true is concatenated with the empty array which is converted to an empty string. So it gives "true".
console.log([] + !![] + []) // "true" because of coercion, the empty array is converted to an empty string and then concatenated with the result of !![] which is true. So it gives "true". Then the empty array is converted to an empty string and concatenated with "true" which gives "true".


console.log("------------------------Implicit toString / valueOf----------------------")
// precedence: valueOf vs toString
const obj = {
  valueOf() { return 10; }
};
console.log(obj+5) // 15 because of coercion, the object has a valueOf method that returns 10, so when we try to add it to 5, JavaScript calls the valueOf method to get the primitive value and performs the addition.
const obj2 = {
    toString(){
        return "20";
    }
}
console.log(obj2+5) // "205" because of coercion, the object has a toString method that returns "20", so when we try to add it to 5, JavaScript calls the toString method to get the primitive value and performs the concatenation.





console.log("---------------------------Date Object (Advanced)-----------------------")
console.log(new Date() + 1) // "Wed Jun 19 2024 12:00:00 GMT+0000 (Coordinated Universal Time)1" because of coercion, the Date object is converted to a string using its toString method which gives "Wed Jun 19 2024 12:00:00 GMT+0000 (Coordinated Universal Time)". Then "1" is concatenated with the string which gives "Wed Jun 19 2024 12:00:00 GMT+0000 (Coordinated Universal Time)1".
console.log(new Date() - 0) // 1718736000000 because of coercion, the Date object is converted to a number using its valueOf method which gives the number of milliseconds since January 1, 1970. Then 0 is subtracted from it which gives 1718736000000.


console.log("-------------------------NaN Traps--------------------------------------")
console.log("hello" + 1) // "hello1" because of coercion, the string "hello" is concatenated with "1" which gives "hello1".
console.log("hello" - 1) // NaN because of coercion, the string "hello" cannot be converted to a number, so it gives NaN.
console.log("hello" * 1) // NaN because of coercion, the string "hello" cannot be converted to a number, so it gives NaN.
console.log("hello" / 1) // NaN because of coercion, the string "hello" cannot be converted to a number, so it gives NaN.




console.log("---------------------------Symbol (Edge Case)--------------------------------")
/* console.log(Symbol() + 1) // TypeError because of coercion, Symbol cannot be converted to a string or a number, so it throws a TypeError.
console.log(Symbol() - 1) // TypeError because of coercion, Symbol cannot be converted to a string or a number, so it throws a TypeError.
console.log(Symbol() * 1) // TypeError because of coercion, Symbol cannot be converted to a string or a number, so it throws a TypeError.
console.log(Symbol() / 1) // TypeError because of coercion, Symbol cannot be converted to a string or a number, so it throws a TypeError. */


console.log("---------------------Rapid Fire--------------------------------")
console.log(true + "abc" ) // "trueabc" because of coercion, the boolean true is converted to the string "true" and then concatenated with "abc".
console.log(null + "abc") // "nullabc" because of coercion, the null value is converted to the string "null" and then concatenated with "abc".
console.log(undefined + "abc") // "undefinedabc" because of coercion, the undefined value is converted to the string "undefined" and then concatenated with "abc".
console.log(false + "abc") // "falseabc" because of coercion, the boolean false is converted to the string "false" and then concatenated with "abc".


console.log("---------------------Miscellaneous------------------------------")
console.log(1 + null) // 1 because of coercion, the null value is converted to 0 and then added to 1 which gives 1.
console.log(1 + undefined) // NaN because of coercion, the undefined value is converted to NaN and then added to 1 which gives NaN.
console.log(1 + true) // 2 because of coercion, the boolean true is converted to 1 and then added to 1 which gives 2.
console.log(1 + false) // 1 because of coercion, the boolean false is converted to 0 and then added to 1 which gives 1.

let obj1 = {
    a : 10,
    valueOf(){
        return this.a; // by default the valueOf method of an object returns the object itself, but in this case we are overriding it to return the value of the property a which is 10. So when we try to add obj1 to a number, JavaScript calls the valueOf method to get the primitive value and performs the addition.
    },
    toString(){
        return this.a + 20; // by default the toString method of an object returns "[object Object]", but in this case we are overriding it to return the value of the property a plus 20 which is 30. So when we try to add obj1 to a number, JavaScript will first try to call the valueOf method to get the primitive value. If the valueOf method returns a primitive value, it will use that value for the addition. If the valueOf method does not return a primitive value, it will then call the toString method to get the primitive value for the addition. In this case, since the valueOf method returns a primitive value (10), it is used for the addition, resulting in 11 when we add it to 1.
    }
}
console.log(1 + obj1) // 11 because of coercion, the object has a valueOf method that returns 10, so when we try to add it to 1, JavaScript calls the valueOf method to get the primitive value and performs the addition. The toString method is not used in this case because the valueOf method returns a primitive value.
