
function sumOfDistinctElements(setA, setB) {
    // Create a new Set to store distinct elements
    const distinctElements = new Set();

    // Add all elements from both sets to the distinctElements set
    setA.forEach(element => distinctElements.add(element));
    setB.forEach(element => distinctElements.add(element));

    // Calculate the sum of all distinct elements
    let sum = 0;
    distinctElements.forEach(element => {
        sum += element;
    });

    return sum;
}     
// Example usage:
const setA = new Set([1, 2, 3, 4]);
const setB = new Set([3, 4, 5, 6]);
const result = sumOfDistinctElements(setA, setB);
console.log(result); // Output: 21 (1 + 2 + 3 + 4 + 5 + 6)    




// function dot_product(v1, v2) {
//     if (v1.length !== v2.length) {
//         throw new Error("Vectors must be of the same length");
//     }

//     let ps = 0;
//     for (let i = 0; i < v1.length; i++) {
//         ps += v1[i] * v2[i];
//     }
//     return ps;
// }
// function areOrthogonal(v1, v2) {
//     const product = dot_product(v1, v2);
//     return product === 0;
// }
// // Example usage:
// const vector1 = [1, 2, 3];
// const vector2 = [-2, 1, 0];
// console.log(areOrthogonal(vector1, vector2)); // Output: true or false based on orthogonality   
