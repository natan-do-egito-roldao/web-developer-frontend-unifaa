async function buscarProdutos() {
  try {
    const response = await fetch("http://localhost:3400/produtos", {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
        "Authorization": "8f8c5397ab71941d3c657247f3ea684f"
      }
    });
    if (!response.ok) throw new Error("Erro na requisição: " + response.status);

    const dados = await response.json();

    let html = "<table class='table table-bordered mt-3'>";
    html += "<thead><tr><th>ID</th><th>Produto</th><th>Estoque</th><th>Valor</th><th>Ações</th></tr></thead><tbody>";

    dados.forEach(p => {
      html += `<tr>
                <td>${p.id}</td>
                <td>${p.nome}</td>
                <td>${p.quantidadeEstoque}</td>
                <td>R$ ${p.valor}</td>
                <td>
                  <button class="btn btn-sm btn-warning" onclick="editarProduto(${p.id})">Editar</button>
                  <button class="btn btn-sm btn-danger" onclick="deletarProduto(${p.id})">Excluir</button>
                </td>
              </tr>`;
    });

    html += "</tbody></table>";
    document.getElementById("tabela-produtos").innerHTML = html;
  } catch (erro) {
    console.error(erro);
    document.getElementById("tabela-produtos").innerHTML = "<p>Erro ao carregar produtos.</p>";
  }
}

// Chama automaticamente quando a aba carregar
document.addEventListener("DOMContentLoaded", () => {
  buscarProdutos();
});
