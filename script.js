let brojac = 0;
const regex = /^(?!.*[/*\-+.]{2})(?!.*[/*\-+.]\))[0-9/*\-+.()]+$/;

const regex2 = /^[/*\-+.]$/
const display = document.getElementById("rezultat_div").innerText;
let otvorenaZagradaa = 0;

function functionEqual(){
    let izraz = document.getElementById("rezultat_div").innerText;


    try {
        rezultat = eval(izraz);
        let res = Math.round(rezultat * 1e10) / 1e10;
        document.getElementById("rezultat_div").innerHTML = res;
        document.getElementById("iznad_rezultata").innerHTML = izraz + " =";
        brojac = 0;
        


    } catch {
        document.getElementById("rezultat_div").innerHTML = "Error";
        brojac = 0;
    }
}

function functionNum(num){
    
    if(brojac==0){
        document.getElementById("rezultat_div").innerHTML = num;
    }
    else{
        document.getElementById("rezultat_div").innerHTML += num;
        }
    brojac++;
    
}


function functionOperator(op){

   
    document.getElementById("rezultat_div").innerHTML += op;
    brojac++;

}



function functionCE(){
    document.getElementById("rezultat_div").innerHTML = 0;
    brojac = 0;
    document.getElementById("iznad_rezultata").innerHTML = "";

}

function DeleteItem(){

    if(brojac > 0){

document.getElementById("rezultat_div").innerText = document.getElementById("rezultat_div").innerText.slice(0, -1);
        if(brojac >= 1){
            brojac--;
        }
}
else{
    
    document.getElementById("rezultat_div").innerText = 0;
    document.getElementById("iznad_rezultata").innerText = "";

}
}

function PlusMinus(){

    let Minus = "-";

    if(document.getElementById("rezultat_div").innerText == 0){
        return;
    }

    if(document.getElementById("rezultat_div").innerText[0] != "-"){

        document.getElementById("rezultat_div").innerText = Minus + document.getElementById("rezultat_div").innerText;
    }else{
        document.getElementById("rezultat_div").innerText = document.getElementById("rezultat_div").innerText.slice(1);
    }
}

function koren(){

    if(brojac == 0){
        return;
    }
    number =  document.getElementById("rezultat_div").innerText;
    document.getElementById("rezultat_div").innerText = Math.round(Math.sqrt(document.getElementById("rezultat_div").innerText) * 1e10) / 1e10;
    document.getElementById("iznad_rezultata").innerText =  `√${number}` + " =";
    
    
}

function functionSquare(){

    

    const rezultat = document.getElementById("rezultat_div");
    const iznad = document.getElementById("iznad_rezultata");

    const broj = Number(rezultat.textContent);

    if (Number.isNaN(broj)) return;

    const brojNaKvadrat = broj ** 2;

    rezultat.textContent = brojNaKvadrat;
    iznad.textContent = `${broj}²` + " =";
    brojac = 0;
}

function regexCheckOperator(op){

let provera = document.getElementById("rezultat_div").innerText + op;

if (  regex.test(provera)   ){
    
    functionOperator(op);
    
}
else{


}
}

function lastIsDigit(str) {
  if (!str) return false;
  const c = str.at(-1);
  return c >= '0' && c <= '9';
}

function otvorenaZagrada(){

    if(brojac == 0){

        document.getElementById("rezultat_div").innerText = "(";
        otvorenaZagradaa++;
        brojac++;
        return;
    }

    if(brojac > 0 && lastIsDigit(document.getElementById("rezultat_div").innerText) ){

        document.getElementById("rezultat_div").innerText += "*(";
        otvorenaZagradaa++;
        brojac++

        return;

    }

     document.getElementById("rezultat_div").innerText += "(";
     otvorenaZagradaa++;
     brojac++;


}

function zatvorenaZagrada(){

    if(otvorenaZagradaa == 0){
        return;
    }

    if(brojac == 0){

    
        return;
    }

    if(brojac > 0){

        document.getElementById("rezultat_div").innerText += ")";
        otvorenaZagradaa--;
    }

}

/*function regexCheckOperator2(op){

if (  !(regex.test(document.getElementById("rezultat_div").innerText))  ){
    
    return;
}

functionOperator(op);

}
*/



