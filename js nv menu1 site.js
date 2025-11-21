if (window.innerWidth < 768 && window.innerHeight > window.innerWidth) {
    window.alert("Coloque o dispositivo em modo de paisagem (deitado), antes de clicar em 'OK'")
}
let count = 1
    document.getElementById("radio1").checked = true
    document.getElementById("bm1").style.backgroundColor = "black"
    document.addEventListener("keydown", event => {
    if (event.key === "ArrowRight") nexImage();
    if (event.key === "ArrowLeft") antImage();});
function mdimg1(){
    document.getElementById("bm1").style.backgroundColor = "black"
    document.getElementById("bm2").style.backgroundColor = "rgba(218, 197, 159, 0)"
    document.getElementById("bm3").style.backgroundColor = "rgba(218, 197, 159, 0)"
    document.getElementById("bm4").style.backgroundColor = "rgba(218, 197, 159, 0)"
}
function mdimg2(){
    document.getElementById("bm1").style.backgroundColor = "rgba(218, 197, 159, 0)"
    document.getElementById("bm2").style.backgroundColor = "black"
    document.getElementById("bm3").style.backgroundColor = "rgba(218, 197, 159, 0)"
    document.getElementById("bm4").style.backgroundColor = "rgba(218, 197, 159, 0)"
}
function mdimg3(){
    document.getElementById("bm1").style.backgroundColor = "rgba(218, 197, 159, 0)"
    document.getElementById("bm2").style.backgroundColor = "rgba(218, 197, 159, 0)"
    document.getElementById("bm3").style.backgroundColor = "black"
    document.getElementById("bm4").style.backgroundColor = "rgba(218, 197, 159, 0)"
}
function mdimg4(){
    document.getElementById("bm1").style.backgroundColor = "rgba(218, 197, 159, 0)"
    document.getElementById("bm2").style.backgroundColor = "rgba(218, 197, 159, 0)"
    document.getElementById("bm3").style.backgroundColor = "rgba(218, 197, 159, 0)"
    document.getElementById("bm4").style.backgroundColor = "black"
}
let touchStartX = 0;
let touchEndX = 0;
document.addEventListener("touchstart", event => {
    touchStartX = event.changedTouches[0].screenX;
}, false);

document.addEventListener("touchend", event => {
    touchEndX = event.changedTouches[0].screenX;
    handleGesture();
}, false);

function handleGesture() {
    if (touchStartX - touchEndX > 50) {
        nexImage();
    }
    else if (touchEndX - touchStartX > 50) {
        antImage();
    }
}
function nexImage(){
    count++
    if(count > 4){
        count = 1
    }
    document.getElementById("radio"+count).checked = true
    if(count==1){
        document.getElementById("bm1").style.backgroundColor = "black"
        document.getElementById("bm2").style.backgroundColor = "rgba(218, 197, 159, 0)"
        document.getElementById("bm3").style.backgroundColor = "rgba(218, 197, 159, 0)"
        document.getElementById("bm4").style.backgroundColor = "rgba(218, 197, 159, 0)"
    }
    else if(count==2){
        document.getElementById("bm1").style.backgroundColor = "rgba(218, 197, 159, 0)"
        document.getElementById("bm2").style.backgroundColor = "black"
        document.getElementById("bm3").style.backgroundColor = "rgba(218, 197, 159, 0)"
        document.getElementById("bm4").style.backgroundColor = "rgba(218, 197, 159, 0)"
    }
    else if(count==3){
        document.getElementById("bm1").style.backgroundColor = "rgba(218, 197, 159, 0)"
        document.getElementById("bm2").style.backgroundColor = "rgba(218, 197, 159, 0)"
        document.getElementById("bm3").style.backgroundColor = "black"
        document.getElementById("bm4").style.backgroundColor = "rgba(218, 197, 159, 0)"
    }
    else if(count==4){
        document.getElementById("bm1").style.backgroundColor = "rgba(218, 197, 159, 0)"
        document.getElementById("bm2").style.backgroundColor = "rgba(218, 197, 159, 0)"
        document.getElementById("bm3").style.backgroundColor = "rgba(218, 197, 159, 0)"
        document.getElementById("bm4").style.backgroundColor = "black"
    }
}
function antImage(){
    count--
    if(count < 1){
        count = 1
    }
    document.getElementById("radio"+count).checked = true
    if(count==1){
        document.getElementById("bm1").style.backgroundColor = "black"
        document.getElementById("bm2").style.backgroundColor = "rgba(218, 197, 159, 0)"
        document.getElementById("bm3").style.backgroundColor = "rgba(218, 197, 159, 0)"
        document.getElementById("bm4").style.backgroundColor = "rgba(218, 197, 159, 0)"
    }
    else if(count==2){
        document.getElementById("bm1").style.backgroundColor = "rgba(218, 197, 159, 0)"
        document.getElementById("bm2").style.backgroundColor = "black"
        document.getElementById("bm3").style.backgroundColor = "rgba(218, 197, 159, 0)"
        document.getElementById("bm4").style.backgroundColor = "rgba(218, 197, 159, 0)"
    }
    else if(count==3){
        document.getElementById("bm1").style.backgroundColor = "rgba(218, 197, 159, 0)"
        document.getElementById("bm2").style.backgroundColor = "rgba(218, 197, 159, 0)"
        document.getElementById("bm3").style.backgroundColor = "black"
        document.getElementById("bm4").style.backgroundColor = "rgba(218, 197, 159, 0)"
    }
    else if(count==4){
        document.getElementById("bm1").style.backgroundColor = "rgba(218, 197, 159, 0)"
        document.getElementById("bm2").style.backgroundColor = "rgba(218, 197, 159, 0)"
        document.getElementById("bm3").style.backgroundColor = "rgba(218, 197, 159, 0)"
        document.getElementById("bm4").style.backgroundColor = "black"
    }
}
function volta(){
    window.location.href = "menus site.html"
}