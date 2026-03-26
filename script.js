const rates = {
    EUR: 1,
    USD: 1.1,
    ALL: 100
};

let convert = document.getElementById("convert");

convert.onclick = function () {
    let amount = document.getElementById("amount").value; // + e bën numër
    let from = document.getElementById("from").value;
    let to = document.getElementById("to").value;
    let result = document.getElementById("result");

    if (!amount || amount <= 0) {
        result.innerText = "Vendos nje vlere valide!";
        return;
    }

    let final = (amount / rates[from]) * rates[to];
    result.innerText = amount + " " + from + " = " + final.toFixed(2) + " " + to;
};

let swap=document.getElementById("swap");
swap.onclick=function(){
    let temp=from.value;
    from.value=to.value;
    to.value=temp;
}
