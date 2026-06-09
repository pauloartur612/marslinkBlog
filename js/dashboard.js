function atualizarRelogio(){

    const agora = new Date();

    document.getElementById("relogio").innerText =
        agora.toLocaleString("pt-BR");
}

setInterval(atualizarRelogio,1000);

atualizarRelogio();

function atualizarDados(){

    let oxigenio =
        Math.floor(Math.random()*10)+90;

    let energia =
        Math.floor(Math.random()*20)+80;

    let combustivel =
        Math.floor(Math.random()*30)+60;

    let radiacao =
        Math.floor(Math.random()*25);

    let temperatura =
        Math.floor(Math.random()*10)+18;

    let meteoros =
        Math.floor(Math.random()*15);

    document.getElementById("oxigenio").innerText =
        oxigenio + "%";

    document.getElementById("energia").innerText =
        energia + "%";

    document.getElementById("combustivel").innerText =
        combustivel + "%";

    document.getElementById("radiacao").innerText =
        radiacao + "%";

    document.getElementById("temperatura").innerText =
        temperatura + "°C";

    document.getElementById("meteoros").innerText =
        meteoros;

    document.getElementById("oxigenioBar").value =
        oxigenio;

    document.getElementById("energiaBar").value =
        energia;

    document.getElementById("combustivelBar").value =
        combustivel;

    document.getElementById("radiacaoBar").value =
        radiacao;
}

setInterval(atualizarDados,5000);

atualizarDados();