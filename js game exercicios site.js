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
window.verfasC = JSON.parse(localStorage.getItem('nfases') || "[]")
document.getElementById("dicas").textContent = `DICAS:${window.dicas}`
function verifica(n){
    localStorage.setItem("dica", window.dicas)
    if(n==2 && JSON.parse(localStorage.getItem('nfases')).includes(1) && window.nvlfn == 16){
        window.n = 2
    }
    else if(n==3 && JSON.parse(localStorage.getItem('nfases')).includes(2) && JSON.parse(localStorage.getItem('nfases')).includes(1) && window.nvlfn == 33){
        window.n = 3
    }
    else if(n==4 && JSON.parse(localStorage.getItem('nfases')).includes(3) && JSON.parse(localStorage.getItem('nfases')).includes(2) && JSON.parse(localStorage.getItem('nfases')).includes(1) && window.nvlfn == 49){
        window.n = 4
    }
    else if(n==5 && JSON.parse(localStorage.getItem('nfases')).includes(4) && JSON.parse(localStorage.getItem('nfases')).includes(3) && JSON.parse(localStorage.getItem('nfases')).includes(2) && JSON.parse(localStorage.getItem('nfases')).includes(1) && window.nvlfn == 65){
        window.n = 5
    }
    else if(n==6 && JSON.parse(localStorage.getItem('nfases')).includes(5) && JSON.parse(localStorage.getItem('nfases')).includes(4) && JSON.parse(localStorage.getItem('nfases')).includes(3) && JSON.parse(localStorage.getItem('nfases')).includes(2) && JSON.parse(localStorage.getItem('nfases')).includes(1) && window.nvlfn == 84){
        window.n = 6
    }
    else{
        window.n = 1
    }
    window.fase = window.n
    window.verfasC.push(window.n)
    localStorage.setItem("nfases", JSON.stringify(window.verfasC))
    localStorage.setItem("fase", window.fase)
    window.location.href = "fase1 game exercicios.html"
}
if(Math.max(...JSON.parse(localStorage.getItem('nfases') || "[]")) == 0){
    var cr6 = document.getElementById("fase6")
    var cr5 = document.getElementById("fase5")
    var cr4 = document.getElementById("fase4")
    var cr3 = document.getElementById("fase3")
    var cr2 = document.getElementById("fase2")
    var cr1 = document.getElementById("fase1")
    cr1.style.backgroundColor = "rgba(128, 128, 128, 0.4)"
    cr2.style.backgroundColor = "rgba(128, 128, 128, 0.4)"
    cr3.style.backgroundColor = "rgba(128, 128, 128, 0.4)"
    cr4.style.backgroundColor = "rgba(128, 128, 128, 0.4)"
    cr5.style.backgroundColor = "rgba(128, 128, 128, 0.4)"
    cr6.style.backgroundColor = "rgba(128, 128, 128, 0.4)"
}
else if(Math.max(...JSON.parse(localStorage.getItem('nfases') || "[]")) == 1){
    var cr1 = document.getElementById("fase1")
    cr1.style.backgroundColor = "rgba(255, 166, 0, 0.8)"
}
else if(Math.max(...JSON.parse(localStorage.getItem('nfases') || "[]")) == 2){
    var cr2 = document.getElementById("fase2")
    var cr1 = document.getElementById("fase1")
    cr1.style.backgroundColor = "rgba(255, 166, 0, 0.8)"
    cr2.style.backgroundColor = "rgba(255, 166, 0, 0.8)"
}
else if(Math.max(...JSON.parse(localStorage.getItem('nfases') || "[]")) == 3){
    var cr3 = document.getElementById("fase3")
    var cr2 = document.getElementById("fase2")
    var cr1 = document.getElementById("fase1")
    cr1.style.backgroundColor = "rgba(255, 166, 0, 0.8)"
    cr2.style.backgroundColor = "rgba(255, 166, 0, 0.8)"
    cr3.style.backgroundColor = "rgba(255, 166, 0, 0.8)"
}
else if(Math.max(...JSON.parse(localStorage.getItem('nfases') || "[]")) == 4){
    var cr4 = document.getElementById("fase4")
    var cr3 = document.getElementById("fase3")
    var cr2 = document.getElementById("fase2")
    var cr1 = document.getElementById("fase1")
    cr1.style.backgroundColor = "rgba(255, 166, 0, 0.8)"
    cr2.style.backgroundColor = "rgba(255, 166, 0, 0.8)"
    cr3.style.backgroundColor = "rgba(255, 166, 0, 0.8)"
    cr4.style.backgroundColor = "rgba(255, 166, 0, 0.8)"
}
else if(Math.max(...JSON.parse(localStorage.getItem('nfases') || "[]")) == 5){
    var cr5 = document.getElementById("fase5")
    var cr4 = document.getElementById("fase4")
    var cr3 = document.getElementById("fase3")
    var cr2 = document.getElementById("fase2")
    var cr1 = document.getElementById("fase1")
    cr1.style.backgroundColor = "rgba(255, 166, 0, 0.8)"
    cr2.style.backgroundColor = "rgba(255, 166, 0, 0.8)"
    cr3.style.backgroundColor = "rgba(255, 166, 0, 0.8)"
    cr4.style.backgroundColor = "rgba(255, 166, 0, 0.8)"
    cr5.style.backgroundColor = "rgba(255, 166, 0, 0.8)"
}
else if(Math.max(...JSON.parse(localStorage.getItem('nfases') || "[]")) == 6){
    var cr6 = document.getElementById("fase6")
    var cr5 = document.getElementById("fase5")
    var cr4 = document.getElementById("fase4")
    var cr3 = document.getElementById("fase3")
    var cr2 = document.getElementById("fase2")
    var cr1 = document.getElementById("fase1")
    cr1.style.backgroundColor = "rgba(255, 166, 0, 0.8)"
    cr2.style.backgroundColor = "rgba(255, 166, 0, 0.8)"
    cr3.style.backgroundColor = "rgba(255, 166, 0, 0.8)"
    cr4.style.backgroundColor = "rgba(255, 166, 0, 0.8)"
    cr5.style.backgroundColor = "rgba(255, 166, 0, 0.8)"
    cr6.style.backgroundColor = "rgba(255, 166, 0, 0.8)"
}
else if(Math.max(...JSON.parse(localStorage.getItem('nfases') || "[]")) == 0){
    var cr6 = document.getElementById("fase6")
    var cr5 = document.getElementById("fase5")
    var cr4 = document.getElementById("fase4")
    var cr3 = document.getElementById("fase3")
    var cr2 = document.getElementById("fase2")
    var cr1 = document.getElementById("fase1")
    cr1.style.backgroundColor = "rgba(128, 128, 128, 0.4)"
    cr2.style.backgroundColor = "rgba(128, 128, 128, 0.4)"
    cr3.style.backgroundColor = "rgba(128, 128, 128, 0.4)"
    cr4.style.backgroundColor = "rgba(128, 128, 128, 0.4)"
    cr5.style.backgroundColor = "rgba(128, 128, 128, 0.4)"
    cr6.style.backgroundColor = "rgba(128, 128, 128, 0.4)"
}
function volta(){
    window.location.href = "menus site.html"
}

function restnvs(){
    var vlrrest = JSON.parse(localStorage.getItem('nfases'))
    vlrrest = [0, 0, 0]
    window.nvlfn = 0
    var dcs = 0
    var act = 0
    localStorage.setItem("acertos1", act)
    localStorage.setItem("acertos2", act)
    localStorage.setItem("acertos3", act)
    localStorage.setItem("acertos4", act)
    localStorage.setItem("acertos5", act)
    localStorage.setItem("acertos6", act)
    localStorage.setItem("dica", dcs)
    localStorage.setItem("fnlz", window.nvlfn)
    localStorage.setItem("nfases", JSON.stringify(vlrrest))
}