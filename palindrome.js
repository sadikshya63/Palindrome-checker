var input=document.getElementById("input1")

function reverseString(str){
    return str.split("").reverse().join("")
}

function check(){
    const value=input.value;
    const reverse=reverseString(value)

    if(value === reverse){
        alert("PALINDRONE")
    }
    else{
        alert("Not Palindrome");
    }
}
