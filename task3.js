function convert(){
    const num=parseInt(document.getElementById("num").value);
    const format=document.getElementById("type").value;
    const resultDiv=document.getElementById("result");
    if(isNaN(num)){
        resultDiv.innerText="Please enter a valid number";
        resultDiv.style.color="red";
        return;
    }
    let result="";
    if(format==="oct"){
        result=num.toString(8);
    }else if(format ==="hex"){
        result=num.toString(16).toUpperCase();
    }
    resultDiv.style.color="green";
    resultDiv.innerText=`Converted Value:${result}`;

}