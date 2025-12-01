const PI = 3.14;
let circumference;
let radius;
document.getElementById("MySubmit").onclick = function(){
    radius = document.getElementById("MyText").value;
    radius = Number(radius);
    circumference= 2 * PI * radius;
    document.getElementById("H3").textContent= circumference + "cm";

    console.log(circumference);
}