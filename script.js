function afficher() {
    let a = Number(document.getElementById("num1").value);
    let b = Number(document.getElementById("num2").value);

    document.getElementById("addition").innerText = "Addition " + a +" + " + b +" = " + ( a + b );
    document.getElementById("soustraction").innerText = "Soustraction "+ a +" - "+ b +" = " + ( a - b );
    document.getElementById("multiplication").innerText = "Multiplication "+ a +" x "+ b +" = " + ( a * b );
    document.getElementById("division").innerText = "Division "+ a +" / "+ b +" = " + (a/b);
}
