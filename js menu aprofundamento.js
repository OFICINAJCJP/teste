document.addEventListener("DOMContentLoaded", function() {
    window.md = localStorage.getItem('modo')
    if(window.md == "Estudante"){
        document.getElementById("txtprofe").style.display = "none"
    }
})
function volta(){
    window.location.href = "menus site.html"
}
