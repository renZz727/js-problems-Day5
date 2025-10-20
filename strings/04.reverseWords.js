function reverseWords(sentence) {
    words = sentence.split(" ");
    result = "";
    for(let i = words.length - 1;i >= 0; i--) {
        result += words[i] + " ";
    }
    return result;
}

console.log(reverseWords("Number is a datatype"));