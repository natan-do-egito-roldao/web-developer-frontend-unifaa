let modalEditar;

document.addEventListener("DOMContentLoaded", () => {
  modalEditar = $('#modalEditar'); // jQuery do Bootstrap 4
  buscarProdutos();

  $("#formEditar").on("submit", async function(e) {
    e.preventDefault();
    await salvarProduto();
  });
});

function editarProduto(id) {
  fetch(`http://localhost:3400/produtos/${id}`, {
    method: "GET",
    headers: {
      "Content-Type": "application/json",
      "Authorization": "8f8c5397ab71941d3c657247f3ea684f"
    }
  })
    .then(res => res.json())
    .then(produto => {
      $("#editId").val(produto.id);
      $("#editNome").val(produto.nome);
      $("#editEstoque").val(produto.quantidadeEstoque);
      $("#editValor").val(produto.valor);
      $("#editObservacao").val(produto.observacao || "");
      modalEditar.modal('show');
    })
    .catch(err => console.error("Erro ao carregar produto:", err));
}

async function salvarProduto() {
  const id = $("#editId").val();
  const nome = $("#editNome").val();
  const quantidadeEstoque = $("#editEstoque").val();
  const valor = $("#editValor").val();
  const observacao = $("#editObservacao").val();
  const dataCadastro = new Date().toISOString();

  try {
    const res = await fetch(`http://localhost:3400/produtos/${id}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        "Authorization": "8f8c5397ab71941d3c657247f3ea684f"
      },
      body: JSON.stringify({ nome, quantidadeEstoque, valor, observacao, dataCadastro })
    });
    if (res.ok) {
      alert("Produto atualizado com sucesso!");
      modalEditar.modal('hide');
      buscarProdutos();
    } else {
      alert("Erro ao atualizar produto.");
    }
  } catch (err) {
    console.error(err);
    alert("Erro de conexão.");
  }
}

async function deletarProduto(id) {
  if (!confirm("Tem certeza que deseja excluir este produto?")) return;

  try {
    const res = await fetch(`http://localhost:3400/produtos/${id}`, {
      method: "DELETE",
      headers: {
        "Content-Type": "application/json",
        "Authorization": "8846b88fa80d2e6f03637d20c01fc33a"
      }
    });
    if (res.ok) {
      alert("Produto excluído com sucesso!");
      buscarProdutos();
    } else {
      alert("Erro ao excluir produto.");
    }
  } catch (err) {
    console.error(err);
    alert("Erro de conexão.");
  }
}
