var modo = ""
function cxalunomd1(){
    const cxaluno = document.getElementById("cxaluno")
    cxaluno.style.border = "5px solid green"
}
function cxalunomd2(){
    const cxaluno = document.getElementById("cxaluno")
    cxaluno.style.border = "5px solid whitesmoke"
}
function cxprofemd1(){
    const cxprofe = document.getElementById("cxprofe")
    cxprofe.style.border = "5px solid green"
}
function cxprofemd2(){
    const cxprofe = document.getElementById("cxprofe")
    cxprofe.style.border = "5px solid whitesmoke"
}
function bot1md1(){
    const bot1 = document.getElementById('bot1')
    bot1.style.border = "5px solid greenyellow"
}
function bot1md2(){
    const bot1 = document.getElementById('bot1')
    bot1.style.border = "5px solid antiquewhite"
}
function bot2md1(){
    const bot2 = document.getElementById('bot2')
    bot2.style.border = "5px solid greenyellow"
}
function bot2md2(){
    const bot2 = document.getElementById('bot2')
    bot2.style.border = "5px solid antiquewhite"
}
function bot3md1(){
    const bot3 = document.getElementById('bot3')
    bot3.style.border = "5px solid greenyellow"
}
function bot3md2(){
    const bot3 = document.getElementById('bot3')
    bot3.style.border = "5px solid antiquewhite"
}
function bot4md1(){
    const bot4 = document.getElementById('bot4')
    bot4.style.border = "5px solid red"
}
function bot4md2(){
    const bot4 = document.getElementById('bot4')
    bot4.style.border = "5px solid antiquewhite"
}
function clickbot1(){
    localStorage.setItem("modo", "Estudante")
    window.location.href = "menus site.html"
}
function clickbot2(){
    const flblur = document.getElementById("filtroblur")
    const login = document.getElementById("login")
    flblur.style.zIndex = "1"
    login.style.zIndex = "1"
}
function clickbot3(){
    var senha = document.getElementById("txtsenha").value
    if(senha === "!Teste123"){
        localStorage.setItem("modo", "Professor")
        window.location.href = "menus site.html"
    }
}
function clickbot4(){
    const flblur = document.getElementById("filtroblur")
    const login = document.getElementById("login")
    flblur.style.zIndex = "-1"
    login.style.zIndex = "-1"
}