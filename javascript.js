// 25 line of code 10 line is the logical and other 15 lines is the general line.
document.addEventListener("keydown", (e) => {
    if (e.key == "Enter") {
        myFunction();

    }
})
function myFunction() {
    let input = Number(document.getElementById('input').value);
    let result = "";
    let loopPattern = "";
    let finalPattern = "";
    for (i = 1; i <= input; i++) {
        let j = 1;
        while(j<=i) {
            loopPattern+= "*";
           j++
        }
        finalPattern += loopPattern + "<br>"
        loopPattern = "";
    }
    result = finalPattern
    document.getElementById('output').style.display = "flex";
    document.getElementById('output').innerHTML = result;
}