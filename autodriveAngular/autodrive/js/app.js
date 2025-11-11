// Dados dos carros com imagens reais e informações detalhadas
const CARROS_DATA = [
    {
        id: 1,
        nome: "Chevrolet Onix Plus 1.0 Turbo",
        marca: "Chevrolet",
        tipo: "Sedan",
        preco: 75990,
        potencia: 116,
        consumo_cidade: 13.5,
        consumo_estrada: 16.8,
        combustivel: "Flex",
        cambio: "Automático",
        ano: 2023,
        portas: 4,
        imagem: "https://images.unsplash.com/photo-1621007947382-bb3c3994e3fb?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1470&q=80",
        descricao: "O Chevrolet Onix Plus é um sedan compacto que combina design moderno, tecnologia avançada e excelente economia de combustível. Com interior espaçoso e conectividade, é ideal para o dia a dia e viagens.",
        em_destaque: true
    },
    {
        id: 2,
        nome: "Fiat Strada Endurance 1.3",
        marca: "Fiat",
        tipo: "Picape",
        preco: 99990,
        potencia: 109,
        consumo_cidade: 11.8,
        consumo_estrada: 13.5,
        combustivel: "Flex",
        cambio: "Manual",
        ano: 2023,
        portas: 2,
        imagem: "https://images.unsplash.com/photo-1603584173870-7f23fdae1b7a?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1469&q=80",
        descricao: "A Fiat Strada é a picape mais vendida do Brasil, conhecida por sua versatilidade e robustez. A versão Endurance traz itens de série que a tornam ainda mais atrativa para trabalho e lazer.",
        em_destaque: true
    },
    {
        id: 3,
        nome: "Jeep Renegade Limited 1.8",
        marca: "Jeep",
        tipo: "SUV",
        preco: 149990,
        potencia: 139,
        consumo_cidade: 9.2,
        consumo_estrada: 11.5,
        combustivel: "Flex",
        cambio: "Automático",
        ano: 2023,
        portas: 4,
        imagem: "https://images.unsplash.com/photo-1563720223480-8bfd4cf0dada?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1470&q=80",
        descricao: "O Jeep Renegade combina o DNA off-road da marca com conforto e tecnologia. Com tração 4x4 e design marcante, é perfeito para quem busca aventura sem abrir mão do conforto urbano.",
        em_destaque: true
    },
    {
        id: 4,
        nome: "Volkswagen T-Cross Comfortline 1.0",
        marca: "Volkswagen",
        tipo: "SUV",
        preco: 135000,
        potencia: 128,
        consumo_cidade: 11.0,
        consumo_estrada: 14.5,
        combustivel: "Flex",
        cambio: "Automático",
        ano: 2023,
        portas: 4,
        imagem: "https://images.unsplash.com/photo-1605559424843-9e4c228bf1c2?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1528&q=80",
        descricao: "O Volkswagen T-Cross é um SUV compacto que oferece espaço interno surpreendente, tecnologia e segurança. Com design moderno e motor turbo, é ideal para a cidade e estrada.",
        em_destaque: false
    },
    {
        id: 5,
        nome: "Hyundai HB20S Vision 1.0",
        marca: "Hyundai",
        tipo: "Sedan",
        preco: 79990,
        potencia: 80,
        consumo_cidade: 12.8,
        consumo_estrada: 15.6,
        combustivel: "Flex",
        cambio: "Manual",
        ano: 2023,
        portas: 4,
        imagem: "https://images.unsplash.com/photo-1621135802920-133df287f89c?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1470&q=80",
        descricao: "O Hyundai HB20S é um sedan compacto com design arrojado e 5 anos de garantia. Oferece conforto, tecnologia e baixo consumo, sendo uma excelente opção no segmento.",
        em_destaque: false
    },
    {
        id: 6,
        nome: "Toyota Corolla Altis Hybrid",
        marca: "Toyota",
        tipo: "Sedan",
        preco: 189990,
        potencia: 98,
        consumo_cidade: 22.4,
        consumo_estrada: 26.8,
        combustivel: "Híbrido",
        cambio: "CVT",
        ano: 2023,
        portas: 4,
        imagem: "https://images.unsplash.com/photo-1621007947382-bb3c3994e3fb?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1470&q=80",
        descricao: "O Toyota Corolla Hybrid combina o tradicional conforto e confiabilidade da marca com a eficiência da tecnologia híbrida. Consumo excepcional e baixas emissões de poluentes.",
        em_destaque: true
    }
];

// --- Utilitários ---
const formatarPreco = (preco) => preco.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });

// --- Lógica de Seleção e Navegação (Central) ---

/**
 * Salva o ID do carro no localStorage e navega para a página de detalhes.
 * @param {number} carroId O ID do carro selecionado.
 */
window.selecionarCarro = (carroId) => {
    localStorage.setItem('carroSelecionadoId', carroId);
    window.location.href = 'detalhes.html';
};

/**
 * Adiciona um carro ao array de comparação no localStorage e navega, se necessário.
 * @param {number} carroId O ID do carro a ser adicionado.
 */
window.adicionarParaComparacao = (carroId) => {
    let carrosParaComparar = JSON.parse(localStorage.getItem('carrosParaComparar')) || [];
    
    // Converte para Number, caso tenha vindo como String
    carroId = Number(carroId);

    if (!carrosParaComparar.includes(carroId) && carrosParaComparar.length < 2) {
        carrosParaComparar.push(carroId);
        localStorage.setItem('carrosParaComparar', JSON.stringify(carrosParaComparar));
        
        if (carrosParaComparar.length === 2) {
            alert('Dois carros selecionados. Redirecionando para comparação...');
            window.location.href = 'comparar.html';
        } else {
            alert('Carro adicionado para comparação! Selecione mais um.');
        }
    } else if (carrosParaComparar.includes(carroId)) {
        alert('Este carro já está na lista de comparação.');
    } else {
        alert('Máximo de 2 carros para comparação atingido. Limpe a lista para continuar.');
    }
};

window.limparComparacao = () => {
    localStorage.removeItem('carrosParaComparar');
    alert('Lista de comparação limpa.');
    // Se estiver na página de comparação, recarrega para limpar
    if (document.body.id === 'comparison-page') {
         window.location.reload();
    }
};

// --- RENDERIZAÇÕES DE CONTEÚDO ---

/**
 * Renderiza os cards de carros na página (usado em Home e Catálogo).
 */
const renderizarCarros = (listaCarros, elementoId) => {
    const container = document.getElementById(elementoId);
    if (!container) return;
    
    container.innerHTML = listaCarros.map(carro => `
        <article class="car-card">
            <figure>
                <img src="${carro.imagem}" alt="${carro.nome}" loading="lazy">
            </figure>
            <div class="card-body">
                <h4>${carro.nome}</h4>
                <span class="card-price">${formatarPreco(carro.preco)}</span>
                
                <div class="card-specs">
                    <span><i class="fas fa-gas-pump"></i> ${carro.combustivel}</span>
                    <span><i class="fas fa-cogs"></i> ${carro.cambio}</span>
                    <span><i class="fas fa-calendar-alt"></i> ${carro.ano}</span>
                </div>
                
                <div class="card-actions">
                    <button class="btn btn-primary" onclick="selecionarCarro(${carro.id})">Ver Detalhes</button>
                    <button class="btn btn-secondary" onclick="adicionarParaComparacao(${carro.id})">Comparar</button>
                </div>
            </div>
        </article>
    `).join('');
};

/**
 * Renderiza os detalhes de um carro na página Detalhes.
 */
const renderizarDetalhes = () => {
    const carroId = localStorage.getItem('carroSelecionadoId');
    const detalhesContainer = document.getElementById('detalhes-container');

    if (!carroId || !detalhesContainer) {
        if (detalhesContainer) detalhesContainer.innerHTML = '<p class="error-message">Nenhum carro selecionado. <a href="catalogo.html">Voltar ao Catálogo</a></p>';
        return;
    }

    const carro = CARROS_DATA.find(c => c.id === parseInt(carroId));
    if (!carro) return;

    detalhesContainer.innerHTML = `
        <div class="details-image">
            <img src="${carro.imagem}" alt="${carro.nome}">
        </div>
        <div class="details-info">
            <h1>${carro.nome}</h1>
            <h2>${formatarPreco(carro.preco)}</h2>
            
            <div class="spec-group">
                <p><strong>Marca:</strong> <span>${carro.marca}</span></p>
                <p><strong>Tipo:</strong> <span>${carro.tipo}</span></p>
                <p><strong>Ano/Modelo:</strong> <span>${carro.ano}</span></p>
                <p><strong>Combustível:</strong> <span>${carro.combustivel}</span></p>
                <p><strong>Câmbio:</strong> <span>${carro.cambio}</span></p>
                <p><strong>Portas:</strong> <span>${carro.portas}</span></p>
                <p><strong>Potência:</strong> <span>${carro.potencia} CV</span></p>
                <p><strong>Consumo (Cidade):</strong> <span>${carro.consumo_cidade} km/l</span></p>
                <p><strong>Consumo (Estrada):</strong> <span>${carro.consumo_estrada} km/l</span></p>
            </div>
            
            <p class="description">${carro.descricao}</p>
            
            <div class="details-actions">
                <a href="contato.html" class="btn btn-primary">Pedir Cotação</a>
                <button class="btn btn-secondary" onclick="adicionarParaComparacao(${carro.id})">Adicionar para Comparar</button>
            </div>
        </div>
    `;
};

/**
 * Renderiza a tabela de comparação.
 */
const renderizarComparacao = () => {
    const carrosIds = JSON.parse(localStorage.getItem('carrosParaComparar')) || [];
    const container = document.getElementById('comparison-table-container');

    if (!container) return;

    if (carrosIds.length === 0) {
        container.innerHTML = '<p class="error-message">Selecione 2 carros no <a href="catalogo.html">Catálogo</a> para comparar.</p>';
        document.getElementById('limpar-btn').style.display = 'none';
        return;
    }

    // Pega os dados dos carros
    const carrosParaComparar = carrosIds.map(id => CARROS_DATA.find(c => c.id === id)).filter(c => c);

    // Encontra o carro A e Carro B (pode ser um ou dois)
    const carroA = carrosParaComparar[0] || null;
    const carroB = carrosParaComparar[1] || null;

    // Se só houver um carro, ajusta o cabeçalho
    const headerB = carroB ? carroB.nome : 'Selecione Outro Carro';
    
    // Estrutura da tabela
    container.innerHTML = `
        <div class="comparison-table">
            <div class="table-header">
                <div>Característica</div>
                <div>${carroA.nome}</div>
                <div>${headerB}</div>
            </div>
            
            <div class="table-row image-row">
                <div>Imagem</div>
                <div class="image-cell"><img src="${carroA.imagem}" alt="${carroA.nome}"></div>
                <div class="image-cell">${carroB ? `<img src="${carroB.imagem}" alt="${carroB.nome}">` : 'N/A'}</div>
            </div>
            
            ${renderizarLinha('Preço', formatarPreco(carroA.preco), carroB ? formatarPreco(carroB.preco) : 'N/A')}
            ${renderizarLinha('Marca', carroA.marca, carroB ? carroB.marca : 'N/A')}
            ${renderizarLinha('Tipo', carroA.tipo, carroB ? carroB.tipo : 'N/A')}
            ${renderizarLinha('Ano', carroA.ano, carroB ? carroB.ano : 'N/A')}
            ${renderizarLinha('Combustível', carroA.combustivel, carroB ? carroB.combustivel : 'N/A')}
            ${renderizarLinha('Câmbio', carroA.cambio, carroB ? carroB.cambio : 'N/A')}
            ${renderizarLinha('Portas', carroA.portas, carroB ? carroB.portas : 'N/A')}
            ${renderizarLinha('Potência (CV)', carroA.potencia, carroB ? carroB.potencia : 'N/A')}
            ${renderizarLinha('Consumo Cidade (km/l)', carroA.consumo_cidade, carroB ? carroB.consumo_cidade : 'N/A')}
            ${renderizarLinha('Consumo Estrada (km/l)', carroA.consumo_estrada, carroB ? carroB.consumo_estrada : 'N/A')}
        </div>
    `;
};

// Função auxiliar para renderizar linhas da tabela
const renderizarLinha = (label, valorA, valorB) => `
    <div class="table-row">
        <div>${label}</div>
        <div>${valorA}</div>
        <div>${valorB}</div>
    </div>
`;

// --- INICIALIZAÇÃO GERAL ---

document.addEventListener('DOMContentLoaded', () => {
    const page = document.body.id;

    if (page === 'home-page') {
        const carrosDestaque = CARROS_DATA.filter(c => c.em_destaque).slice(0, 3);
        renderizarCarros(carrosDestaque, 'car-listings');
    } else if (page === 'catalog-page') {
        renderizarCarros(CARROS_DATA, 'car-listings');
    } else if (page === 'details-page') {
        renderizarDetalhes();
    } else if (page === 'comparison-page') {
        renderizarComparacao();
        document.getElementById('limpar-btn').addEventListener('click', limparComparacao);
    }
});