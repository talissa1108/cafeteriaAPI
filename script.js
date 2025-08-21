fetch('dados.json')
  .then(resposta => resposta.json())
  .then(corpo => {
    // Produto 1
    document.getElementById('imagem').innerHTML = `<img src="img/cafe-expresso.jpg" width="200">`;
    document.getElementById('nome').innerHTML = corpo.produto1.nome;
    document.getElementById('descricao').innerHTML = corpo.produto1.descricao;
    document.getElementById('preco').innerHTML = "R$ " + corpo.produto1.preco.toFixed(2);

    // Produto 2
    document.getElementById('imagem2').innerHTML = `<img src="img/cafe.jpg" width="200">`;
    document.getElementById('nome2').innerHTML = corpo.produto2.nome;
    document.getElementById('descricao2').innerHTML = corpo.produto2.descricao;
    document.getElementById('preco2').innerHTML = "R$ " + corpo.produto2.preco.toFixed(2);

    // Produto 3
    document.getElementById('imagem3').innerHTML = `<img src="img/late.jpg" width="200">`;
    document.getElementById('nome3').innerHTML = corpo.produto3.nome;
    document.getElementById('descricao3').innerHTML = corpo.produto3.descricao;
    document.getElementById('preco3').innerHTML = "R$ " + corpo.produto3.preco.toFixed(2);

    console.log(corpo)
  })
  .catch(erro => console.error("Erro ao carregar os produtos:", erro));

 
