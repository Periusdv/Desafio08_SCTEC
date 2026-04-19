function clientePedido(numeroPedido) {
    switch (Number(numeroPedido)) {
        case 1:
            return "Pizza de Calabresa";
        case 2:
            return "Pizza de Quatro Queijos";
        case 3:
            return "Pizza de Peperoni";
        case 4:
            return "Pizza de Brigadeiro";
        default:
            return "Número de pedido inválido!";
    }
}

function fazerPedido() {
    const input = document.getElementById("inputBox").value;
    const resutado = clientePedido(input);

    document.getElementById("resultado").innerText = resutado;
}