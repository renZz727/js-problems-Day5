function capitalize(sentence) {
  transformed = "";
  words = sentence.split(" ");
  words.map(
    (word) => (transformed += " " + word[0].toUpperCase() + word.slice(1))
  );
  return transformed.trim();
}

console.log(capitalize("hello world"));
console.log(capitalize("Javascript is a programming language."));
