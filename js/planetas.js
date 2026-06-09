const planetas = {

    mercurio:{
        nome:"Mercúrio",
        imagem:"imagens/mercurio.jpg",
        tipo:"Tipo: Planeta Rochoso",
        temperatura:"Temperatura média: 167°C",
        distancia:"Distância do Sol: 57,9 milhões km",
        diametro:"Diâmetro: 4.879 km",
        luas:"Quantidade de luas: 0",
        gravidade:"Gravidade: 3,7 m/s²",
        ano:"Duração do ano: 88 dias terrestres",
        exploracao:"Explorado pelas missões Mariner 10 e MESSENGER",
        curiosidade:"É o menor planeta do Sistema Solar.",
        peso:"Uma pessoa de 70kg pesaria aproximadamente 26kg aqui."
    },

    venus:{
        nome:"Vênus",
        imagem:"imagens/venus.jpg",
        tipo:"Tipo: Planeta Rochoso",
        temperatura:"Temperatura média: 464°C",
        distancia:"Distância do Sol: 108,2 milhões km",
        diametro:"Diâmetro: 12.104 km",
        luas:"Quantidade de luas: 0",
        gravidade:"Gravidade: 8,87 m/s²",
        ano:"Duração do ano: 225 dias terrestres",
        exploracao:"Explorado pelas missões Venera e Magellan",
        curiosidade:"É o planeta mais quente do Sistema Solar.",
        peso:"Uma pessoa de 70kg pesaria aproximadamente 63kg aqui."
    },

    terra:{
        nome:"Terra",
        imagem:"imagens/terra.jpg",
        tipo:"Tipo: Planeta Rochoso",
        temperatura:"Temperatura média: 15°C",
        distancia:"Distância do Sol: 149,6 milhões km",
        diametro:"Diâmetro: 12.742 km",
        luas:"Quantidade de luas: 1",
        gravidade:"Gravidade: 9,8 m/s²",
        ano:"Duração do ano: 365 dias",
        exploracao:"Único planeta habitado conhecido",
        curiosidade:"Único planeta conhecido com vida.",
        peso:"Uma pessoa de 70kg pesaria 70kg aqui."
    },

    marte:{
        nome:"Marte",
        imagem:"imagens/marte.jpg",
        tipo:"Tipo: Planeta Rochoso",
        temperatura:"Temperatura média: -63°C",
        distancia:"Distância do Sol: 227,9 milhões km",
        diametro:"Diâmetro: 6.779 km",
        luas:"Quantidade de luas: 2",
        gravidade:"Gravidade: 3,7 m/s²",
        ano:"Duração do ano: 687 dias terrestres",
        exploracao:"Explorado pelos robôs Curiosity e Perseverance",
        curiosidade:"Possui o maior vulcão do Sistema Solar.",
        peso:"Uma pessoa de 70kg pesaria aproximadamente 26kg aqui."
    },

     jupiter:{
        nome:"Júpiter",
        imagem:"imagens/jupiter.jpg",
        tipo:"Tipo: Gigante Gasoso",
        temperatura:"Temperatura média: -110°C",
        distancia:"Distância do Sol: 778 milhões km",
        diametro:"Diâmetro: 139.820 km",
        luas:"Quantidade de luas: 95 conhecidas",
        gravidade:"Gravidade: 24,8 m/s²",
        ano:"Duração do ano: 11,86 anos terrestres",
        exploracao:"Explorado pelas missões Juno, Galileo e Pioneer",
        curiosidade:"É o maior planeta do Sistema Solar.",
        peso:"Uma pessoa de 70kg pesaria aproximadamente 177kg aqui."
    },

    saturno:{
        nome:"Saturno",
        imagem:"imagens/saturno.jpg",
        tipo:"Tipo: Gigante Gasoso",
        temperatura:"Temperatura média: -140°C",
        distancia:"Distância do Sol: 1,4 bilhões km",
        diametro:"Diâmetro: 116.460 km",
        luas:"Quantidade de luas: 146 conhecidas",
        gravidade:"Gravidade: 10,4 m/s²",
        ano:"Duração do ano: 29,5 anos terrestres",
        exploracao:"Explorado principalmente pela missão Cassini",
        curiosidade:"Famoso por seus impressionantes anéis.",
        peso:"Uma pessoa de 70kg pesaria aproximadamente 74kg aqui."
    },

    urano:{
        nome:"Urano",
        imagem:"imagens/urano.jpg",
        tipo:"Tipo: Gigante de Gelo",
        temperatura:"Temperatura média: -195°C",
        distancia:"Distância do Sol: 2,9 bilhões km",
        diametro:"Diâmetro: 50.724 km",
        luas:"Quantidade de luas: 28 conhecidas",
        gravidade:"Gravidade: 8,9 m/s²",
        ano:"Duração do ano: 84 anos terrestres",
        exploracao:"Visitado pela sonda Voyager 2",
        curiosidade:"Gira praticamente de lado em relação aos outros planetas.",
        peso:"Uma pessoa de 70kg pesaria aproximadamente 64kg aqui."
    },

    netuno:{
        nome:"Netuno",
        imagem:"imagens/netuno.jpg",
        tipo:"Tipo: Gigante de Gelo",
        temperatura:"Temperatura média: -200°C",
        distancia:"Distância do Sol: 4,5 bilhões km",
        diametro:"Diâmetro: 49.244 km",
        luas:"Quantidade de luas: 16 conhecidas",
        gravidade:"Gravidade: 11,15 m/s²",
        ano:"Duração do ano: 165 anos terrestres",
        exploracao:"Visitado pela sonda Voyager 2",
        curiosidade:"Possui os ventos mais rápidos do Sistema Solar.",
        peso:"Uma pessoa de 70kg pesaria aproximadamente 80kg aqui."
    }

};

function abrirPlaneta(planeta){

    document.getElementById("modal").style.display = "block";

    document.getElementById("nome").innerText =
        planetas[planeta].nome;

    document.getElementById("imagem").src =
        planetas[planeta].imagem;

    document.getElementById("tipo").innerText =
        planetas[planeta].tipo;

    document.getElementById("temperatura").innerText =
        planetas[planeta].temperatura;

    document.getElementById("distancia").innerText =
        planetas[planeta].distancia;

    document.getElementById("diametro").innerText =
        planetas[planeta].diametro;

    document.getElementById("luas").innerText =
        planetas[planeta].luas;

    document.getElementById("gravidade").innerText =
        planetas[planeta].gravidade;

    document.getElementById("ano").innerText =
        planetas[planeta].ano;

    document.getElementById("exploracao").innerText =
        planetas[planeta].exploracao;

    document.getElementById("curiosidade").innerText =
        planetas[planeta].curiosidade;
}

function fecharModal(){
    document.getElementById("modal").style.display="none";
}

window.onclick = function(event){

    const modal = document.getElementById("modal");

    if(event.target === modal){
        fecharModal();
    }

}