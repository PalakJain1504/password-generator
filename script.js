let input= document.querySelector("#input")
let gen_btn= document.querySelector("#gen_btn")
let cpy_btn= document.querySelector("#copy_btn")

const capital="ABCDEFGHIJKLMNOPQRSTUVWXYZ";
const small="abcdefghijklmnopqrstuvwxyz"
const numbers='1234567890';
const symbols='`~!@#$%^&*()_-+=}]{[\|":;?/>.<,'

const pass= capital+small+numbers+symbols;
const length=15;

function generatePassword(){
    let password="";
    password+=capital[Math.floor(Math.random()*capital.length)]
    password+=small[Math.floor(Math.random()*small.length)]
    
    while(length>password.length){
        password += pass[Math.floor(Math.random()*pass.length)]
    }

    input.value=password
    console.log(password);
}

function copyPass(){
    input.select();
    // document.execCommand("copy");
    // or
    navigator.clipboard.writeText(input.value);

}
