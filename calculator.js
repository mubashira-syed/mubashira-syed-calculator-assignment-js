function dabaya(e) {
    // console.log(e);
    document.getElementById("inp").value += e;
}
function eq() {
    let a = document.getElementById("inp");

    a.value = eval(a.value);
}
function clr() {
    document.getElementById("inp").value = "";
}
gsap.from("h1",
     {color:"pink",
        duration: 1,
        delay: 0.2,
         x:30, rotation:160, scale:0.5});
gsap.from("input",
     {backgroundColor:"pink",
        duration: 1,
        delay: 0.1,
         x:30, rotation:360, scale:0.5});
gsap.from("button",
     {backgroundColor:"pink",
        duration: 1,
        delay: 0.2,
         x:30, rotation:360, scale:0.5});