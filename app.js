// Base de dados de fornecedores por região
const suppliersDatabase = {
    // REGIÃO SUDESTE
    'MG': {
        'Belo Horizonte': [
            {
                name: 'Verde Minas Distribuidora',
                phone: '31999887766',
                specialization: 'Distribuidora CEASA com 70% direto dos produtores, padrão criterioso de qualidade',
                priority: 'high',
                rating: 5,
                distance: '0km',
                address: 'CEASA Minas, Contagem/MG',
                email: 'contato@verdeminas.com.br',
                products: ['Alface Americana', 'Mix de Verdes', 'Tomate Higienizado', 'Cenoura Ralada']
            },
            {
                name: 'Terra Nova Hortifruti',
                phone: '31988776655',
                specialization: 'Produtos higienizados e minimamente processados para supermercados',
                priority: 'high',
                rating: 4,
                distance: '5km',
                address: 'Belo Horizonte/MG',
                email: 'contato@terranova.com.br',
                products: ['Mix Brasil', 'Hortelã Higienizada', 'Pepino Higienizado']
            }
        ],
        'Montes Claros': [
            {
                name: 'Lellis Hortifruti',
                phone: '35999887766',
                specialization: 'Especialista consolidado em produtos higienizados, cortados, picados, fatiados, ralados, embalados a vácuo',
                priority: 'high',
                rating: 5,
                distance: '180km',
                address: 'Poços de Caldas/MG',
                email: 'contato@lellishortifruti.com.br',
                products: ['Alface Americana', 'Mix de Verdes', 'Mix Brasil', 'Tomate Higienizado', 'Cenoura Ralada', 'Hortelã', 'Pepino', 'Cebola Roxa']
            },
            {
                name: 'Madevi Atacado Hortifruti',
                phone: '38988776655',
                specialization: 'Atacadista especializado, abastece todo Norte de MG com produtos direto dos produtores',
                priority: 'medium',
                rating: 4,
                distance: '2km',
                address: 'Av. Ceanorte, 3597 - Vila Telma, Montes Claros/MG',
                email: 'contato@madevi.com.br',
                products: ['Alface Americana', 'Tomate', 'Cenoura', 'Produtos Regionais']
            },
            {
                name: 'Hortifruti Horizonte Verde',
                phone: '38987654321',
                specialization: 'Delivery especializado, frutas e verduras frescas com foco em qualidade',
                priority: 'medium',
                rating: 4,
                distance: '1km',
                address: 'Montes Claros/MG',
                email: 'contato@horizonteverde.com.br',
                products: ['Frutas Frescas', 'Verduras Selecionadas', 'Delivery Rápido']
            }
        ],
        'Poços de Caldas': [
            {
                name: 'Lellis Hortifruti - Matriz',
                phone: '35371320000',
                specialization: 'Matriz da Lellis, especialista em produtos processados para cozinhas industriais',
                priority: 'high',
                rating: 5,
                distance: '0km',
                address: 'Av. Pres. Wenceslau Braz, 2222, Poços de Caldas/MG',
                email: 'contato@lellishortifruti.com.br',
                products: ['Linha Completa Higienizados', 'Processados Industriais', 'Embalados a Vácuo']
            }
        ],
        'Uberlândia': [
            {
                name: 'Triângulo Hortifruti',
                phone: '34999887766',
                specialization: 'Distribuidora regional com foco em produtos higienizados para o Triângulo Mineiro',
                priority: 'high',
                rating: 4,
                distance: '0km',
                address: 'Uberlândia/MG',
                email: 'contato@triangulohortifruti.com.br',
                products: ['Alface Higienizada', 'Mix de Folhas', 'Produtos Regionais']
            }
        ]
    },
    'SP': {
        'São Paulo': [
            {
                name: 'Terra Brasil Vegetais',
                phone: '11999887766',
                specialization: 'Referência nacional em vegetais higienizados desde 1994, atende os melhores restaurantes',
                priority: 'high',
                rating: 5,
                distance: '0km',
                address: 'São Paulo/SP',
                email: 'contato@terrabrasilvegetais.com.br',
                products: ['Vegetais Higienizados Premium', 'Linha Completa Processados', 'Alta Durabilidade']
            },
            {
                name: 'Hortifruti Natural da Terra',
                phone: '11988776655',
                specialization: 'Maior rede varejista de hortifrutigranjeiros do Brasil',
                priority: 'high',
                rating: 5,
                distance: '0km',
                address: 'São Paulo/SP',
                email: 'contato@hortifruti.com.br',
                products: ['Rede Nacional', 'Produtos Orgânicos', 'Linha Premium']
            },
            {
                name: 'CEAGESP Fornecedores',
                phone: '11987654321',
                specialization: 'Acesso aos melhores fornecedores do maior centro de distribuição da América Latina',
                priority: 'medium',
                rating: 4,
                distance: '15km',
                address: 'CEAGESP, São Paulo/SP',
                email: 'contato@ceagesp.com.br',
                products: ['Variedade Completa', 'Preços Atacado', 'Volume Alto']
            }
        ],
        'Campinas': [
            {
                name: 'Campinas Hortifruti Premium',
                phone: '19999887766',
                specialization: 'Fornecedor regional especializado em produtos higienizados para interior de SP',
                priority: 'high',
                rating: 4,
                distance: '0km',
                address: 'Campinas/SP',
                email: 'contato@campinashortifruti.com.br',
                products: ['Higienizados Regionais', 'Entrega Interior SP', 'Qualidade Premium']
            }
        ]
    },
    'RJ': {
        'Rio de Janeiro': [
            {
                name: 'CEASA Rio Distribuidores',
                phone: '21999887766',
                specialization: 'Distribuidores especializados do CEASA Rio com produtos higienizados',
                priority: 'high',
                rating: 4,
                distance: '0km',
                address: 'CEASA Rio, Rio de Janeiro/RJ',
                email: 'contato@ceasario.com.br',
                products: ['Produtos Tropicais', 'Higienizados Cariocas', 'Distribuição RJ']
            },
            {
                name: 'Zona Sul Hortifruti',
                phone: '21988776655',
                specialization: 'Fornecedor premium para zona sul com produtos gourmet e higienizados',
                priority: 'medium',
                rating: 4,
                distance: '5km',
                address: 'Zona Sul, Rio de Janeiro/RJ',
                email: 'contato@zonasulhortifruti.com.br',
                products: ['Produtos Gourmet', 'Higienizados Premium', 'Zona Sul RJ']
            }
        ]
    },
    'ES': [
        {
            name: 'Espírito Santo Hortifruti',
            phone: '27999887766',
            specialization: 'Fornecedor estadual com produtos regionais e higienizados',
            priority: 'medium',
            rating: 4,
            distance: '0km',
            address: 'Vitória/ES',
            email: 'contato@eshortifruti.com.br',
            products: ['Produtos Capixabas', 'Frutas Tropicais', 'Higienizados']
        }
    ],

    // REGIÃO SUL
    'RS': [
        {
            name: 'Sul Hortifruti Cooperativa',
            phone: '51999887766',
            specialization: 'Cooperativa gaúcha especializada em produtos orgânicos e higienizados da serra',
            priority: 'high',
            rating: 5,
            distance: '0km',
            address: 'Porto Alegre/RS',
            email: 'contato@sulhortifruti.com.br',
            products: ['Orgânicos da Serra', 'Produtos Coloniais', 'Higienizados Gaúchos']
        }
    ],
    'SC': [
        {
            name: 'Santa Catarina Verde',
            phone: '48999887766',
            specialization: 'Fornecedor catarinense com produtos da região serrana e higienizados',
            priority: 'high',
            rating: 4,
            distance: '0km',
            address: 'Florianópolis/SC',
            email: 'contato@scverde.com.br',
            products: ['Produtos da Serra', 'Clima Temperado', 'Higienizados SC']
        }
    ],
    'PR': [
        {
            name: 'Paraná Hortifruti',
            phone: '41999887766',
            specialization: 'Distribuidora paranaense com foco em produtos higienizados e orgânicos',
            priority: 'high',
            rating: 4,
            distance: '0km',
            address: 'Curitiba/PR',
            email: 'contato@prhortifruti.com.br',
            products: ['Orgânicos PR', 'Higienizados Sul', 'Produtos Coloniais']
        }
    ],

    // REGIÃO NORDESTE
    'BA': [
        {
            name: 'Bahia Tropical Fornecedores',
            phone: '71999887766',
            specialization: 'Especialista em frutas tropicais e produtos regionais higienizados',
            priority: 'medium',
            rating: 4,
            distance: '0km',
            address: 'Salvador/BA',
            email: 'contato@bahiatropical.com.br',
            products: ['Frutas Tropicais', 'Produtos Baianos', 'Higienizados Nordeste']
        }
    ],
    'PE': [
        {
            name: 'Pernambuco Hortifruti',
            phone: '81999887766',
            specialization: 'Fornecedor nordestino com produtos regionais e higienizados',
            priority: 'medium',
            rating: 4,
            distance: '0km',
            address: 'Recife/PE',
            email: 'contato@pehortifruti.com.br',
            products: ['Produtos Nordestinos', 'Frutas Regionais', 'Higienizados PE']
        }
    ],
    'CE': [
        {
            name: 'Ceará Verde Distribuidora',
            phone: '85999887766',
            specialization: 'Distribuidora cearense especializada em produtos tropicais higienizados',
            priority: 'medium',
            rating: 4,
            distance: '0km',
            address: 'Fortaleza/CE',
            email: 'contato@cearaverde.com.br',
            products: ['Tropicais Cearenses', 'Caju e Derivados', 'Higienizados CE']
        }
    ],

    // REGIÃO CENTRO-OESTE
    'GO': [
        {
            name: 'Goiás Hortifruti Central',
            phone: '62999887766',
            specialization: 'Distribuidora central com grande volume e produtos higienizados',
            priority: 'high',
            rating: 4,
            distance: '0km',
            address: 'Goiânia/GO',
            email: 'contato@goiashortifruti.com.br',
            products: ['Alto Volume', 'Distribuição Nacional', 'Higienizados Centro-Oeste']
        }
    ],
    'DF': [
        {
            name: 'Brasília Hortifruti Federal',
            phone: '61999887766',
            specialization: 'Fornecedor do DF com produtos de alta qualidade e higienizados',
            priority: 'high',
            rating: 4,
            distance: '0km',
            address: 'Brasília/DF',
            email: 'contato@brasiliahortifruti.com.br',
            products: ['Qualidade Federal', 'Produtos Selecionados', 'Higienizados DF']
        }
    ],
    'MT': [
        {
            name: 'Mato Grosso Agro Hortifruti',
            phone: '65999887766',
            specialization: 'Grande produtor com foco em volume e produtos higienizados',
            priority: 'medium',
            rating: 4,
            distance: '0km',
            address: 'Cuiabá/MT',
            email: 'contato@mtagrohortifruti.com.br',
            products: ['Grande Volume', 'Agronegócio', 'Higienizados MT']
        }
    ],
    'MS': [
        {
            name: 'Mato Grosso do Sul Verde',
            phone: '67999887766',
            specialization: 'Fornecedor sul-mato-grossense com produtos regionais higienizados',
            priority: 'medium',
            rating: 4,
            distance: '0km',
            address: 'Campo Grande/MS',
            email: 'contato@msverde.com.br',
            products: ['Produtos MS', 'Pantanal', 'Higienizados Centro-Oeste']
        }
    ],

    // REGIÃO NORTE
    'AM': [
        {
            name: 'Amazônia Hortifruti Exótico',
            phone: '92999887766',
            specialization: 'Especialista em produtos amazônicos e frutas exóticas higienizadas',
            priority: 'low',
            rating: 3,
            distance: '0km',
            address: 'Manaus/AM',
            email: 'contato@amazoniahortifruti.com.br',
            products: ['Frutas Amazônicas', 'Produtos Exóticos', 'Higienizados Norte']
        }
    ],
    'PA': [
        {
            name: 'Pará Tropical Fornecedores',
            phone: '91999887766',
            specialization: 'Fornecedor paraense com produtos tropicais e regionais higienizados',
            priority: 'low',
            rating: 3,
            distance: '0km',
            address: 'Belém/PA',
            email: 'contato@paratropical.com.br',
            products: ['Açaí e Derivados', 'Frutas Paraenses', 'Higienizados PA']
        }
    ]
};

// Função para buscar fornecedores
function searchSuppliers(cidade, estado) {
    let suppliers = [];
    
    // Busca fornecedores do estado
    if (suppliersDatabase[estado]) {
        // Se é um objeto com cidades
        if (typeof suppliersDatabase[estado] === 'object' && !Array.isArray(suppliersDatabase[estado])) {
            // Busca primeiro na cidade específica
            if (suppliersDatabase[estado][cidade]) {
                suppliers = [...suppliersDatabase[estado][cidade]];
            }
            
            // Adiciona fornecedores de outras cidades do mesmo estado
            Object.keys(suppliersDatabase[estado]).forEach(cityKey => {
                if (cityKey !== cidade) {
                    const citySuppliers = suppliersDatabase[estado][cityKey].map(supplier => ({
                        ...supplier,
                        distance: calculateDistance(cidade, cityKey, estado)
                    }));
                    suppliers = [...suppliers, ...citySuppliers];
                }
            });
        } else {
            // Se é um array direto (estados menores)
            suppliers = [...suppliersDatabase[estado]];
        }
    }
    
    // Adiciona fornecedores nacionais (Terra Brasil, Hortifruti)
    if (estado !== 'SP') {
        const nationalSuppliers = suppliersDatabase['SP']['São Paulo']
            .filter(supplier => supplier.name.includes('Terra Brasil') || supplier.name.includes('Hortifruti Natural'))
            .map(supplier => ({
                ...supplier,
                distance: 'Nacional',
                specialization: supplier.specialization + ' (Atendimento Nacional)'
            }));
        suppliers = [...suppliers, ...nationalSuppliers];
    }
    
    // Ordena por prioridade e rating
    suppliers.sort((a, b) => {
        const priorityOrder = { 'high': 3, 'medium': 2, 'low': 1 };
        if (priorityOrder[a.priority] !== priorityOrder[b.priority]) {
            return priorityOrder[b.priority] - priorityOrder[a.priority];
        }
        return b.rating - a.rating;
    });
    
    return suppliers;
}

// Função para calcular distância aproximada (simulada)
function calculateDistance(cidade1, cidade2, estado) {
    const distances = {
        'Belo Horizonte': { 'Montes Claros': '350km', 'Poços de Caldas': '280km', 'Uberlândia': '380km' },
        'Montes Claros': { 'Belo Horizonte': '350km', 'Poços de Caldas': '180km' },
        'Poços de Caldas': { 'Belo Horizonte': '280km', 'Montes Claros': '180km' }
    };
    
    if (distances[cidade1] && distances[cidade1][cidade2]) {
        return distances[cidade1][cidade2];
    }
    
    return 'Regional';
}

// Função para formatar telefone para WhatsApp
function formatWhatsAppLink(phone, supplierName) {
    const cleanPhone = phone.replace(/\D/g, '');
    const message = encodeURIComponent(`Olá! Encontrei vocês através do Buscador de Fornecedores de Hortifruti. Estou interessado em conhecer seus produtos higienizados para minha loja. Podemos conversar?`);
    return `https://wa.me/55${cleanPhone}?text=${message}`;
}

// Função para formatar telefone para ligação
function formatPhoneLink(phone) {
    const cleanPhone = phone.replace(/\D/g, '');
    return `tel:+55${cleanPhone}`;
}

// Função para renderizar fornecedores
function renderSuppliers(suppliers) {
    const suppliersList = document.getElementById('suppliersList');
    const resultsCount = document.getElementById('resultsCount');
    
    resultsCount.textContent = `${suppliers.length} fornecedores encontrados, organizados por avaliação`;
    
    if (suppliers.length === 0) {
        suppliersList.innerHTML = `
            
