function initCadastro() {
  const form = document.getElementById("formCadastro");
  if (!form) return;

  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    await novoProduto();
  });
}


async function novoProduto() {
    const nome = document.getElementById("nomeProduto").value.trim();
    const estoque = document.getElementById("estoque").value.trim();
    const valor = document.getElementById("valor").value.trim();
    const msg = document.getElementById("msg");

    if (!nome) {
        msg.textContent = "Digite o nome do produto!";
        msg.style.color = "red";
        return;
    }

    if (!estoque) {
        msg.textContent = "Digite a quantidade em estoque do produto!";
        msg.style.color = "red";
        return;
    }

    if (!valor) {
        msg.textContent = "Digite o valor do produto!";
        msg.style.color = "red";
        return;
    }

    try {
        const response = await fetch("http://localhost:3400/produtos", {
            method: "GET",
            headers: {
                "Content-Type": "application/json",
                "Authorization": "8f8c5397ab71941d3c657247f3ea684f"
            }
        });

        const dados = await response.json();
        const jaExiste = dados.some(prod => prod.nome.trim().toLowerCase() === nome.toLowerCase());

        if (jaExiste) {
            msg.textContent = "Produto já cadastrado!";
            msg.style.color = "red";
            return;
        }

        const res = await fetch("http://localhost:3400/produtos", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                "Authorization": "8846b88fa80d2e6f03637d20c01fc33a"
            },
            body: JSON.stringify({ nome: nome, quantidadeEstoque: estoque, valor: valor })
        });

        if (res.ok) {
            msg.textContent = "Produto cadastrado com sucesso!";
            msg.style.color = "green";
            document.getElementById("nomeProduto").value = "";
            document.getElementById("estoque").value = "";
            document.getElementById("valor").value = "";
        } else {
            msg.textContent = "Erro ao cadastrar!";
            msg.style.color = "red";
        }
    } catch (err) {
        msg.textContent = "Erro de conexão!";
        msg.style.color = "red";
    }
}
