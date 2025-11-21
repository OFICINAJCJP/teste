document.addEventListener("DOMContentLoaded", function() {
    window.md = localStorage.getItem('modo')
    if(window.md == "Professor"){
        window.perm = 1
        if(Number(fase) === 1){
            if(window.perm == 1){
                var btnx = document.getElementById("alt1")
                btnx.style.border = "5px solid rgba(128, 200, 128, 0.8)"
            }
        }
        if(Number(fase) === 2){
            if(window.perm == 1){
                var btnx = document.getElementById("alt4")
                btnx.style.border = "5px solid rgba(128, 200, 128, 0.8)"
            }
        }
        if(Number(fase) === 3){
            if(window.perm == 1){
                var btnx = document.getElementById("alt3")
                btnx.style.border = "5px solid rgba(128, 200, 128, 0.8)"
            }
        }
        if(Number(fase) === 4){
            if(window.perm == 1){
                var btnx = document.getElementById("alt1")
                btnx.style.border = "5px solid rgba(128, 200, 128, 0.8)"
            }
        }
        if(Number(fase) === 5){
            if(window.perm == 1){
                var btnx = document.getElementById("alt1")
                btnx.style.border = "5px solid rgba(128, 200, 128, 0.8)"
            }
        }
        if(Number(fase) === 6){
            if(window.perm == 1){
                var btnx = document.getElementById("alt2")
                btnx.style.border = "5px solid rgba(128, 200, 128, 0.8)"
            }
        }
    }
})
const fase = localStorage.getItem('fase')
window.fase = fase
window.perg = 1
const dicas = localStorage.getItem('dica')
window.dicas = dicas
window.acertos1 = 0
window.acertos2 = 0
window.acertos3 = 0
window.acertos4 = 0
window.acertos5 = 0
window.acertos6 = 0
if(window.dicas == null){
    window.dicas = 0
}
document.getElementById("dicas").textContent = `DICAS:${window.dicas}`
window.resp = 0
window.fn = 0
function quiz(){
document.getElementById("qst").textContent = `QUESTÃO: ${window.perg}`
    if(Number(fase) === 1){
        if(window.perg == 1){
            var pergunta1 = "Das figuras geométricas a seguir, marque a alternativa que possui somente figuras planas:"
            var respostaC1 = "Pentágono, círculo, quadrilátero, triângulo."
            var respostaE1 = "Quadrado, retângulo, cone, trapézio."
            var respostaE12 = "Cubo, triângulo, pirâmide, circunferência."
            var respostaE13 = "Esfera, retângulo, hexágono, prisma."
            document.getElementById("exrc").textContent = pergunta1
            document.getElementById("rsps1").textContent = respostaC1
            document.getElementById("rsps2").textContent = respostaE1
            document.getElementById("rsps3").textContent = respostaE12
            document.getElementById("rsps4").textContent = respostaE13
        }
        if(window.perg == 2){
            var pergunta2 = "(IFSP - 2016) Uma praça pública em forma de circunferência tem raio de 18 metros. Diante do exposto, assinale a alternativa que apresenta sua área."
            var respostaC2 = "1.017,36 m²"
            var respostaE2 = "1.254,98 m²"
            var respostaE22 = "1.589,77 m²"
            var respostaE23 = "1.589,77 m²"
            document.getElementById("exrc").textContent = pergunta2
            document.getElementById("rsps1").textContent = respostaE22
            document.getElementById("rsps2").textContent = respostaE2
            document.getElementById("rsps3").textContent = respostaC2
            document.getElementById("rsps4").textContent = respostaE23
            if(window.perm == 1){
                var btnx = document.getElementById("alt3")
                btnx.style.border = "5px solid rgba(128, 200, 128, 0.8)"
            }
        }
        if(window.perg == 3){
            var pergunta3 = "Marcelo comprou um terreno que possui formato de um retângulo, com dimensões de 27 metros de comprimento e 12 metros de largura. Sua irmã Tatiane comprou um terreno com a mesma área, entretanto, com formato quadrado. A medida do lado do terreno da Tatiane é"
            var respostaC3 = "18 metros"
            var respostaE3 = "19 metros"
            var respostaE32 = "15 metros"
            var respostaE33 = "16 metros"
            document.getElementById("exrc").textContent = pergunta3
            document.getElementById("rsps1").textContent = respostaE33
            document.getElementById("rsps2").textContent = respostaE3
            document.getElementById("rsps3").textContent = respostaE32
            document.getElementById("rsps4").textContent = respostaC3
            if(window.perm == 1){
                var btnx = document.getElementById("alt4")
                btnx.style.border = "5px solid rgba(128, 200, 128, 0.8)"
            }
        }
        if(window.perg == 4){
            var pergunta4 = "A área de um terreno triangular é de 196 metros quadrados. Se a medida de um dos lados desse terreno é igual a 14 metros, a altura desse terreno é de:"
            var respostaC4 = "28 metros"
            var respostaE4 = "26 metros"
            var respostaE42 = "24 metros"
            var respostaE43 = "22 metros"
            document.getElementById("exrc").textContent = pergunta4
            document.getElementById("rsps1").textContent = respostaE4
            document.getElementById("rsps2").textContent = respostaC4
            document.getElementById("rsps3").textContent = respostaE42
            document.getElementById("rsps4").textContent = respostaE43
            if(window.perm == 1){
                var btnx = document.getElementById("alt2")
                btnx.style.border = "5px solid rgba(128, 200, 128, 0.8)"
            }
        }
        if(window.perg == 5){
            var pergunta5 = "Durante visita na obra, o engenheiro responsável constatou que havia uma distorção nos ângulos do desenho da garagem. A ideia é que a garagem tenha formato de retângulo, com ângulos de 90°. Entretanto, ele verificou que dois ângulos do quadrilátero que demarcam o desenho mediam 95° e os outros dois mediam 85° cada. Os ângulos de 95° e 85° são classificados respectivamente como:"
            var respostaC5 = "obtuso e agudo"
            var respostaE5 = "reto e agudo."
            var respostaE52 = "reto e obtuso."
            var respostaE53 = " agudo e obtuso"
            document.getElementById("exrc").textContent = pergunta5
            document.getElementById("rsps1").textContent = respostaE52
            document.getElementById("rsps2").textContent = respostaE5
            document.getElementById("rsps3").textContent = respostaC5
            document.getElementById("rsps4").textContent = respostaE53
            if(window.perm == 1){
                var btnx = document.getElementById("alt3")
                btnx.style.border = "5px solid rgba(128, 200, 128, 0.8)"
            }
        }
        var conteudo = "Geometria plana"
        var dific = "Fácil"
        document.getElementById("cnct").textContent = `CONTEÚDO ENVOLVIDO: ${conteudo}`
        document.getElementById("nivel").textContent = `NÍVEL: ${dific}`
    }
    else if(Number(fase) === 2){
        if(window.perg == 1){
            var pergunta1 = "Carlos e Ana saíram de casa para trabalhar partindo do mesmo ponto, a garagem do prédio onde moram. Após 1 min, percorrendo um trajeto perpendicular, eles estavam a 13 m de distância um do outro. Se o carro de Carlos fez 7 m a mais que o de Ana durante esse tempo, a que distância eles estavam da garagem:"
            var respostaC1 = "Carlos estava a 12 m da garagem e Ana estava a 5 m."
            var respostaE1 = "Carlos estava a 14 m da garagem e Ana estava a 7 m."
            var respostaE12 = "Carlos estava a 10 m da garagem e Ana estava a 5 m."
            var respostaE13 = "Carlos estava a 13 m da garagem e Ana estava a 6 m."
            document.getElementById("exrc").textContent = pergunta1
            document.getElementById("rsps1").textContent = respostaE13
            document.getElementById("rsps2").textContent = respostaE1
            document.getElementById("rsps3").textContent = respostaE12
            document.getElementById("rsps4").textContent = respostaC1
        }
        if(window.perg == 2){
            var pergunta2 = "Carla ao procurar seu gatinho o avistou em cima de uma árvore. Ela então pediu ajuda a sua mãe e colocaram uma escada junto à árvore para ajudar o gato a descer. Sabendo que o gato estava a 8 metros do chão e a base da escada estava posicionada a 6 metros da árvore, qual o comprimento da escada utilizada para salvar o gatinho:"
            var respostaC2 = "10 metros."
            var respostaE2 = "8 metros."
            var respostaE22 = "14 metros."
            var respostaE23 = "12 metros."
            document.getElementById("exrc").textContent = pergunta2
            document.getElementById("rsps1").textContent = respostaE22
            document.getElementById("rsps2").textContent = respostaE2
            document.getElementById("rsps3").textContent = respostaC2
            document.getElementById("rsps4").textContent = respostaE23
            if(window.perm == 1){
                var btnx = document.getElementById("alt3")
                btnx.style.border = "5px solid rgba(128, 200, 128, 0.8)"
            }
        }
        if(window.perg == 3){
            var pergunta3 = "Um triângulo retângulo possui os lados perpendiculares medindo 7 cm e 24 cm, então a sua hipotenusa mede:"
            var respostaC3 = "25 cm"
            var respostaE3 = "20 cm"
            var respostaE32 = "32 cm"
            var respostaE33 = "35 cm"
            document.getElementById("exrc").textContent = pergunta3
            document.getElementById("rsps1").textContent = respostaE33
            document.getElementById("rsps2").textContent = respostaC3
            document.getElementById("rsps3").textContent = respostaE32
            document.getElementById("rsps4").textContent = respostaE3
            if(window.perm == 1){
                var btnx = document.getElementById("alt2")
                btnx.style.border = "5px solid rgba(128, 200, 128, 0.8)"
            }
        }
        if(window.perg == 4){
            var pergunta4 = "Um triângulo retângulo possui hipotenusa medindo 13 m e base medindo 5 m, então a área desse triângulo é igual a:"
            var respostaC4 = "30 m²"
            var respostaE4 = "20 m²"
            var respostaE42 = "15 m²"
            var respostaE43 = "35 m²"
            document.getElementById("exrc").textContent = pergunta4
            document.getElementById("rsps1").textContent = respostaE4
            document.getElementById("rsps2").textContent = respostaC4
            document.getElementById("rsps3").textContent = respostaE42
            document.getElementById("rsps4").textContent = respostaE43
            if(window.perm == 1){
                var btnx = document.getElementById("alt2")
                btnx.style.border = "5px solid rgba(128, 200, 128, 0.8)"
            }
        }
        if(window.perg == 5){
            var pergunta5 = "Um triângulo retângulo possui área igual a 24 cm². Sabendo que a sua base mede 6 cm, a medida da hipotenusa é:"
            var respostaC5 = "10 cm"
            var respostaE5 = "6 cm"
            var respostaE52 = "12 cm"
            var respostaE53 = "8 cm"
            document.getElementById("exrc").textContent = pergunta5
            document.getElementById("rsps1").textContent = respostaC5
            document.getElementById("rsps2").textContent = respostaE5
            document.getElementById("rsps3").textContent = respostaE52
            document.getElementById("rsps4").textContent = respostaE53
            if(window.perm == 1){
                var btnx = document.getElementById("alt1")
                btnx.style.border = "5px solid rgba(128, 200, 128, 0.8)"
            }
        }
        var conteudo = "Teorema de Pitágoras"
        var dific = "Fácil"
        document.getElementById("cnct").textContent = `CONTEÚDO ENVOLVIDO: ${conteudo}`
        document.getElementById("nivel").textContent = `NÍVEL: ${dific}`
    }
    else if(Number(fase) === 3){
        if(window.perg == 1){
            var pergunta1 = "(PUC) A soma dos quadrados dos três lados de um triângulo retângulo é igual a 32. Quanto mede a hipotenusa do triângulo:"
            var respostaC1 = "4"
            var respostaE1 = "3"
            var respostaE12 = "5"
            var respostaE13 = "6"
            document.getElementById("exrc").textContent = pergunta1
            document.getElementById("rsps1").textContent = respostaE13
            document.getElementById("rsps2").textContent = respostaE1
            document.getElementById("rsps3").textContent = respostaC1
            document.getElementById("rsps4").textContent = respostaE12
        }
        if(window.perg == 2){
            var pergunta2 = "(IDHTEC) O teorema de Pitágoras tem sido utilizado até hoje e com muita aplicabilidade a diversas situações cotidianas. Por exemplo, se uma escada de 5 m está encostada no topo em uma parede de 4 m, dá para descobrir que o pé dessa escada está afastado 3 m da parede. Imagine agora que essa escada possua 13 m e que o pé dela esteja afastado 5 m da parede. Qual a altura do topo da parede onde a escada está encostada:"
            var respostaC2 = "12 metros."
            var respostaE2 = "9 metros."
            var respostaE22 = "11 metros."
            var respostaE23 = "10 metros."
            document.getElementById("exrc").textContent = pergunta2
            document.getElementById("rsps1").textContent = respostaC2
            document.getElementById("rsps2").textContent = respostaE2
            document.getElementById("rsps3").textContent = respostaE22
            document.getElementById("rsps4").textContent = respostaE23
            if(window.perm == 1){
                var btnx = document.getElementById("alt1")
                btnx.style.border = "5px solid rgba(128, 200, 128, 0.8)"
            }
        }
        if(window.perg == 3){
            var pergunta3 = "(UFPI - Adaptada) Um avião decola, percorrendo uma trajetória retilínea, formando com o solo um ângulo de 30° (suponha que a região sobrevoada pelo avião seja plana). Depois de percorrer 1000 metros, a altura atingida pelo avião, em metros, é:"
            var respostaC3 = "500m"
            var respostaE3 = "600m"
            var respostaE32 = "300m"
            var respostaE33 = "400m"
            document.getElementById("exrc").textContent = pergunta3
            document.getElementById("rsps1").textContent = respostaE33
            document.getElementById("rsps2").textContent = respostaC3
            document.getElementById("rsps3").textContent = respostaE32
            document.getElementById("rsps4").textContent = respostaE3
            if(window.perm == 1){
                var btnx = document.getElementById("alt2")
                btnx.style.border = "5px solid rgba(128, 200, 128, 0.8)"
            }
        }
        if(window.perg == 4){
            var pergunta4 = "(IFG 2020) O desmatamento tem sido uma problemática crescente no Brasil. Supondo que, ao efetuar o desmatamento de uma determinada área, um madeireiro se depara com uma árvore que já se encontra quebrada; parte do tronco da árvore que se manteve fixa ao solo mede 3 m e forma com este um ângulo de 90⁰; a ponta da parte quebrada que toca o solo encontra-se a 4 m de distância da base da árvore. Qual era a altura da árvore antes de se quebrar:"
            var respostaC4 = "8m"
            var respostaE4 = "9m"
            var respostaE42 = "7m"
            var respostaE43 = "5m"
            document.getElementById("exrc").textContent = pergunta4
            document.getElementById("rsps1").textContent = respostaE4
            document.getElementById("rsps2").textContent = respostaE43
            document.getElementById("rsps3").textContent = respostaE42
            document.getElementById("rsps4").textContent = respostaC4
            if(window.perm == 1){
                var btnx = document.getElementById("alt4")
                btnx.style.border = "5px solid rgba(128, 200, 128, 0.8)"
            }
        }
        if(window.perg == 5){
            var pergunta5 = "(SAP SP 2013). Roberto irá cercar uma parte de seu terreno para fazer um canil. Como ele tem um alambrado de 10 metros, decidiu aproveitar o canto murado de seu terreno (em ângulo reto) e fechar essa área triangular esticando todo o alambrado, sem sobra. Se ele utilizou 6 metros de um muro, do outro muro ele irá utilizar, em metros é:"
            var respostaC5 = "8m"
            var respostaE5 = "7m"
            var respostaE52 = "9m"
            var respostaE53 = "10m"
            document.getElementById("exrc").textContent = pergunta5
            document.getElementById("rsps1").textContent = respostaE5
            document.getElementById("rsps2").textContent = respostaC5
            document.getElementById("rsps3").textContent = respostaE52
            document.getElementById("rsps4").textContent = respostaE53
            if(window.perm == 1){
                var btnx = document.getElementById("alt2")
                btnx.style.border = "5px solid rgba(128, 200, 128, 0.8)"
            }
        }
        var conteudo = "Teorema de Pitágoras"
        var dific = "Médio"
        document.getElementById("cnct").textContent = `CONTEÚDO ENVOLVIDO: ${conteudo}`
        document.getElementById("nivel").textContent = `NÍVEL: ${dific}`
    }
    else if(Number(fase) === 4){
        if(window.perg == 1){
            var pergunta1 = "Quando o Sol se encontra a 45º acima do horizonte, uma árvore projeta sua sombra no chão com o comprimento de 15 m. Determine a altura dessa árvore:"
            var respostaC1 = "15"
            var respostaE1 = "16"
            var respostaE12 = "14"
            var respostaE13 = "20"
            document.getElementById("exrc").textContent = pergunta1
            document.getElementById("rsps1").textContent = respostaC1
            document.getElementById("rsps2").textContent = respostaE1
            document.getElementById("rsps3").textContent = respostaE13
            document.getElementById("rsps4").textContent = respostaE12
        }
        if(window.perg == 2){
            var pergunta2 = "Um engenheiro foi contratado para calcular a altura de um prédio sem subir nele. A uma distância de 40 metros, constatou-se que era possível construir um triângulo retângulo formado por um anugul de 30° em relação ao solo e o topo do prédio:"
            var respostaC2 = "22,7 metros."
            var respostaE2 = "23 mmetros."
            var respostaE22 = "23,8 mmetros."
            var respostaE23 = "21,5 mmetros."
            document.getElementById("exrc").textContent = pergunta2
            document.getElementById("rsps1").textContent = respostaE23
            document.getElementById("rsps2").textContent = respostaE2
            document.getElementById("rsps3").textContent = respostaE22
            document.getElementById("rsps4").textContent = respostaC2
            if(window.perm == 1){
                var btnx = document.getElementById("alt4")
                btnx.style.border = "5px solid rgba(128, 200, 128, 0.8)"
            }
        }
        if(window.perg == 3){
            var pergunta3 = "(Cesgranrio) Uma escada de 2 m de comprimento está apoiada no chão e em uma parede vertical. Se a escada faz 30° com a horizontal, a distância do topo da escada ao chão é de:"
            var respostaC3 = "1m"
            var respostaE3 = "0.5m"
            var respostaE32 = "1.5m"
            var respostaE33 = "2m"
            document.getElementById("exrc").textContent = pergunta3
            document.getElementById("rsps1").textContent = respostaE33
            document.getElementById("rsps2").textContent = respostaC3
            document.getElementById("rsps3").textContent = respostaE32
            document.getElementById("rsps4").textContent = respostaE3
            if(window.perm == 1){
                var btnx = document.getElementById("alt2")
                btnx.style.border = "5px solid rgba(128, 200, 128, 0.8)"
            }
        }
        if(window.perg == 4){
            var pergunta4 = "(Cesgranrio) Uma rampa plana, de 36 m de comprimento, faz ângulo de 30° com o plano horizontal. Uma pessoa que sobe a rampa inteira, eleva-se verticalmente de:"
            var respostaC4 = "18m"
            var respostaE4 = "13,6m"
            var respostaE42 = "9√3m"
            var respostaE43 = "12m"
            document.getElementById("exrc").textContent = pergunta4
            document.getElementById("rsps1").textContent = respostaE4
            document.getElementById("rsps2").textContent = respostaE43
            document.getElementById("rsps3").textContent = respostaE42
            document.getElementById("rsps4").textContent = respostaC4
            if(window.perm == 1){
                var btnx = document.getElementById("balt4")
                btnx.style.border = "5px solid rgba(128, 200, 128, 0.8)"
            }
        }
        if(window.perg == 5){
            var pergunta5 = "Dada a função f(x) = sen x + 3, o valor numérico da função para x = 3π/2 é:"
            var respostaC5 = "2"
            var respostaE5 = "3"
            var respostaE52 = "4"
            var respostaE53 = "1"
            document.getElementById("exrc").textContent = pergunta5
            document.getElementById("rsps1").textContent = respostaE53
            document.getElementById("rsps2").textContent = respostaC5
            document.getElementById("rsps3").textContent = respostaE5
            document.getElementById("rsps4").textContent = respostaE52
            if(window.perm == 1){
                var btnx = document.getElementById("alt2")
                btnx.style.border = "5px solid rgba(128, 200, 128, 0.8)"
            }
        }
        var conteudo = "Seno, Cosseno e Tangente"
        var dific = "Médio"
        document.getElementById("cnct").textContent = `CONTEÚDO ENVOLVIDO: ${conteudo}`
        document.getElementById("nivel").textContent = `NÍVEL: ${dific}`
    }
    else if(Number(fase) === 5){
        if(window.perg == 1){
            var pergunta1 = "Para finalizar a instalação de energia elétrica, Joaquim precisa medir a altura da tesoura do teto da sua área de serviço, representada por uma linha que divide o ângulo de 90° de um triângulo retângulo em dois triângulos, de maneira que um é proporcional ao outro. A fórmula correta que ele deve aplicar é:"
            var respostaC1 = "h² = m.n"
            var respostaE1 = "a² = b² + c²"
            var respostaE12 = "c² = a.m"
            var respostaE13 = "a.h = b.c"
            document.getElementById("exrc").textContent = pergunta1
            document.getElementById("rsps1").textContent = respostaE12
            document.getElementById("rsps2").textContent = respostaE1
            document.getElementById("rsps3").textContent = respostaE13
            document.getElementById("rsps4").textContent = respostaC1
        }
        if(window.perg == 2){
            var pergunta2 = "Aplicando corretamente a relação métrica e efetuando os cálculos na questão anterior, qual o resultado encontrado (lembre-se a hipotenusa do triângulo maior estava dividido em duas partes uma de 9 e outra de 16):"
            var respostaC2 = "12"
            var respostaE2 = "10"
            var respostaE22 = "9"
            var respostaE23 = "16"
            document.getElementById("exrc").textContent = pergunta2
            document.getElementById("rsps1").textContent = respostaE23
            document.getElementById("rsps2").textContent = respostaC2
            document.getElementById("rsps3").textContent = respostaE22
            document.getElementById("rsps4").textContent = respostaE2
            if(window.perm == 1){
                var btnx = document.getElementById("alt2")
                btnx.style.border = "5px solid rgba(128, 200, 128, 0.8)"
            }
        }
        if(window.perg == 3){
            var pergunta3 = "Tiro ao alvo é o nome do jogo inventado por Jobson que consiste em arremessar uma bola a uma distância de 6 metros de uma parede, de modo que, percorrendo a diagonal, a bola atinja o ponto mais alto da parede e retorne ao chão. Considerando que Jobson jogou a bola a 6 metros e que ela ao chegar no ponto máximo foi descendo encostada na parede até retornar ao solo, a distância total percorrida pela bola, nessa jogada, foi de"
            var respostaC3 = "12,8 m aproximadamente."
            var respostaE3 = "7,8 m aproximadamente."
            var respostaE32 = "8 m aproximadamente."
            var respostaE33 = "16 m aproximadamente."
            document.getElementById("exrc").textContent = pergunta3
            document.getElementById("rsps1").textContent = respostaC3
            document.getElementById("rsps2").textContent = respostaE33
            document.getElementById("rsps3").textContent = respostaE32
            document.getElementById("rsps4").textContent = respostaE3
            if(window.perm == 1){
                var btnx = document.getElementById("alt1")
                btnx.style.border = "5px solid rgba(128, 200, 128, 0.8)"
            }
        }
        if(window.perg == 4){
            var pergunta4 = "Em um triângulo retângulo, a hipotenusa e os catetos medem, respectivamente, 15, 12 e 9 cm. Desse modo, a altura relativa à hipotenusa, vale:"
            var respostaC4 = "7,2 cm"
            var respostaE4 = "8 cm"
            var respostaE42 = "8,5 cm"
            var respostaE43 = "12 cm"
            document.getElementById("exrc").textContent = pergunta4
            document.getElementById("rsps1").textContent = respostaE4
            document.getElementById("rsps2").textContent = respostaE43
            document.getElementById("rsps3").textContent = respostaC4
            document.getElementById("rsps4").textContent = respostaE42
            if(window.perm == 1){
                var btnx = document.getElementById("alt3")
                btnx.style.border = "5px solid rgba(128, 200, 128, 0.8)"
            }
        }
        if(window.perg == 5){
            var pergunta5 = "Dado um triângulo retângulo onde as projeções dos catetos sobre a hipotenusa medem 4 e 21 centímetros, a medida dos catetos são iguais a:"
            var respostaC5 = "10 e 5√21"
            var respostaE5 = "21 e 5√21"
            var respostaE52 = "10 e 25"
            var respostaE53 = "21 e 25"
            document.getElementById("exrc").textContent = pergunta5
            document.getElementById("rsps1").textContent = respostaE53
            document.getElementById("rsps2").textContent = respostaC5
            document.getElementById("rsps3").textContent = respostaE5
            document.getElementById("rsps4").textContent = respostaE52
            if(window.perm == 1){
                var btnx = document.getElementById("alt2")
                btnx.style.border = "5px solid rgba(128, 200, 128, 0.8)"
            }
        }
        var conteudo = "Relações métricas"
        var dific = "Médio"
        document.getElementById("cnct").textContent = `CONTEÚDO ENVOLVIDO: ${conteudo}`
        document.getElementById("nivel").textContent = `NÍVEL: ${dific}`
    }
    else if(Number(fase) === 6){
        if(window.perg == 1){
            var pergunta1 = "Um triângulo retângulo possui catetos medindo 6 cm e 8 cm. Um círculo é inscrito nesse triângulo. Qual é o raio da circunferência inscrita:"
            var respostaC1 = "2cm"
            var respostaE1 = "3cm"
            var respostaE12 = "4cm"
            var respostaE13 = "5cm"
            document.getElementById("exrc").textContent = pergunta1
            document.getElementById("rsps1").textContent = respostaE13
            document.getElementById("rsps2").textContent = respostaC1
            document.getElementById("rsps3").textContent = respostaE12
            document.getElementById("rsps4").textContent = respostaE1
        }
        if(window.perg == 2){
            var pergunta2 = "A diagonal de um quadrado mede 10√2cm. Qual é o comprimento do lado do quadrado:"
            var respostaC2 = "10cm"
            var respostaE2 = "10√2cm"
            var respostaE22 = "20cm"
            var respostaE23 = "5cm"
            document.getElementById("exrc").textContent = pergunta2
            document.getElementById("rsps1").textContent = respostaC2
            document.getElementById("rsps2").textContent = respostaE2
            document.getElementById("rsps3").textContent = respostaE22
            document.getElementById("rsps4").textContent = respostaE23
            if(window.perm == 1){
                var btnx = document.getElementById("alt1")
                btnx.style.border = "5px solid rgba(128, 200, 128, 0.8)"
            }
        }
        if(window.perg == 3){
            var pergunta3 = "Um triângulo retângulo tem um dos catetos medindo 9 cm e a hipotenusa medindo 15 cm. Qual é o comprimento do outro cateto:"
            var respostaC3 = "12cm"
            var respostaE3 = "9cm"
            var respostaE32 = "13cm"
            var respostaE33 = "15cm"
            document.getElementById("exrc").textContent = pergunta3
            document.getElementById("rsps1").textContent = respostaE33
            document.getElementById("rsps2").textContent = respostaC3
            document.getElementById("rsps3").textContent = respostaE32
            document.getElementById("rsps4").textContent = respostaE3
            if(window.perm == 1){
                var btnx = document.getElementById("alt2")
                btnx.style.border = "5px solid rgba(128, 200, 128, 0.8)"
            }
        }
        if(window.perg == 4){
            var pergunta4 = "Em um triângulo retângulo, o ângulo agudo 𝜃 tem como cateto oposto 6 cm e como cateto adjacente 8 cm. Qual é o valor da tangente de 𝜃:"
            var respostaC4 = "3/4"
            var respostaE4 = "4/3"
            var respostaE42 = "5/3"
            var respostaE43 = "3/5"
            document.getElementById("exrc").textContent = pergunta4
            document.getElementById("rsps1").textContent = respostaE4
            document.getElementById("rsps2").textContent = respostaE43
            document.getElementById("rsps3").textContent = respostaE42
            document.getElementById("rsps4").textContent = respostaC4
            if(window.perm == 1){
                var btnx = document.getElementById("alt4")
                btnx.style.border = "5px solid rgba(128, 200, 128, 0.8)"
            }
        }
        if(window.perg == 5){
            var pergunta5 = "Em um triângulo retângulo ABC, com ângulo reto em C, a altura relativa à hipotenusa mede 9 cm. Sabendo que os catetos medem 12 cm e 16 cm, determine o comprimento da hipotenusa e verifique se a altura está correta com base nas relações métricas:"
            var respostaC5 = "Hipotenusa = 20 cm; altura incompatível"
            var respostaE5 = "Hipotenusa = 18 cm; altura compatível"
            var respostaE52 = "Hipotenusa = 25 cm; altura compatível"
            var respostaE53 = "Hipotenusa = 20 cm; altura compatível"
            document.getElementById("exrc").textContent = pergunta5
            document.getElementById("rsps1").textContent = respostaE5
            document.getElementById("rsps2").textContent = respostaE52
            document.getElementById("rsps3").textContent = respostaC5
            document.getElementById("rsps4").textContent = respostaE53
            if(window.perm == 1){
                var btnx = document.getElementById("alt3")
                btnx.style.border = "5px solid (128, 200, 128, 0.8)"
            }
        }
        var conteudo = "Todos anteriores"
        var dific = "Difícil"
        document.getElementById("cnct").textContent = `CONTEÚDO ENVOLVIDO: ${conteudo}`
        document.getElementById("nivel").textContent = `NÍVEL: ${dific}`
    }
}
function verresp(v){
    if(v == 1 && window.fn == 0){
        var btn1 = document.getElementById("alt1")
        var btn2 = document.getElementById("alt2")
        var btn3 = document.getElementById("alt3")
        var btn4 = document.getElementById("alt4")
        btn1.style.border = "5px solid rgba(255, 166, 0, 0.8)"
        btn2.style.border = "5px solid rgba(128, 128, 128, 0.8)"
        btn3.style.border = "5px solid rgba(128, 128, 128, 0.8)"
        btn4.style.border = "5px solid rgba(128, 128, 128, 0.8)"
        window.resp = 1
    }
    else if(v == 2 && window.fn == 0){
        var btn1 = document.getElementById("alt1")
        var btn2 = document.getElementById("alt2")
        var btn3 = document.getElementById("alt3")
        var btn4 = document.getElementById("alt4")
        btn1.style.border = "5px solid rgba(128, 128, 128, 0.8)"
        btn2.style.border = "5px solid rgba(255, 166, 0, 0.8)"
        btn3.style.border = "5px solid rgba(128, 128, 128, 0.8)"
        btn4.style.border = "5px solid rgba(128, 128, 128, 0.8)"
        window.resp = 2
    }
    else if(v == 3 && window.fn == 0){
        var btn1 = document.getElementById("alt1")
        var btn2 = document.getElementById("alt2")
        var btn3 = document.getElementById("alt3")
        var btn4 = document.getElementById("alt4")
        btn1.style.border = "5px solid rgba(128, 128, 128, 0.8)"
        btn2.style.border = "5px solid rgba(128, 128, 128, 0.8)"
        btn3.style.border = "5px solid rgba(255, 166, 0, 0.8)"
        btn4.style.border = "5px solid rgba(128, 128, 128, 0.8)"
        window.resp = 3
    }
    else if(v == 4 && window.fn == 0){
        var btn1 = document.getElementById("alt1")
        var btn2 = document.getElementById("alt2")
        var btn3 = document.getElementById("alt3")
        var btn4 = document.getElementById("alt4")
        btn1.style.border = "5px solid rgba(128, 128, 128, 0.8)"
        btn2.style.border = "5px solid rgba(128, 128, 128, 0.8)"
        btn3.style.border = "5px solid rgba(128, 128, 128, 0.8)"
        btn4.style.border = "5px solid rgba(255, 166, 0, 0.8)"
        window.resp = 4
    }
}
function verco(){
    if(window.resp !== 0){
        window.fn = 1
        document.getElementById("btnpx").style.backgroundColor = "rgba(255, 166, 0, 1)"
        if(window.fn == 1){
            if(window.fase == 1 && window.perg == 1){
                var btn1 = document.getElementById("alt1")
                var btn2 = document.getElementById("alt2")
                var btn3 = document.getElementById("alt3")
                var btn4 = document.getElementById("alt4")
                btn1.style.border = "5px solid rgba(128, 200, 128, 0.8)"
                btn2.style.border = "5px solid rgba(200, 128, 128, 0.8)"
                btn3.style.border = "5px solid rgba(200, 128, 128, 0.8)"
                btn4.style.border = "5px solid rgba(200, 128, 128, 0.8)"
            }
            if(window.fase == 1 && window.perg == 2){
                var btn1 = document.getElementById("alt1")
                var btn2 = document.getElementById("alt2")
                var btn3 = document.getElementById("alt3")
                var btn4 = document.getElementById("alt4")
                btn1.style.border = "5px solid rgba(200, 128, 128, 0.8)"
                btn2.style.border = "5px solid rgba(200, 128, 128, 0.8)"
                btn3.style.border = "5px solid rgba(128, 200, 128, 0.8)"
                btn4.style.border = "5px solid rgba(200, 128, 128, 0.8)"
            }
            if(window.fase == 1 && window.perg == 3){
                var btn1 = document.getElementById("alt1")
                var btn2 = document.getElementById("alt2")
                var btn3 = document.getElementById("alt3")
                var btn4 = document.getElementById("alt4")
                btn1.style.border = "5px solid rgba(200, 128, 128, 0.8)"
                btn2.style.border = "5px solid rgba(200, 128, 128, 0.8)"
                btn3.style.border = "5px solid rgba(200, 128, 128, 0.8)"
                btn4.style.border = "5px solid rgba(128, 200, 128, 0.8)"
            }
            if(window.fase == 1 && window.perg == 4){
                var btn1 = document.getElementById("alt1")
                var btn2 = document.getElementById("alt2")
                var btn3 = document.getElementById("alt3")
                var btn4 = document.getElementById("alt4")
                btn1.style.border = "5px solid rgba(200, 128, 128, 0.8)"
                btn2.style.border = "5px solid rgba(128, 200, 128, 0.8)"
                btn3.style.border = "5px solid rgba(200, 128, 128, 0.8)"
                btn4.style.border = "5px solid rgba(200, 128, 128, 0.8)"
            }
            if(window.fase == 1 && window.perg == 5){
                var btn1 = document.getElementById("alt1")
                var btn2 = document.getElementById("alt2")
                var btn3 = document.getElementById("alt3")
                var btn4 = document.getElementById("alt4")
                btn1.style.border = "5px solid rgba(200, 128, 128, 0.8)"
                btn2.style.border = "5px solid rgba(200, 128, 128, 0.8)"
                btn3.style.border = "5px solid rgba(128, 200, 128, 0.8)"
                btn4.style.border = "5px solid rgba(200, 128, 128, 0.8)"
                window.fn = 1
                window.nvlfn = 16
            }
            if(window.fase == 2 && window.perg == 1){
                var btn1 = document.getElementById("alt1")
                var btn2 = document.getElementById("alt2")
                var btn3 = document.getElementById("alt3")
                var btn4 = document.getElementById("alt4")
                btn1.style.border = "5px solid rgba(200, 128, 128, 0.8)"
                btn2.style.border = "5px solid rgba(200, 128, 128, 0.8)"
                btn3.style.border = "5px solid rgba(200, 128, 128, 0.8)"
                btn4.style.border = "5px solid rgba(128, 200, 128, 0.8)"
            }
            if(window.fase == 2 && window.perg == 2){
                var btn1 = document.getElementById("alt1")
                var btn2 = document.getElementById("alt2")
                var btn3 = document.getElementById("alt3")
                var btn4 = document.getElementById("alt4")
                btn1.style.border = "5px solid rgba(200, 128, 128, 0.8)"
                btn2.style.border = "5px solid rgba(200, 128, 128, 0.8)"
                btn3.style.border = "5px solid rgba(128, 200, 128, 0.8)"
                btn4.style.border = "5px solid rgba(200, 128, 128, 0.8)"
            }
            if(window.fase == 2 && window.perg == 3){
                var btn1 = document.getElementById("alt1")
                var btn2 = document.getElementById("alt2")
                var btn3 = document.getElementById("alt3")
                var btn4 = document.getElementById("alt4")
                btn1.style.border = "5px solid rgba(200, 128, 128, 0.8)"
                btn2.style.border = "5px solid rgba(128, 200, 128, 0.8)"
                btn3.style.border = "5px solid rgba(200, 128, 128, 0.8)"
                btn4.style.border = "5px solid rgba(200, 128, 128, 0.8)"
            }
            if(window.fase == 2 && window.perg == 4){
                var btn1 = document.getElementById("alt1")
                var btn2 = document.getElementById("alt2")
                var btn3 = document.getElementById("alt3")
                var btn4 = document.getElementById("alt4")
                btn1.style.border = "5px solid rgba(200, 128, 128, 0.8)"
                btn2.style.border = "5px solid rgba(128, 200, 128, 0.8)"
                btn3.style.border = "5px solid rgba(200, 128, 128, 0.8)"
                btn4.style.border = "5px solid rgba(200, 128, 128, 0.8)"
            }
            if(window.fase == 2 && window.perg == 5){
                var btn1 = document.getElementById("alt1")
                var btn2 = document.getElementById("alt2")
                var btn3 = document.getElementById("alt3")
                var btn4 = document.getElementById("alt4")
                btn1.style.border = "5px solid rgba(128, 200, 128, 0.8)"
                btn2.style.border = "5px solid rgba(200, 128, 128, 0.8)"
                btn3.style.border = "5px solid rgba(200, 128, 128, 0.8)"
                btn4.style.border = "5px solid rgba(200, 128, 128, 0.8)"
                window.fn = 1
                window.nvlfn = 33
            }
            if(window.fase == 3 && window.perg == 1){
                var btn1 = document.getElementById("alt1")
                var btn2 = document.getElementById("alt2")
                var btn3 = document.getElementById("alt3")
                var btn4 = document.getElementById("alt4")
                btn1.style.border = "5px solid rgba(200, 128, 128, 0.8)"
                btn2.style.border = "5px solid rgba(200, 128, 128, 0.8)"
                btn3.style.border = "5px solid rgba(128, 200, 128, 0.8)"
                btn4.style.border = "5px solid rgba(200, 128, 128, 0.8)"
            }
            if(window.fase == 3 && window.perg == 2){
                var btn1 = document.getElementById("alt1")
                var btn2 = document.getElementById("alt2")
                var btn3 = document.getElementById("alt3")
                var btn4 = document.getElementById("alt4")
                btn1.style.border = "5px solid rgba(128, 200, 128, 0.8)"
                btn2.style.border = "5px solid rgba(200, 128, 128, 0.8)"
                btn3.style.border = "5px solid rgba(200, 128, 128, 0.8)"
                btn4.style.border = "5px solid rgba(200, 128, 128, 0.8)"
            }
            if(window.fase == 3 && window.perg == 3){
                var btn1 = document.getElementById("alt1")
                var btn2 = document.getElementById("alt2")
                var btn3 = document.getElementById("alt3")
                var btn4 = document.getElementById("alt4")
                btn1.style.border = "5px solid rgba(200, 128, 128, 0.8)"
                btn2.style.border = "5px solid rgba(128, 200, 128, 0.8)"
                btn3.style.border = "5px solid rgba(200, 128, 128, 0.8)"
                btn4.style.border = "5px solid rgba(200, 128, 128, 0.8)"
            }
            if(window.fase == 3 && window.perg == 4){
                var btn1 = document.getElementById("alt1")
                var btn2 = document.getElementById("alt2")
                var btn3 = document.getElementById("alt3")
                var btn4 = document.getElementById("alt4")
                btn1.style.border = "5px solid rgba(200, 128, 128, 0.8)"
                btn2.style.border = "5px solid rgba(200, 128, 128, 0.8)"
                btn3.style.border = "5px solid rgba(200, 128, 128, 0.8)"
                btn4.style.border = "5px solid rgba(128, 200, 128, 0.8)"
            }
            if(window.fase == 3 && window.perg == 5){
                var btn1 = document.getElementById("alt1")
                var btn2 = document.getElementById("alt2")
                var btn3 = document.getElementById("alt3")
                var btn4 = document.getElementById("alt4")
                btn1.style.border = "5px solid rgba(200, 128, 128, 0.8)"
                btn2.style.border = "5px solid rgba(128, 200, 128, 0.8)"
                btn3.style.border = "5px solid rgba(200, 128, 128, 0.8)"
                btn4.style.border = "5px solid rgba(200, 128, 128, 0.8)"
                window.fn = 1
                window.nvlfn = 49
            }
            if(window.fase == 4 && window.perg == 1){
                var btn1 = document.getElementById("alt1")
                var btn2 = document.getElementById("alt2")
                var btn3 = document.getElementById("alt3")
                var btn4 = document.getElementById("alt4")
                btn1.style.border = "5px solid rgba(128, 200, 128, 0.8)"
                btn2.style.border = "5px solid rgba(200, 128, 128, 0.8)"
                btn3.style.border = "5px solid rgba(200, 128, 128, 0.8)"
                btn4.style.border = "5px solid rgba(200, 128, 128, 0.8)"
            }
            if(window.fase == 4 && window.perg == 2){
                var btn1 = document.getElementById("alt1")
                var btn2 = document.getElementById("alt2")
                var btn3 = document.getElementById("alt3")
                var btn4 = document.getElementById("alt4")
                btn1.style.border = "5px solid rgba(200, 128, 128, 0.8)"
                btn2.style.border = "5px solid rgba(200, 128, 128, 0.8)"
                btn3.style.border = "5px solid rgba(200, 128, 128, 0.8)"
                btn4.style.border = "5px solid rgba(128, 200, 128, 0.8)"
            }
            if(window.fase == 4 && window.perg == 3){
                var btn1 = document.getElementById("alt1")
                var btn2 = document.getElementById("alt2")
                var btn3 = document.getElementById("alt3")
                var btn4 = document.getElementById("alt4")
                btn1.style.border = "5px solid rgba(200, 128, 128, 0.8)"
                btn2.style.border = "5px solid rgba(128, 200, 128, 0.8)"
                btn3.style.border = "5px solid rgba(200, 128, 128, 0.8)"
                btn4.style.border = "5px solid rgba(200, 128, 128, 0.8)"
            }
            if(window.fase == 4 && window.perg == 4){
                var btn1 = document.getElementById("alt1")
                var btn2 = document.getElementById("alt2")
                var btn3 = document.getElementById("alt3")
                var btn4 = document.getElementById("alt4")
                btn1.style.border = "5px solid rgba(200, 128, 128, 0.8)"
                btn2.style.border = "5px solid rgba(200, 128, 128, 0.8)"
                btn3.style.border = "5px solid rgba(200, 128, 128, 0.8)"
                btn4.style.border = "5px solid rgba(128, 200, 128, 0.8)"
            }
            if(window.fase == 4 && window.perg == 5){
                var btn1 = document.getElementById("alt1")
                var btn2 = document.getElementById("alt2")
                var btn3 = document.getElementById("alt3")
                var btn4 = document.getElementById("alt4")
                btn1.style.border = "5px solid rgba(200, 128, 128, 0.8)"
                btn2.style.border = "5px solid rgba(128, 200, 128, 0.8)"
                btn3.style.border = "5px solid rgba(200, 128, 128, 0.8)"
                btn4.style.border = "5px solid rgba(200, 128, 128, 0.8)"
                window.fn = 1
                window.nvlfn = 65
            }
            if(window.fase == 5 && window.perg == 1){
                var btn1 = document.getElementById("alt1")
                var btn2 = document.getElementById("alt2")
                var btn3 = document.getElementById("alt3")
                var btn4 = document.getElementById("alt4")
                btn1.style.border = "5px solid rgba(200, 128, 128, 0.8)"
                btn2.style.border = "5px solid rgba(200, 128, 128, 0.8)"
                btn3.style.border = "5px solid rgba(200, 128, 128, 0.8)"
                btn4.style.border = "5px solid rgba(128, 200, 128, 0.8)"
            }
            if(window.fase == 5 && window.perg == 2){
                var btn1 = document.getElementById("alt1")
                var btn2 = document.getElementById("alt2")
                var btn3 = document.getElementById("alt3")
                var btn4 = document.getElementById("alt4")
                btn1.style.border = "5px solid rgba(200, 128, 128, 0.8)"
                btn2.style.border = "5px solid rgba(128, 200, 128, 0.8)"
                btn3.style.border = "5px solid rgba(200, 128, 128, 0.8)"
                btn4.style.border = "5px solid rgba(200, 128, 128, 0.8)"
            }
            if(window.fase == 5 && window.perg == 3){
                var btn1 = document.getElementById("alt1")
                var btn2 = document.getElementById("alt2")
                var btn3 = document.getElementById("alt3")
                var btn4 = document.getElementById("alt4")
                btn1.style.border = "5px solid rgba(128, 200, 128, 0.8)"
                btn2.style.border = "5px solid rgba(200, 128, 128, 0.8)"
                btn3.style.border = "5px solid rgba(200, 128, 128, 0.8)"
                btn4.style.border = "5px solid rgba(200, 128, 128, 0.8)"
            }
            if(window.fase == 5 && window.perg == 4){
                var btn1 = document.getElementById("alt1")
                var btn2 = document.getElementById("alt2")
                var btn3 = document.getElementById("alt3")
                var btn4 = document.getElementById("alt4")
                btn1.style.border = "5px solid rgba(200, 128, 128, 0.8)"
                btn2.style.border = "5px solid rgba(200, 128, 128, 0.8)"
                btn3.style.border = "5px solid rgba(128, 200, 128, 0.8)"
                btn4.style.border = "5px solid rgba(200, 128, 128, 0.8)"
            }
            if(window.fase == 5 && window.perg == 5){
                var btn1 = document.getElementById("alt1")
                var btn2 = document.getElementById("alt2")
                var btn3 = document.getElementById("alt3")
                var btn4 = document.getElementById("alt4")
                btn1.style.border = "5px solid rgba(200, 128, 128, 0.8)"
                btn2.style.border = "5px solid rgba(128, 200, 128, 0.8)"
                btn3.style.border = "5px solid rgba(200, 128, 128, 0.8)"
                btn4.style.border = "5px solid rgba(200, 128, 128, 0.8)"
                window.fn = 1
                window.nvlfn = 84
            }
            if(window.fase == 6 && window.perg == 1){
                var btn1 = document.getElementById("alt1")
                var btn2 = document.getElementById("alt2")
                var btn3 = document.getElementById("alt3")
                var btn4 = document.getElementById("alt4")
                btn1.style.border = "5px solid rgba(200, 128, 128, 0.8)"
                btn2.style.border = "5px solid rgba(128, 200, 128, 0.8)"
                btn3.style.border = "5px solid rgba(200, 128, 128, 0.8)"
                btn4.style.border = "5px solid rgba(200, 128, 128, 0.8)"
            }
            if(window.fase == 6 && window.perg == 2){
                var btn1 = document.getElementById("alt1")
                var btn2 = document.getElementById("alt2")
                var btn3 = document.getElementById("alt3")
                var btn4 = document.getElementById("alt4")
                btn1.style.border = "5px solid rgba(128, 200, 128, 0.8)"
                btn2.style.border = "5px solid rgba(200, 128, 128, 0.8)"
                btn3.style.border = "5px solid rgba(200, 128, 128, 0.8)"
                btn4.style.border = "5px solid rgba(200, 128, 128, 0.8)"
            }
            if(window.fase == 6 && window.perg == 3){
                var btn1 = document.getElementById("alt1")
                var btn2 = document.getElementById("alt2")
                var btn3 = document.getElementById("alt3")
                var btn4 = document.getElementById("alt4")
                btn1.style.border = "5px solid rgba(200, 128, 128, 0.8)"
                btn2.style.border = "5px solid rgba(128, 200, 128, 0.8)"
                btn3.style.border = "5px solid rgba(200, 128, 128, 0.8)"
                btn4.style.border = "5px solid rgba(200, 128, 128, 0.8)"
            }
            if(window.fase == 6 && window.perg == 4){
                var btn1 = document.getElementById("alt1")
                var btn2 = document.getElementById("alt2")
                var btn3 = document.getElementById("alt3")
                var btn4 = document.getElementById("alt4")
                btn1.style.border = "5px solid rgba(200, 128, 128, 0.8)"
                btn2.style.border = "5px solid rgba(200, 128, 128, 0.8)"
                btn3.style.border = "5px solid rgba(200, 128, 128, 0.8)"
                btn4.style.border = "5px solid rgba(128, 200, 128, 0.8)"
            }
            if(window.fase == 6 && window.perg == 5){
                var btn1 = document.getElementById("alt1")
                var btn2 = document.getElementById("alt2")
                var btn3 = document.getElementById("alt3")
                var btn4 = document.getElementById("alt4")
                btn1.style.border = "5px solid rgba(200, 128, 128, 0.8)"
                btn2.style.border = "5px solid rgba(200, 128, 128, 0.8)"
                btn3.style.border = "5px solid rgba(128, 200, 128, 0.8)"
                btn4.style.border = "5px solid rgba(200, 128, 128, 0.8)"
                window.fn = 1
                window.nvlfn = 100
            }
        }
    }
}
function verfm(){
    if(window.fn == 1){
        if(window.fase == 1){
            if(window.perg == 1 && window.resp == 1){
                window.acertos1 += 1
            }
            if(window.perg == 2 && window.resp == 3){
                window.acertos1 += 1
            }
            if(window.perg == 3 && window.resp == 4){
                window.acertos1 += 1
            }
            if(window.perg == 4 && window.resp == 2){
                window.acertos1 += 1
            }
            if(window.perg == 5){
                if(window.resp == 3){
                    window.acertos1 += 1
                }
                window.fn = 2
                verfm()
            }
        }
        if(window.fase == 2){
            if(window.perg == 1 && window.resp == 4){
                window.acertos2 += 1
            }
            if(window.perg == 2 && window.resp == 3){
                window.acertos2 += 1
            }
            if(window.perg == 3 && window.resp == 2){
                window.acertos2 += 1
            }
            if(window.perg == 4 && window.resp == 2){
                window.acertos2 += 1
            }
            if(window.perg == 5){
                if(window.resp == 1){
                    window.acertos2 += 1
                }
                window.fn = 2
                verfm()
            }
        }
        if(window.fase == 3){
            if(window.perg == 1 && window.resp == 3){
                window.acertos3 += 1
            }
            if(window.perg == 2 && window.resp == 1){
                window.acertos3 += 1
            }
            if(window.perg == 3 && window.resp == 2){
                window.acertos3 += 1
            }
            if(window.perg == 4 && window.resp == 4){
                window.acertos3 += 1
            }
            if(window.perg == 5){
                if(window.resp == 2){
                    window.acertos3 += 1
                }
                window.fn = 2
                verfm()
            }
        }
        if(window.fase == 4){
            if(window.perg == 1 && window.resp == 1){
                window.acertos4 += 1
            }
            if(window.perg == 2 && window.resp == 4){
                window.acertos4 += 1
            }
            if(window.perg == 3 && window.resp == 2){
                window.acertos4 += 1
            }
            if(window.perg == 4 && window.resp == 4){
                window.acertos4 += 1
            }
            if(window.perg == 5){
                if(window.resp == 2){
                    window.acertos4 += 1
                }
                window.fn = 2
                verfm()
            }
        }
        if(window.fase == 5){
            if(window.perg == 1 && window.resp == 4){
                window.acertos5 += 1
            }
            if(window.perg == 2 && window.resp == 2){
                window.acertos5 += 1
            }
            if(window.perg == 3 && window.resp == 1){
                window.acertos5 += 1
            }
            if(window.perg == 4 && window.resp == 3){
                window.acertos5 += 1
            }
            if(window.perg == 5){
                if(window.resp == 2){
                    window.acertos5 += 1
                }
                window.fn = 2
                verfm()
            }
        }
        if(window.fase == 6){
            if(window.perg == 1 && window.resp == 2){
                window.acertos6 += 1
            }
            if(window.perg == 2 && window.resp == 1){
                window.acertos6 += 1
            }
            if(window.perg == 3 && window.resp == 2){
                window.acertos6 += 1
            }
            if(window.perg == 4 && window.resp == 4){
                window.acertos6 += 1
            }
            if(window.perg == 5){
                if(window.resp == 3){
                    window.acertos6 += 1
                }
                window.fn = 2
                verfm()
            }
        }
        window.perg += 1
        window.resp = 0
        window.fn = 0
        var btn1 = document.getElementById("alt1")
        var btn2 = document.getElementById("alt2")
        var btn3 = document.getElementById("alt3")
        var btn4 = document.getElementById("alt4")
        btn1.style.border = "5px solid rgba(128, 128, 128, 0.8)"
        btn2.style.border = "5px solid rgba(128, 128, 128, 0.8)"
        btn3.style.border = "5px solid rgba(128, 128, 128, 0.8)"
        btn4.style.border = "5px solid rgba(128, 128, 128, 0.8)"
        document.getElementById("btnpx").style.backgroundColor = "rgba(128, 128, 128, 1)"
        quiz()
    }
        if(window.fn == 2){
            window.dicas += 1
            localStorage.setItem("fnlz", window.nvlfn)
            localStorage.setItem("dica", window.dicas)
            if(window.fase == 1){
                localStorage.setItem("acertos1", window.acertos1)
            }
            if(window.fase == 2){
                localStorage.setItem("acertos2", window.acertos2)
            }
            if(window.fase == 3){
                localStorage.setItem("acertos3", window.acertos3)
            }
            if(window.fase == 4){
                localStorage.setItem("acertos4", window.acertos4)
            }
            if(window.fase == 5){
                localStorage.setItem("acertos5", window.acertos5)
            }
            if(window.fase == 6){
                localStorage.setItem("acertos6", window.acertos6)
            }
            window.location.href = "nv game exercicios site.html"
    }
}
function verdc(){
    if(Number(window.dicas) >= 1){
        window.dicas -= 1
        localStorage.setItem("dica", window.dicas)
        document.getElementById("dicas").textContent = `DICAS:${window.dicas}`
        if(window.fase == 1){
            if(window.perg == 1){
                var btn4 = document.getElementById("alt4")
                btn4.style.border = "5px solid rgba(200, 128, 128, 0.8)"
            }
            if(window.perg == 2){
                var btn1 = document.getElementById("alt1")
                btn1.style.border = "5px solid rgba(200, 128, 128, 0.8)"
            }
            if(window.perg == 3){
                var btn1 = document.getElementById("alt1")
                btn1.style.border = "5px solid rgba(200, 128, 128, 0.8)"
            }
            if(window.perg == 4){
                var btn4 = document.getElementById("alt4")
                btn4.style.border = "5px solid rgba(200, 128, 128, 0.8)"
            }
            if(window.perg == 5){
                var btn1 = document.getElementById("alt1")
                btn1.style.border = "5px solid rgba(200, 128, 128, 0.8)"
            }
        }
        if(window.fase == 2){
            if(window.perg == 1){
                var btn1 = document.getElementById("alt1")
                btn1.style.border = "5px solid rgba(200, 128, 128, 0.8)"
            }
            if(window.perg == 2){
                var btn4 = document.getElementById("alt4")
                btn4.style.border = "5px solid rgba(200, 128, 128, 0.8)"
            }
            if(window.perg == 3){
                var btn1 = document.getElementById("alt1")
                btn1.style.border = "5px solid rgba(200, 128, 128, 0.8)"
            }
            if(window.perg == 4){
                var btn4 = document.getElementById("alt4")
                btn4.style.border = "5px solid rgba(200, 128, 128, 0.8)"
            }
            if(window.perg == 5){
                var btn4 = document.getElementById("alt4")
                btn4.style.border = "5px solid rgba(200, 128, 128, 0.8)"
            }
        }
        if(window.fase == 3){
            if(window.perg == 1){
                var btn1 = document.getElementById("alt1")
                btn1.style.border = "5px solid rgba(200, 128, 128, 0.8)"
            }
            if(window.perg == 2){
                var btn4 = document.getElementById("alt4")
                btn4.style.border = "5px solid rgba(200, 128, 128, 0.8)"
            }
            if(window.perg == 3){
                var btn4 = document.getElementById("alt4")
                btn4.style.border = "5px solid rgba(200, 128, 128, 0.8)"
            }
            if(window.perg == 4){
                var btn1 = document.getElementById("alt1")
                btn1.style.border = "5px solid rgba(200, 128, 128, 0.8)"
            }
            if(window.perg == 5){
                var btn4 = document.getElementById("alt4")
                btn4.style.border = "5px solid rgba(200, 128, 128, 0.8)"
            }
        }
        if(window.fase == 4){
            if(window.perg == 1){
                var btn4 = document.getElementById("alt4")
                btn4.style.border = "5px solid rgba(200, 128, 128, 0.8)"
            }
            if(window.perg == 2){
                var btn1 = document.getElementById("alt1")
                btn1.style.border = "5px solid rgba(200, 128, 128, 0.8)"
            }
            if(window.perg == 3){
                var btn4 = document.getElementById("alt4")
                btn4.style.border = "5px solid rgba(200, 128, 128, 0.8)"
            }
            if(window.perg == 4){
                var btn1 = document.getElementById("alt1")
                btn1.style.border = "5px solid rgba(200, 128, 128, 0.8)"
            }
            if(window.perg == 5){
                var btn4 = document.getElementById("alt4")
                btn4.style.border = "5px solid rgba(200, 128, 128, 0.8)"
            }
        }
        if(window.fase == 5){
            if(window.perg == 1){
                var btn1 = document.getElementById("alt1")
                btn1.style.border = "5px solid rgba(200, 128, 128, 0.8)"
            }
            if(window.perg == 2){
                var btn4 = document.getElementById("alt4")
                btn4.style.border = "5px solid rgba(200, 128, 128, 0.8)"
            }
            if(window.perg == 3){
                var btn4 = document.getElementById("alt4")
                btn4.style.border = "5px solid rgba(200, 128, 128, 0.8)"
            }
            if(window.perg == 4){
                var btn1 = document.getElementById("alt1")
                btn1.style.border = "5px solid rgba(200, 128, 128, 0.8)"
            }
            if(window.perg == 5){
                var btn4 = document.getElementById("alt4")
                btn4.style.border = "5px solid rgba(200, 128, 128, 0.8)"
            }
        }
        if(window.fase == 6){
            if(window.perg == 1){
                var btn4 = document.getElementById("alt4")
                btn4.style.border = "5px solid rgba(200, 128, 128, 0.8)"
            }
            if(window.perg == 2){
                var btn4 = document.getElementById("alt4")
                btn4.style.border = "5px solid rgba(200, 128, 128, 0.8)"
            }
            if(window.perg == 3){
                var btn4 = document.getElementById("alt4")
                btn4.style.border = "5px solid rgba(200, 128, 128, 0.8)"
            }
            if(window.perg == 4){
                var btn1 = document.getElementById("balt")
                btn1.style.border = "5px solid rgba(200, 128, 128, 0.8)"
            }
            if(window.perg == 5){
                var btn1 = document.getElementById("alt1")
                btn1.style.border = "5px solid rgba(200, 128, 128, 0.8)"
            }
        }
    }
}
quiz()
