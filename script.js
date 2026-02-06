const passwordBox = document.getElementById("Password");
const length = 12;
const Uppercase = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
const Lowercase = "abcdefghijklmnopqrstuvwxyz";
const number = "0123456789";
const symbol ="@#!$%^&*()_+=<>?/,.~`:;{}[]\|-_";
const allChars = Uppercase + Lowercase + symbol +number;

function createPassword(){

    let password = "";
    password += Uppercase[Math.floor(Math.random() * Uppercase.length)];
    password += Lowercase[Math.floor(Math.random() * Lowercase.length)];
    password += number[Math.floor(Math.random() * symbol.length)];
    password += symbol[Math.floor(Math.random() * number.length)];
    while(length > password.length){
        password += allChars[Math.floor(Math.random() * allChars.length)];
    }
    passwordBox.value = password;



}
function copyPassword(){
    passwordBox.select();

}