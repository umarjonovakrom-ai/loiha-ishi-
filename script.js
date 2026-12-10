
let p = prompt("1 - Raqamingizni kiriting");
let b = prompt("Tanlang \n 1)+ \n 2)/ \n 3)* \n 4)-");
let j = prompt("2 - Raqamingizni kiriting");

let box = document.getElementById("box");
let child = document.getElementById("child");
let child2 = document.getElementById("child2");
let child3 = document.getElementById("child3");
let but1 = document.getElementById("but1");
let but2 = document.getElementById("but2");

if (b === "1") {
    child.textContent = p;
    child2.textContent = "+";
    child3.textContent = j;
}
else if (b === "2") {
    child.textContent = p;
    child2.textContent = "/";
    child3.textContent = j;
}
else if (b === "3") {
    child.textContent = p;
    child2.textContent = "*";
    child3.textContent = j;
}
else if (b === "4") {
    child.textContent = p;
    child2.textContent = "-";
    child3.textContent = j;
}
else {
    alert("Noto'g'ri ma'lumot kiritildi!");
}

function btn() {
    if (b === "1") {
        but2.textContent = "Natija: " + (Number(p) + Number(j));
    }
    else if (b === "2") {
        but2.textContent = "Natija: " + (Number(p) / Number(j));
    }
    else if (b === "3") {
        but2.textContent = "Natija: " + (Number(p) * Number(j));
    }
    else if (b === "4") {
        but2.textContent = "Natija: " + (Number(p) - Number(j));
    }
    else {
        alert("Noto'g'ri amal tanlandi!");
    }
}


 



