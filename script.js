const api = "http://localhost:3000/usuarios";
const apiCEP = "http://localhost:3000/cep";

async function buscarCEP() {
    const cep = document.getElementById("cep").value.replace(/\D/g, "");

    if (cep.length !== 8) {
        alert("CEP inválido!");
        return;
    }

    try {
        const resposta = await fetch(`${apiCEP}/${cep}`);
        const dados = await resposta.json();

        if (dados.error) {
            alert(dados.error);
            return;
        }

        document.getElementById("rua").value = dados.logradouro || "";
        document.getElementById("bairro").value = dados.bairro || "";
        document.getElementById("cidade").value = dados.localidade || "";
        document.getElementById("estado").value = dados.uf || "";

    } catch (erro) {
        console.error("Erro ao buscar CEP:", erro);
    }
}

async function GetUsers() {
    try {
        const res = await fetch(api);
        const usuarios = await res.json();

        const tabela = document.getElementById("tabela");
        tabela.innerHTML = "";

        usuarios.forEach(u => {
            tabela.innerHTML += `
                <tr>
                    <td>${u.id}</td>
                    <td>${u.login}</td>
                    <td>${u.senha}</td>
                </tr>
            `;
        });

    } catch (erro) {
        console.error("Erro ao carregar usuários:", erro);
    }
}

async function buscar() {
    const login = document.getElementById("buscarInput").value.trim();

    if (login === "") {
        GetUsers();
        return;
    }

    try {
        const res = await fetch(`${api}?login=${login}`);
        const usuarios = await res.json();

        const tabela = document.getElementById("tabela");
        tabela.innerHTML = "";

        usuarios.forEach(u => {
            tabela.innerHTML += `
                <tr>
                    <td>${u.id}</td>
                    <td>${u.login}</td>
                    <td>${u.senha}</td>
                </tr>
            `;
        });

    } catch (erro) {
        console.error("Erro ao buscar:", erro);
    }
}


async function cadastrar() {
    const login = document.getElementById("login").value;
    const senha = document.getElementById("senha").value;
    const cep = document.getElementById("cep").value;
    const rua = document.getElementById("rua").value;
    const bairro = document.getElementById("bairro").value;
    const cidade = document.getElementById("cidade").value;
    const estado = document.getElementById("estado").value;

    const usuario = { login, senha, cep, rua, bairro, cidade, estado };

    try {
        await fetch(api, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(usuario)
        });

        alert("Usuário cadastrado!");
        limparCampos();
        GetUsers();

    } catch (erro) {
        console.error("Erro ao cadastrar:", erro);
    }
}


async function atualizar() {
    const id = document.getElementById("id").value;

    if (!id) {
        alert("Informe o ID para atualizar");
        return;
    }

    const login = document.getElementById("login").value;
    const senha = document.getElementById("senha").value;

    const usuario = { login, senha };

    try {
        await fetch(`${api}/${id}`, {
            method: "PUT",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(usuario)
        });

        alert("Usuário atualizado!");
        limparCampos();
        GetUsers();

    } catch (erro) {
        console.error("Erro ao atualizar:", erro);
    }
}

async function apagar() {
    const id = document.getElementById("id").value;

    if (!id) {
        alert("Informe o ID para apagar");
        return;
    }

    try {
        await fetch(`${api}/${id}`, { method: "DELETE" });

        alert("Usuário apagado!");
        limparCampos();
        GetUsers();

    } catch (erro) {
        console.error("Erro ao apagar:", erro);
    }
}

function limparCampos() {
    document.getElementById("id").value = "";
    document.getElementById("login").value = "";
    document.getElementById("senha").value = "";
    document.getElementById("cep").value = "";
    document.getElementById("rua").value = "";
    document.getElementById("bairro").value = "";
    document.getElementById("cidade").value = "";
    document.getElementById("estado").value = "";
}
