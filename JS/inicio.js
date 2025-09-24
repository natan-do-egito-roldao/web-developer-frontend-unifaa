function  mostrarTabContent(id) {
    document.querySelectorAll('.tabcontent').forEach(el => el.classList.remove('active'));
    document.getElementById(id).classList.add('active');
}

function carregarPagina(pagina) {
  fetch(pagina)
    .then(response => response.text())
    .then(data => {
      document.getElementById("conteudo").innerHTML = data;

      // Aqui você inicializa scripts que dependem do conteúdo da página
      if (pagina === "cadastrar.html") {
        initCadastro();
      }
      if (pagina === "alterDelete.html") {
        buscarProdutos();
      }
    })
    .catch(error => console.error(error));
}




// Carregar "home.html" ao iniciar
window.onload = () => carregarPagina("dashboard.html");
