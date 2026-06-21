//write a javascript function to convert a string into camel case

function convertToCamelCase(str) {
    if (str.length === 0) {
        return str; // Return empty string if input is empty
    }
    let words = str.split(' ');
    for (let i = 1; i < words.length; i++) {
        words[i] = words[i].charAt(0).toUpperCase() + words[i].slice(1);
    }
    return words.join('');
}
console.log(convertToCamelCase("hello world"));



