function format(str) {
    str = str.toLowerCase().replaceAll('!', "");
    return str.replaceAll(' ', '');
}
console.log(format(" Hello, World! "));
console.log(format(" Hi @, EVeryone! "))