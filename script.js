const produtos = [
  {
    id: 1,
    nome: "GranPlus Choice Frango para Cães Adultos",
    preco: 119.99,
    categoria: "Ração",
    animal: "Cachorro",
    porte: "Médio",
    idade: "Adulto",
    imagem: "https://images.unsplash.com/photo-1589924691995-400dc9ecc119?auto=format&fit=crop&w=900&q=80",
    descricao: "Nutrição completa e sabor irresistível para cães adultos."
  },
  {
    id: 2,
    nome: "Bolinhas Lilás Interativas",
    preco: 34.90,
    categoria: "Brinquedos",
    animal: "Cachorro",
    porte: "Pequeno",
    idade: "Filhote",
    imagem: "https://images.unsplash.com/photo-1601758174114-e711c0cbaa69?auto=format&fit=crop&w=900&q=80",
    descricao: "Diversão e estímulo para seu pet gastar energia."
  },
  {
    id: 3,
    nome: "Arranhador Casa Gato",
    preco: 89.90,
    categoria: "Acessórios",
    animal: "Gato",
    porte: "Médio",
    idade: "Adulto",
    imagem: "https://images.unsplash.com/photo-1545249390-6bdfa286032f?auto=format&fit=crop&w=900&q=80",
    descricao: "Conforto e enriquecimento para momentos de descanso."
  },
  {
    id: 4,
    nome: "Kit Higiene Patinhas",
    preco: 42.50,
    categoria: "Higiene",
    animal: "Cachorro",
    porte: "Grande",
    idade: "Idoso",
    imagem: "https://images.unsplash.com/photo-1583337130417-3346a1be7dee?auto=format&fit=crop&w=900&q=80",
    descricao: "Cuidados delicados para manter seu pet sempre bem."
  }
];

let carrinho = JSON.parse(localStorage.getItem("petGardenCarrinho")) || [];
let pets = JSON.parse(localStorage.getItem("petGardenPets")) || [];
let modoCadastro = false;

function dinheiro(valor) {
  return valor.toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL"
  });
}

function salvarCarrinho() {
  localStorage.setItem(
    "petGardenCarrinho",
    JSON.stringify(carrinho)
  );
}

function atualizarContador() {
  const contador = document.getElementById("cartCount");

  if (contador) {
    contador.textContent = carrinho.reduce(
      (total, item) => total + item.quantidade,
      0
    );
  }
}

function buscarProdutos(event) {
  event.preventDefault();

  const campo = document.getElementById("headerSearch");
  const texto = campo.value.trim();

  window.location.href =
    "produtos.html?busca=" + encodeURIComponent(texto);
}

function renderizarProdutos(lista = produtos) {
  const grid = document.getElementById("productsGrid");

  if (!grid) return;

  const contador = document.getElementById("resultCount");

  if (contador) {
    contador.textContent = `${lista.length} produtos encontrados`;
  }

  if (!lista.length) {
    grid.innerHTML = `
      <div class="empty-message">
        Nenhum produto encontrado.
      </div>
    `;
    return;
  }

  grid.innerHTML = lista.map(produto => `
    <article class="product-card">
      <a href="produto.html?id=${produto.id}">
        <img src="${produto.imagem}" alt="${produto.nome}">
        <div class="product-card-content">
          <small>${produto.categoria}</small>
          <h3>${produto.nome}</h3>
          <strong>${dinheiro(produto.preco)}</strong>
        </div>
      </a>

      <button onclick="adicionarCarrinho(${produto.id})">
        + Adicionar ao carrinho
      </button>
    </article>
  `).join("");
}

function filtrarProdutos() {
  const busca =
    document.getElementById("productSearch")?.value.toLowerCase() || "";

  const selecionados = [...document.querySelectorAll(
    ".filters input:checked"
  )].map(input => input.value);

  let lista = produtos.filter(produto => {
    const correspondeBusca =
      produto.nome.toLowerCase().includes(busca);

    const correspondeFiltro =
      selecionados.length === 0 ||
      selecionados.includes(produto.animal) ||
      selecionados.includes(produto.porte) ||
      selecionados.includes(produto.idade) ||
      selecionados.includes(produto.categoria);

    return correspondeBusca && correspondeFiltro;
  });

  renderizarProdutos(lista);
}

function limparFiltros() {
  document.querySelectorAll(
    ".filters input"
  ).forEach(input => input.checked = false);

  const busca = document.getElementById("productSearch");

  if (busca) {
    busca.value = "";
  }

  renderizarProdutos(produtos);
}

function adicionarCarrinho(id, quantidade = 1) {
  const produto = produtos.find(item => item.id === id);

  if (!produto) return;

  const existente = carrinho.find(item => item.id === id);

  if (existente) {
    existente.quantidade += quantidade;
  } else {
    carrinho.push({
      ...produto,
      quantidade
    });
  }

  salvarCarrinho();
  atualizarContador();

  alert("Produto adicionado ao carrinho!");
}

function carregarProdutoDetalhe() {
  const area = document.getElementById("productDetail");

  if (!area) return;

  const parametros = new URLSearchParams(window.location.search);
  const id = Number(parametros.get("id"));

  const produto =
    produtos.find(item => item.id === id) || produtos[0];

  area.innerHTML = `
    <div class="product-detail">
      <img src="${produto.imagem}" alt="${produto.nome}">

      <div>
        <small>${produto.categoria} · ${produto.animal}</small>
        <h1>${produto.nome}</h1>
        <p>${produto.descricao}</p>

        <div class="product-price">
          ${dinheiro(produto.preco)}
        </div>

        <p>● Em estoque · envio em até 2 dias úteis</p>

        <div class="quantity">
          <button onclick="alterarQuantidadeDetalhe(-1)">−</button>
          <strong id="detailQuantity">1</strong>
          <button onclick="alterarQuantidadeDetalhe(1)">+</button>
        </div>

        <button
          class="button"
          onclick="adicionarProdutoDetalhe(${produto.id})"
        >
          Adicionar ao carrinho
        </button>
      </div>
    </div>
  `;
}

let quantidadeDetalhe = 1;

function alterarQuantidadeDetalhe(valor) {
  quantidadeDetalhe = Math.max(
    1,
    quantidadeDetalhe + valor
  );

  const campo = document.getElementById("detailQuantity");

  if (campo) {
    campo.textContent = quantidadeDetalhe;
  }
}

function adicionarProdutoDetalhe(id) {
  adicionarCarrinho(id, quantidadeDetalhe);
}

function renderizarCarrinho() {
  const area = document.getElementById("cartItems");

  if (!area) return;

  if (!carrinho.length) {
    area.innerHTML = `
      <div class="empty-message">
        <h2>Seu carrinho está vazio</h2>
        <p>Encontre algo especial para o seu pet.</p>
        <a href="produtos.html" class="button">
          Explorar produtos
        </a>
      </div>
    `;

    atualizarResumo();
    return;
  }

  area.innerHTML = carrinho.map(item => `
    <article class="cart-item">
      <img src="${item.imagem}" alt="${item.nome}">

      <div class="cart-item-info">
        <h3>${item.nome}</h3>
        <p>${dinheiro(item.preco)}</p>

        <div class="quantity">
          <button onclick="alterarCarrinho(${item.id}, -1)">−</button>
          <strong>${item.quantidade}</strong>
          <button onclick="alterarCarrinho(${item.id}, 1)">+</button>
        </div>
      </div>

      <button
        class="remove-button"
        onclick="removerCarrinho(${item.id})"
      >
        🗑
      </button>
    </article>
  `).join("");

  atualizarResumo();
}

function alterarCarrinho(id, valor) {
  const item = carrinho.find(produto => produto.id === id);

  if (!item) return;

  item.quantidade = Math.max(
    1,
    item.quantidade + valor
  );

  salvarCarrinho();
  renderizarCarrinho();
  atualizarContador();
}

function removerCarrinho(id) {
  carrinho = carrinho.filter(item => item.id !== id);

  salvarCarrinho();
  renderizarCarrinho();
  atualizarContador();
}

function calcularFrete() {
  const campo = document.getElementById("zipCode");
  const frete = document.getElementById("shipping");

  if (!campo || !frete) return;

  frete.textContent = campo.value
    ? dinheiro(12)
    : "A calcular";

  atualizarResumo();
}

function atualizarResumo() {
  const subtotal = carrinho.reduce(
    (total, item) =>
      total + item.preco * item.quantidade,
    0
  );

  const campoCep = document.getElementById("zipCode");
  const frete = campoCep?.value ? 12 : 0;

  const subtotalCampo = document.getElementById("subtotal");
  const freteCampo = document.getElementById("shipping");
  const totalCampo = document.getElementById("total");

  if (subtotalCampo) {
    subtotalCampo.textContent = dinheiro(subtotal);
  }

  if (freteCampo) {
    freteCampo.textContent = frete
      ? dinheiro(frete)
      : "A calcular";
  }

  if (totalCampo) {
    totalCampo.textContent = dinheiro(subtotal + frete);
  }
}

function finalizarPedido() {
  if (!carrinho.length) {
    alert("Seu carrinho está vazio.");
    return;
  }

  localStorage.setItem(
    "petGardenUltimoPedido",
    JSON.stringify({
      itens: carrinho,
      data: new Date().toISOString()
    })
  );

  carrinho = [];
  salvarCarrinho();

  alert("Pedido registrado com sucesso!");

  window.location.href = "index.html";
}

function abrirFormularioPet() {
  const formulario = document.getElementById("petForm");

  if (formulario) {
    formulario.classList.toggle("hidden");
  }
}

function salvarPet(event) {
  event.preventDefault();

  const pet = {
    id: Date.now(),
    nome: document.getElementById("petName").value,
    especie: document.getElementById("petSpecies").value,
    raca: document.getElementById("petBreed").value,
    idade: document.getElementById("petAge").value,
    porte: document.getElementById("petSize").value
  };

  pets.push(pet);

  localStorage.setItem(
    "petGardenPets",
    JSON.stringify(pets)
  );

  event.target.reset();

  renderizarPets();

  alert("Pet cadastrado com sucesso!");
}

function renderizarPets() {
  const lista = document.getElementById("petList");

  if (!lista) return;

  if (!pets.length) {
    lista.innerHTML = `
      <div class="empty-message">
        Você ainda não cadastrou nenhum pet.
      </div>
    `;
    carregarPetsAgendamento();
    return;
  }

  lista.innerHTML = pets.map(pet => `
    <article class="pet-item">
      <div class="pet-avatar">🐾</div>

      <div>
        <strong>${pet.nome}</strong>
        <span>${pet.especie} · ${pet.raca}</span>
        <small>${pet.idade} · Porte ${pet.porte}</small>
      </div>
    </article>
  `).join("");

  carregarPetsAgendamento();
}

function carregarPetsAgendamento() {
  const select = document.getElementById("bookingPet");

  if (!select) return;

  select.innerHTML = `
    <option value="">Selecione seu pet</option>
    ${pets.map(pet => `
      <option value="${pet.id}">
        ${pet.nome} · ${pet.especie}
      </option>
    `).join("")}
  `;
}

function confirmarAgendamento(event) {
  event.preventDefault();

  const agendamento = {
    servico: document.getElementById("bookingService").value,
    pet: document.getElementById("bookingPet").value,
    data: document.getElementById("bookingDate").value,
    horario: document.getElementById("bookingTime").value,
    observacoes: document.getElementById("bookingNotes").value
  };

  localStorage.setItem(
    "petGardenAgendamento",
    JSON.stringify(agendamento)
  );

  alert("Agendamento confirmado com sucesso!");

  window.location.href = "servicos.html";
}

function alternarAuth() {
  modoCadastro = !modoCadastro;

  const nome = document.getElementById("authName");
  const titulo = document.getElementById("authTitle");
  const descricao = document.getElementById("authDescription");
  const botao = document.getElementById("authButton");
  const alternar = document.querySelector(".switch-button");

  nome.classList.toggle("hidden", !modoCadastro);

  if (modoCadastro) {
    titulo.textContent = "Crie seu cantinho.";
    descricao.textContent =
      "Cadastre-se para guardar tudo que importa.";
    botao.textContent = "Criar minha conta →";
    alternar.textContent = "Já tenho uma conta";
  } else {
    titulo.textContent = "Que bom ter você aqui.";
    descricao.textContent =
      "Entre para acessar seus pets, agendamentos e pedidos.";
    botao.textContent = "Entrar →";
    alternar.textContent = "Ainda não tenho uma conta";
  }
}

function autenticar(event) {
  event.preventDefault();

  const nome = document.getElementById("authName").value;
  const email = document.getElementById("authEmail").value;
  const senha = document.getElementById("authPassword").value;
  const mensagem = document.getElementById("authMessage");

  localStorage.setItem(
    "petGardenUsuario",
    JSON.stringify({
      nome,
      email,
      senha
    })
  );

  mensagem.textContent = modoCadastro
    ? "Cadastro realizado com sucesso!"
    : "Login realizado com sucesso!";

  setTimeout(() => {
    window.location.href = "index.html";
  }, 1000);
}

document.addEventListener("DOMContentLoaded", () => {
  atualizarContador();
  renderizarProdutos();
  carregarProdutoDetalhe();
  renderizarCarrinho();
  renderizarPets();
  carregarPetsAgendamento();

  const params = new URLSearchParams(window.location.search);
  const busca = params.get("busca");

  if (busca) {
    const campo = document.getElementById("productSearch");

    if (campo) {
      campo.value = busca;
      filtrarProdutos();
    }
  }
});

function finalizarPedido() {
  if (!carrinho.length) {
    alert("Seu carrinho está vazio.");
    return;
  }
  window.location.href = "pagamento.html";
}

function carregarPagamento() {
  const resumo = document.getElementById("paymentSummary");
  const formulario = document.getElementById("paymentForm");
  if (!resumo || !formulario) return;
  if (!carrinho.length) {
    resumo.innerHTML = "<p>Seu carrinho está vazio.</p><a href='produtos.html'>Voltar aos produtos</a>";
    formulario.querySelector("button").disabled = true;
    return;
  }
  const subtotal = carrinho.reduce((total, item) => total + item.preco * item.quantidade, 0);
  const frete = 12;
  resumo.innerHTML = carrinho.map(item => `<div class="payment-item"><span>${item.quantidade}x ${item.nome}</span><strong>${dinheiro(item.preco * item.quantidade)}</strong></div>`).join("") + `<div class="payment-total"><span>Total</span><strong>${dinheiro(subtotal + frete)}</strong></div>`;
  formulario.addEventListener("submit", event => {
    event.preventDefault();
    const message = document.getElementById("paymentMessage");
    if (!formulario.checkValidity()) { formulario.reportValidity(); return; }
    localStorage.setItem("petGardenUltimoPedido", JSON.stringify({ itens: carrinho, total: subtotal + frete, data: new Date().toISOString() }));
    carrinho = [];
    salvarCarrinho();
    message.innerHTML = "Pedido confirmado com sucesso! <a href='index.html'>Voltar para o início</a>";
    formulario.reset();
    atualizarContador();
  });
}
  carregarPetsAgendamento();
  carregarPagamento();