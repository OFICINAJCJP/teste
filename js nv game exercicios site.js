window.dicas = localStorage.getItem('dica')
window.nvlfn = localStorage.getItem('fnlz')
window.acertos1 = localStorage.getItem('acertos1')
window.acertos2 = localStorage.getItem('acertos2')
window.acertos3 = localStorage.getItem('acertos3')
window.acertos4 = localStorage.getItem('acertos4')
window.acertos5 = localStorage.getItem('acertos5')
window.acertos6 = localStorage.getItem('acertos6')
if(window.acertos1 == null || window.acertos1 == undefined){
    window.acertos1 = 0
}
if(window.acertos2 == null || window.acertos2 == undefined){
    window.acertos2 = 0
}
if(window.acertos3 == null || window.acertos3 == undefined){
    window.acertos3 = 0
}
if(window.acertos4 == null || window.acertos4 == undefined){
    window.acertos4 = 0
}
if(window.acertos5 == null || window.acertos5 == undefined){
    window.acertos5 = 0
}
if(window.acertos6 == null || window.acertos6 == undefined){
    window.acertos6 = 0
}
if(window.nvlfn == null || window.nvlfn == undefined){
    window.nvlfn = 0
}
if(window.acertos1 != 0){
    if(window.acertos1 == 1){
        document.getElementById("brg1").value = "20"
        document.getElementById("brh1").value = "20"
        document.getElementById("brh2").value = `${Number(document.getElementById("brh2").value) + 3}`
    }
    if(window.acertos1 == 2){
        document.getElementById("brg1").value = "40"
        document.getElementById("brh1").value = "40"
        document.getElementById("brh2").value = `${Number(document.getElementById("brh2").value) + 6}`
    }
    if(window.acertos1 == 3){
        document.getElementById("brg1").value = "60"
        document.getElementById("brh1").value = "60"
        document.getElementById("brh2").value = `${Number(document.getElementById("brh2").value) + 9}`
    }
    if(window.acertos1 == 4){
        document.getElementById("brg1").value = "80"
        document.getElementById("brh1").value = "80"
        document.getElementById("brh2").value = `${Number(document.getElementById("brh2").value) + 12}`

    }
    if(window.acertos1 == 5){
        document.getElementById("brg1").value = "100"
        document.getElementById("brh1").value = "100"
        document.getElementById("brh2").value = `${Number(document.getElementById("brh2").value) + 16.5}`
    }
}
if(window.acertos2 != 0){
    if(window.acertos2 == 1){
        document.getElementById("brg2").value = "20"
        document.getElementById("brh1").value = "20"
        document.getElementById("brh2").value = `${Number(document.getElementById("brh2").value) + 3}`
    }
    if(window.acertos2 == 2){
        document.getElementById("brg2").value = "40"
        document.getElementById("brh1").value = "40"
        document.getElementById("brh2").value = `${Number(document.getElementById("brh2").value) + 6}`
    }
    if(window.acertos2 == 3){
        document.getElementById("brg2").value = "60"
        document.getElementById("brh1").value = "60"
        document.getElementById("brh2").value = `${Number(document.getElementById("brh2").value) + 9}`
    }
    if(window.acertos2 == 4){
        document.getElementById("brg2").value = "80"
        document.getElementById("brh1").value = "80"
        document.getElementById("brh2").value = `${Number(document.getElementById("brh2").value) + 12}`
    }
    if(window.acertos2 == 5){
        document.getElementById("brg2").value = "100"
        document.getElementById("brh1").value = "100"
        document.getElementById("brh2").value = `${Number(document.getElementById("brh2").value) + 16.5}`
    }
}
if(window.acertos3 != 0){
    if(window.acertos3 == 1){
        document.getElementById("brg3").value = "20"
        document.getElementById("brh1").value = "20"
        document.getElementById("brh2").value = `${Number(document.getElementById("brh2").value) + 3}`
    }
    if(window.acertos3 == 2){
        document.getElementById("brg3").value = "40"
        document.getElementById("brh1").value = "40"
        document.getElementById("brh2").value = `${Number(document.getElementById("brh2").value) + 6}`
    }
    if(window.acertos3 == 3){
        document.getElementById("brg3").value = "60"
        document.getElementById("brh1").value = "60"
        document.getElementById("brh2").value = `${Number(document.getElementById("brh2").value) + 9}`
    }
    if(window.acertos3 == 4){
        document.getElementById("brg3").value = "80"
        document.getElementById("brh1").value = "80"
        document.getElementById("brh2").value = `${Number(document.getElementById("brh2").value) + 12}`
    }
    if(window.acertos3 == 5){
        document.getElementById("brg3").value = "100"
        document.getElementById("brh1").value = "100"
        document.getElementById("brh2").value = `${Number(document.getElementById("brh2").value) + 16.5}`
    }
}
if(window.acertos4 != 0){
    if(window.acertos4 == 1){
        document.getElementById("brg4").value = "20"
        document.getElementById("brh1").value = "20"
        document.getElementById("brh2").value = `${Number(document.getElementById("brh2").value) + 3}`
    }
    if(window.acertos4 == 2){
        document.getElementById("brg4").value = "40"
        document.getElementById("brh1").value = "40"
        document.getElementById("brh2").value = `${Number(document.getElementById("brh2").value) + 6}`
    }
    if(window.acertos4 == 3){
        document.getElementById("brg4").value = "60"
        document.getElementById("brh1").value = "60"
        document.getElementById("brh2").value = `${Number(document.getElementById("brh2").value) + 9}`
    }
    if(window.acertos4 == 4){
        document.getElementById("brg4").value = "80"
        document.getElementById("brh1").value = "80"
        document.getElementById("brh2").value = `${Number(document.getElementById("brh2").value) + 12}`
    }
    if(window.acertos4 == 5){
        document.getElementById("brg4").value = "100"
        document.getElementById("brh1").value = "100"
        document.getElementById("brh2").value = `${Number(document.getElementById("brh2").value) + 16.5}`
    }
}
if(window.acertos5 != 0){
    if(window.acertos5 == 1){
        document.getElementById("brg5").value = "20"
        document.getElementById("brh1").value = "20"
        document.getElementById("brh2").value = `${Number(document.getElementById("brh2").value) + 3}`
    }
    if(window.acertos5 == 2){
        document.getElementById("brg5").value = "40"
        document.getElementById("brh1").value = "40"
        document.getElementById("brh2").value = `${Number(document.getElementById("brh2").value) + 6}`
    }
    if(window.acertos5 == 3){
        document.getElementById("brg5").value = "60"
        document.getElementById("brh1").value = "60"
        document.getElementById("brh2").value = `${Number(document.getElementById("brh2").value) + 9}`
    }
    if(window.acertos5 == 4){
        document.getElementById("brg5").value = "80"
        document.getElementById("brh1").value = "80"
        document.getElementById("brh2").value = `${Number(document.getElementById("brh2").value) + 12}`
    }
    if(window.acertos5 == 5){
        document.getElementById("brg5").value = "100"
        document.getElementById("brh1").value = "100"
        document.getElementById("brh2").value = `${Number(document.getElementById("brh2").value) + 16.5}`
    }
}
if(window.acertos6 != 0){
    if(window.acertos6 == 1){
        document.getElementById("brg6").value = "20"
        document.getElementById("brh1").value = "20"
        document.getElementById("brh2").value = `${Number(document.getElementById("brh2").value) + 3}`
    }
    if(window.acertos6 == 2){
        document.getElementById("brg6").value = "40"
        document.getElementById("brh1").value = "40"
        document.getElementById("brh2").value = `${Number(document.getElementById("brh2").value) + 6}`
    }
    if(window.acertos6 == 3){
        document.getElementById("brg6").value = "60"
        document.getElementById("brh1").value = "60"
        document.getElementById("brh2").value = `${Number(document.getElementById("brh2").value) + 9}`
    }
    if(window.acertos6 == 4){
        document.getElementById("brg6").value = "80"
        document.getElementById("brh1").value = "80"
        document.getElementById("brh2").value = `${Number(document.getElementById("brh2").value) + 12}`
    }
    if(window.acertos6 == 5){
        document.getElementById("brg6").value = "100"
        document.getElementById("brh1").value = "100"
        document.getElementById("brh2").value = `${Number(document.getElementById("brh2").value) + 16.5}`
    }
}
document.getElementById("brh3").value = window.nvlfn
if(window.dicas == null || window.dicas == undefined){
    window.dicas = 0
}
if(window.dicas == "01"){
    window.dicas = 1
}
if(window.dicas == "11"){
    window.dicas = 2
}
if(window.dicas == "21"){
    window.dicas = 3
}
if(window.dicas == "31"){
    window.dicas = 4
}
if(window.dicas == "41"){
    window.dicas = 5
}
if(window.dicas == "51"){
    window.dicas = 6
}
if(window.dicas == "61"){
    window.dicas = 7
}
window.fase = localStorage.getItem('fase')
document.getElementById("dicas").textContent = `DICAS:${window.dicas}`
function entrafase(n){
    localStorage.setItem("dica", window.dicas)
    if(n==2){
        window.n = 2
    }
    else if(n==3){
        window.n = 3
    }
    else if(n==4){
        window.n = 4
    }
    else if(n==5){
        window.n = 5
    }
    else if(n==6){
        window.n = 6
    }
    else{
        window.n = 1
    }
    window.fase = window.n
    localStorage.setItem("fase", window.fase)
    window.location.href = "fase1 game exercicios.html"
}
function voltar(){
    window.location.href = "menus site.html"
}