function extractUsername(email) {
    username = email.split('@');
    return username[0];
}

console.log(extractUsername('admin@123.com'))
console.log(extractUsername('user07@gmail.com'))