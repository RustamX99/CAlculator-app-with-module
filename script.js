const inp1 = document.getElementById("inp1");
const inp2 = document.getElementById("inp2");
const btnqoshish = document.getElementById("qoshish")
const btnayirma = document.getElementById("ayirma")
const btnkopaytma = document.getElementById("kopaytma")
const btnbolinma = document.getElementById("bolinma")
const result = document.getElementById("result")

import { ayirish, bolish, kopaytma, test } from "./index.js";



btnqoshish.addEventListener("click", () => {
    const val1 = Number(inp1.value);
    const val2 = Number(inp2.value);
    
    result.innerHTML = `Result: ${test(val1, val2)}`
})

btnayirma.addEventListener("click", () => {
    const val1 = Number(inp1.value);
    const val2 = Number(inp2.value);
    
    result.innerHTML = `Result: ${ayirish(val1, val2)}`;
})
btnkopaytma.addEventListener("click", () => {
    const val1 = Number(inp1.value);
    const val2 = Number(inp2.value);
    
    result.innerHTML = `Result: ${kopaytma(val1, val2)}`;
})
btnbolinma.addEventListener("click", () => {
    const val1 = Number(inp1.value);
    const val2 = Number(inp2.value);
    
    result.innerHTML = `Result: ${bolish(val1, val2)}`;
})
console.log(kopaytma(val1, val2));
console.log(bolish(val1, val2));
console.log(ayirish(val1, val2));