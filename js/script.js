var produtos = [
    { nome: "Notebook Acer Nitro 5", preco: 4500, img: "https://s2-techtudo.glbimg.com/cJsGX_Iwp8T1ozKHPMDWNSXXOzc=/0x0:2560x1080/888x0/smart/filters:strip_icc()/i.s3.glbimg.com/v1/AUTH_08fbf48bc0524877943fe86e43087e7a/internal_photos/bs/2021/T/7/Adz9faTQGPnY1nvt4pBA/acer-nitro5-ksp1-2560.jpeg" },
    { nome: "Anbernic RG35XX H", preco: 312.99, img: "https://br.anbernic.com/cdn/shop/files/14_c2ec95e4-4aee-490b-b978-ea4c624ec0f9.jpg?v=1759197482&width=713" },
    { nome: "PlayStation 5", preco: 3899.00, img: "https://api.store.vivo.com.br/medias/515Wx515H-22024426-Console-PS5-Slim-Digital-3-.jpg?context=bWFzdGVyfHByb2R1Y3RpbWFnZXN8MjQ1MTV8aW1hZ2UvanBlZ3xhRGhqTDJnellpODVOak0xTXpNNE1qZzVNVGd5THpVeE5WZDROVEUxU0Y4eU1qQXlORFF5Tmw5RGIyNXpiMnhsTFZCVE5TMVRiR2x0TFVScFoybDBZV3hmSUNnektTNXFjR2N8MjgzNmI0NTFhNWE1NTdmZjkwNDExYmExNzc1ZTNhMDhiOTRiN2MwZDI3Y2MyMzI3NmZkOWFkZmQxNWI2ZjNkMQ" },
    { nome: "Xbox Series X", preco: 3699.00, img: "https://m.media-amazon.com/images/I/61JGKhqxHxL._AC_SL1500_.jpg" },
    { nome: "Nintendo Switch OLED", preco: 2499.00, img: "https://m.media-amazon.com/images/I/61-PblYntsL._AC_SL1500_.jpg" },
    { nome: "Mouse Logitech G Pro", preco: 499.90, img: "https://m.media-amazon.com/images/I/61mpMH5TzkL._AC_SL1500_.jpg" },
    { nome: "Monitor Gamer AOC 24G2", preco: 999.00, img: "https://m.media-amazon.com/images/G/32/apparel/rcxgs/tile._CB483369971_.gif" },
    { nome: "Headset HyperX Cloud II", preco: 799.00, img: "https://m.media-amazon.com/images/I/61qF4nq+2mL._AC_SL1500_.jpg" },
    { nome: "Cadeira Gamer ThunderX3", preco: 1299.00, img: "https://m.media-amazon.com/images/I/71MdXxv3vwL._AC_SL1500_.jpg" }
];

function onLoad() {
    
    atualizarCatalogo(produtos);
}

function ordenarPorPreco() {
    
    produtos.sort((a, b) => a.preco - b.preco);
    atualizarCatalogo(produtos);
}

function ordenarPorNome() {

    produtos.sort((a, b) => a.nome.localeCompare(b.nome));
    atualizarCatalogo(produtos);
}

function pesquii() {
    const pesquisa = document.getElementById("pesquisa").value.toLowerCase();
    const filtrado = produtos.filter(p =>
        p.nome.toLowerCase().includes(pesquisa)
    );
    
    atualizarCatalogo(filtrado);
}

function atualizarCatalogo(listaDeProdutos) { 
    const catalogo = document.getElementById("catalogo");
    catalogo.innerHTML = "";

    listaDeProdutos.forEach(produto => {
        const item = document.createElement("div");
        item.classList.add("item");
        item.innerHTML = `
            <img src="${produto.img}" alt="${produto.nome}">
            <p class="nome">${produto.nome}</p>
            <p class="preco">R$ ${produto.preco.toFixed(2)}</p>
        `;
        catalogo.appendChild(item);
    });
}