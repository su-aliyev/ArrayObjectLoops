let num = Number(prompt("Reqemi daxil edin: "));
let c = 0;
let len = String(num).length;

for (let i = 0; i < len; i++) {
    c += Number(String(num)[i]) ** len;
}

if (c == num) {
    console.log("Armstrong ededidir");
} else {
    console.log("Armstrong ededi deyil");
}
