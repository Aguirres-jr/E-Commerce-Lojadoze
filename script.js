      // Mapeamento dos produtos da loja
      const produtos = [
        {
          id: 1,
          nome: "Smartwatch Ultra Black",
          preco: 599.9,
          img: "https://store.storeimages.cdn-apple.com/1/as-images.apple.com/is/MYPD3ref_VW_34FR+watch-case-49-titanium-black-ultra3_VW_34FR+watch-face-49-ocean-ultra3_VW_34FR_GEO_BR?wid=752&hei=720&bgc=fafafa&trim=1&fmt=p-jpg&qlt=80&.v=VEREVGFsQzRDQXZXemdUckh4dmo3M2pDV2hhem5qNnpDenFtKzI1OXdzWjRaeVR4RW9XWXhWVHRHeXZEa3AwcDZpTzZlS09Bd0x4ZHpLanhpRFM3bEpiVmVXUVJPYnV1S0FZc3FMLzd3SDRjOUJ3L2xvMzd3UE9qbmZuSVYvRTJaZHFjazEwQ2gvY2REUzRKdCt5bjZraVFLdTFzYmxUaFFDNm1xa01lM2lVOFBQS2x2VWhqZG9GTVZlWWZiMG9CMEFOOTk2REk1TmtlVWE1WWZZSVQzY2tXeVJnaFVZQ09ETHV4Y3FuR3dPOA",
          desconto: 0.35,
          avaliacao: 4.5,
          estoque: 15,
          descricao:
            "O Smartwatch perfeito para o seu dia a dia. Tela AMOLED, monitoramento de saúde 24h e bateria de longa duração. Versão Ultra Black, exclusiva da Black Friday.",
        },
        {
          id: 2,
          nome: "Câmera Mirrorless 4K",
          preco: 2800.0,
          img: "https://emania.vteximg.com.br/arquivos/ids/222701",
          desconto: 0.2,
          avaliacao: 4.8,
          estoque: 5,
          descricao:
            "Capture momentos com qualidade cinematográfica. Gravação em 4K e fotos de 24MP. Leve e compacta, ideal para viagens e produção de conteúdo.",
        },
        {
          id: 3,
          nome: "Fone de Ouvido Bluetooth Pro",
          preco: 350.5,
          img: "https://cdn.sistemawbuy.com.br/arquivos/b0c36266e1a9271e949cf113bd58d369/produtos/64172de58168f/a-64172de5ae776.jpg",
          desconto: 0.5,
          avaliacao: 4.2,
          estoque: 50,
          descricao:
            "Som de alta fidelidade e cancelamento de ruído ativo. Conforto e estabilidade para horas de uso, seja em casa, no trabalho ou na academia.",
        },
        {
          id: 4,
          nome: "Teclado Mecânico Gamer",
          preco: 420.0,
          img: "https://images.tcdn.com.br/img/img_prod/745260/avantpro_comece_a_usar_o_avantpro_entrar_nao_possui_uma_conta_crie_uma_aqui_teclado_mecanico_gamer_6_237_1_d5733ebcd2e25afeccfb10edfb570ad2.png",
          desconto: 0.4,
          avaliacao: 4.9,
          estoque: 22,
          descricao:
            "Switches táticos ultra-rápidos e iluminação RGB customizável. O periférico essencial para dominar qualquer jogo.",
        },
        {
          id: 5,
          nome: "Mochila Executiva Impermeável",
          preco: 180.0,
          img: "https://m.media-amazon.com/images/I/41wHHC+a4OL._AC_SY1000_.jpg",
          desconto: 0.25,
          avaliacao: 4.0,
          estoque: 30,
          descricao:
            "Proteja seus equipamentos com estilo. Compartimento para notebook de 15' e material totalmente impermeável. Perfeita para o profissional moderno.",
        },
        {
          id: 6,
          nome: "Drone Dobrável GPS",
          preco: 1500.0,
          img: "https://m.media-amazon.com/images/I/71JE-QG1FiL._AC_UF894,1000_QL80_.jpg",
          desconto: 0.3,
          avaliacao: 4.6,
          estoque: 8,
          descricao:
            "Explore o mundo de cima! GPS integrado, retorno automático e tempo de voo de 25 minutos. Dobrável e fácil de transportar.",
        },
      ];

      let carrinho = [];

      // Histórico de vendas SIMULADO para o Dashboard
      const historicoVendas = [
        { produtoId: 1, quantidade: 50 }, // Smartwatch
        { produtoId: 2, quantidade: 5 }, // Câmera
        { produtoId: 3, quantidade: 80 }, // Fone
        { produtoId: 4, quantidade: 30 }, // Teclado
        { produtoId: 5, quantidade: 20 }, // Mochila
        { produtoId: 6, quantidade: 10 }, // Drone
        // Adicionando um pouco de ruído para Top Produto
        { produtoId: 3, quantidade: 25 },
        { produtoId: 1, quantidade: 15 },
      ];

      // Funções de formatação
      const formatarMoeda = (valor) => valor.toFixed(2).replace(".", ",");

      // Calcula o preço final com desconto
      const calcularPrecoFinal = (preco, desconto) => preco * (1 - desconto);

      // Gera o HTML das estrelas de avaliação
      function gerarEstrelas(avaliacao) {
        let html = '<div class="rating-stars">';
        const numEstrelasCheias = Math.floor(avaliacao);
        const fracao = avaliacao % 1;
        const temMeiaEstrela = fracao >= 0.25 && fracao < 0.75;

        for (let i = 0; i < 5; i++) {
          if (i < numEstrelasCheias) {
            html += '<i class="bi bi-star-fill"></i>';
          } else if (i === numEstrelasCheias && temMeiaEstrela) {
            html += '<i class="bi bi-star-half"></i>';
          } else {
            html += '<i class="bi bi-star"></i>';
          }
        }
        html += ` <span class="text-muted small">(${avaliacao.toFixed(
          1
        )}/5)</span></div>`;
        return html;
      }

      // --- FUNÇÕES DE DASHBOARD ---

      function calcularMetricasDashboard() {
        let totalVendas = 0;
        let totalItens = 0;
        let totalTransacoes = historicoVendas.length; // Cada item no array é uma "transação" simulada
        const contagemItens = {};

        historicoVendas.forEach((venda) => {
          const produto = produtos.find((p) => p.id === venda.produtoId);
          if (produto) {
            const precoFinal = calcularPrecoFinal(
              produto.preco,
              produto.desconto
            );
            const valorTransacao = precoFinal * venda.quantidade;

            totalVendas += valorTransacao;
            totalItens += venda.quantidade;

            // Contagem por produto
            if (contagemItens[produto.id]) {
              contagemItens[produto.id].quantidade += venda.quantidade;
              contagemItens[produto.id].valorTotal += valorTransacao;
            } else {
              contagemItens[produto.id] = {
                ...produto,
                quantidade: venda.quantidade,
                valorTotal: valorTransacao,
              };
            }
          }
        });

        const ticketMedio =
          totalTransacoes > 0 ? totalVendas / totalTransacoes : 0;

        let topProduto = { nome: "N/A", quantidade: 0 };
        let maxVendido = 0;

        Object.values(contagemItens).forEach((item) => {
          if (item.quantidade > maxVendido) {
            maxVendido = item.quantidade;
            topProduto = item;
          }
        });

        return {
          totalVendas,
          totalItens,
          ticketMedio,
          topProduto: topProduto.nome,
          itensVendidosDetalhado: contagemItens,
        };
      }

      function renderizarDashboard() {
        const metricas = calcularMetricasDashboard();

        document.getElementById(
          "dashboardVendasTotais"
        ).textContent = `R$ ${formatarMoeda(metricas.totalVendas)}`;
        document.getElementById("dashboardItensVendidos").textContent =
          metricas.totalItens;
        document.getElementById(
          "dashboardTicketMedio"
        ).textContent = `R$ ${formatarMoeda(metricas.ticketMedio)}`;
        document.getElementById("dashboardTopProduto").textContent =
          metricas.topProduto;

        const tabelaCorpo = document.getElementById("dashboardTabelaVendas");
        tabelaCorpo.innerHTML = "";

        Object.values(metricas.itensVendidosDetalhado)
          .sort((a, b) => b.valorTotal - a.valorTotal)
          .forEach((item) => {
            const row = tabelaCorpo.insertRow();
            row.innerHTML = `
                    <td>${item.nome}</td>
                    <td class="fw-bold">${item.quantidade}</td>
                    <td class="text-success fw-bold">R$ ${formatarMoeda(
                      item.valorTotal
                    )}</td>
                `;
          });

        // NOVO: Inicializa o gráfico regional ao renderizar o dashboard
        initializeRegionalChart();
      }

      // --- NOVO: DADOS E FUNÇÕES DO DASHBOARD REGIONAL (PIZZA) ---

      // Dados fictícios para o gráfico de pizza
      const regionalChartData = {
        labels: [
          "São Paulo (SP)",
          "Minas Gerais (MG)",
          "Rio de Janeiro (RJ)",
          "Paraná (PR)",
          "Rio Grande do Sul (RS)",
          "Bahia (BA)",
          "Outros Estados",
        ],
        datasets: [
          {
            data: [35, 15, 12, 10, 8, 7, 13], // Porcentagens fictícias
            backgroundColor: [
              "#4F46E5", // Indigo 600
              "#818CF8", // Indigo 400
              "#34D399", // Green 400
              "#FBBF24", // Amber 400
              "#F472B6", // Pink 400
              "#EF4444", // Red 500
              "#9CA3AF", // Gray 400
            ],
            hoverBackgroundColor: [
              "#4338CA",
              "#6366F1",
              "#10B981",
              "#F59E0B",
              "#EC4899",
              "#DC2626",
              "#6B7280",
            ],
            borderWidth: 1,
            borderColor: "#ffffff",
          },
        ],
      };

      // Funções auxiliares para criar a legenda interativa (adaptada para Bootstrap)
      function createRegionalLegend(chart) {
        const legendContainer = document.getElementById("dataLegend");
        legendContainer.innerHTML = ""; // Limpa o conteúdo existente

        regionalChartData.labels.forEach((label, index) => {
          const dataset = regionalChartData.datasets[0];
          const percentage = dataset.data[index];
          const color = dataset.backgroundColor[index];

          // Cria o item da legenda (cor, estado e porcentagem)
          const item = document.createElement("div");
          // Classes Bootstrap/Custom para o item
          item.className =
            "d-flex justify-content-between align-items-center text-dark p-2 rounded-2 mb-1 shadow-sm";
          item.style.cursor = "pointer";
          item.onmouseenter = () => {
            item.style.backgroundColor = "#cfe2ff"; // light blue hover
            chart.setActiveElements([{ datasetIndex: 0, index: index }]);
            chart.update();
          };
          item.onmouseleave = () => {
            item.style.backgroundColor = "transparent";
            chart.setActiveElements([]);
            chart.update();
          };

          // Left side: Color dot and Label
          const leftSide = document.createElement("div");
          leftSide.className = "d-flex align-items-center";
          const colorDot = document.createElement("span");
          colorDot.className = "me-2 rounded-circle";
          colorDot.style.cssText = `width: 12px; height: 12px; background-color: ${color}; display: inline-block; box-shadow: 0 1px 3px rgba(0,0,0,0.1);`;

          const labelText = document.createElement("span");
          labelText.textContent = label;
          labelText.className = "small fw-semibold";

          leftSide.appendChild(colorDot);
          leftSide.appendChild(labelText);

          // Right side: Percentage
          const percentageSpan = document.createElement("span");
          // Adaptação para badge Bootstrap
          percentageSpan.className = "badge bg-primary rounded-pill";
          percentageSpan.textContent = `${percentage.toFixed(1)}%`;

          item.appendChild(leftSide);
          item.appendChild(percentageSpan);

          legendContainer.appendChild(item);
        });
      }

      // Função principal para inicializar o gráfico regional
      function initializeRegionalChart() {
        const ctx = document.getElementById("regionalPieChart");
        if (!ctx) return; // Garante que o elemento existe

        // Se o gráfico já foi inicializado, destrua-o (útil se o dashboard for aberto várias vezes)
        if (window.regionalPieChartInstance) {
          window.regionalPieChartInstance.destroy();
        }

        // 1. Registra o plugin de Data Labels
        if (typeof ChartDataLabels !== "undefined") {
          Chart.register(ChartDataLabels);
        }

        window.regionalPieChartInstance = new Chart(ctx.getContext("2d"), {
          type: "pie",
          data: regionalChartData,
          options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
              legend: { display: false },
              title: { display: false },
              tooltip: {
                callbacks: {
                  label: function (context) {
                    const label = context.label || "";
                    const value = context.parsed;
                    return `${label}: ${value}%`;
                  },
                },
              },
              datalabels: {
                formatter: (value, context) => {
                  if (value < 3) return "";
                  return `${value}%`;
                },
                color: "#fff",
                textShadowColor: "rgba(0, 0, 0, 0.7)",
                textShadowBlur: 4,
                font: {
                  weight: "bold",
                  size: 14,
                },
              },
            },
          },
          plugins: [ChartDataLabels],
        });

        // 2. Cria e preenche a legenda customizada
        createRegionalLegend(window.regionalPieChartInstance);
      }

      // --- FIM: DADOS E FUNÇÕES DO DASHBOARD REGIONAL (PIZZA) ---

      // --- FUNÇÕES DE VISTAS (Views) ---

      // Função central para alternar entre as vistas
      function alternarVista(vista) {
        document.getElementById("vistaLista").style.display = "none";
        document.getElementById("detalhesProduto").style.display = "none";
        document.getElementById("vistaDashboard").style.display = "none";

        if (vista === "vistaLista") {
          document.getElementById("vistaLista").style.display = "block";
        } else if (vista === "detalhesProduto") {
          document.getElementById("detalhesProduto").style.display = "block";
        } else if (vista === "vistaDashboard") {
          document.getElementById("vistaDashboard").style.display = "block";
          renderizarDashboard(); // Renderiza as métricas e o novo Painel Regional
        }
      }

      // Renderiza os produtos na página principal (ATUALIZADO com alternarVista)
      function renderizarProdutos() {
        const listaProdutos = document.getElementById("listaProdutos");
        listaProdutos.innerHTML = produtos
          .map((produto) => {
            const precoOriginal = formatarMoeda(produto.preco);
            const precoFinal = calcularPrecoFinal(
              produto.preco,
              produto.desconto
            );
            const precoComDesconto = formatarMoeda(precoFinal);
            const valorDesconto = Math.round(produto.desconto * 100);

            return `
                    <div class="col" data-id="${produto.id}">
                        <div class="card h-100 shadow-sm produto-card">
                            <div class="card-content" onclick="mostrarDetalhesProduto(${
                              produto.id
                            })">
                                <img src="${
                                  produto.img
                                }" class="card-img-top" alt="${
              produto.nome
            }" onerror="this.onerror=null;this.src='https://placehold.co/400x300/495057/FFFFFF?text=${produto.nome.substring(
              0,
              10
            )}'">
                                <div class="card-body pb-2">
                                    <h5 class="card-title">${produto.nome}</h5>
                                    ${gerarEstrelas(produto.avaliacao)}
                                    <p class="text-danger fw-bold fs-6 mb-1">
                                        ${valorDesconto}% OFF NA BLACK FRIDAY!
                                    </p>
                                    <p class="card-text">
                                        <del class="text-muted small">De R$ ${precoOriginal}</del><br>
                                        <span class="h4 text-success fw-bold">Por R$ ${precoComDesconto}</span>
                                    </p>
                                </div>
                            </div>
                            <div class="card-footer bg-white border-0 pt-0">
                                <button class="btn btn-dark w-100" onclick="event.stopPropagation(); adicionarAoCarrinho(${
                                  produto.id
                                })">
                                    <i class="bi bi-cart-plus"></i> Adicionar
                                </button>
                            </div>
                        </div>
                    </div>
                `;
          })
          .join("");
      }

      // Mostra a tela de detalhes do produto
      function mostrarDetalhesProduto(produtoId) {
        const produto = produtos.find((p) => p.id === produtoId);
        if (!produto) return;

        alternarVista("detalhesProduto");

        const detalhesConteudo = document.getElementById("detalhesConteudo");
        const precoOriginal = formatarMoeda(produto.preco);
        const precoFinal = calcularPrecoFinal(produto.preco, produto.desconto);
        const precoComDesconto = formatarMoeda(precoFinal);
        const valorDesconto = Math.round(produto.desconto * 100);

        detalhesConteudo.innerHTML = `
                <div class="row g-4">
                    <div class="col-md-5">
                        <img src="${
                          produto.img
                        }" class="img-fluid rounded-3 shadow-sm" alt="${
          produto.nome
        }" onerror="this.onerror=null;this.src='https://placehold.co/600x450/495057/FFFFFF?text=${
          produto.nome
        }'">
                        
                        <div class="mt-4 p-3 bg-light rounded-3">
                            <h6 class="fw-bold">Avaliações de Clientes</h6>
                            ${gerarEstrelas(produto.avaliacao)}
                            <p class="small text-muted mt-2">Baseado em 128 avaliações de clientes.</p>
                            <ul class="list-unstyled small">
                                <li>5 estrelas: <span class="text-success fw-bold">80%</span></li>
                                <li>4 estrelas: <span class="text-info fw-bold">15%</span></li>
                                <li>3 estrelas: <span class="text-warning fw-bold">5%</span></li>
                            </ul>
                        </div>
                    </div>

                    <div class="col-md-7">
                        <h1 class="display-5 fw-bold">${produto.nome}</h1>
                        <p class="text-muted">${produto.descricao}</p>
                        
                        <hr>
                        
                        <span class="badge text-bg-danger fs-5 mb-3">${valorDesconto}% OFF | BLACK FRIDAY</span>

                        <p class="h6 text-muted mb-0"><del>De R$ ${precoOriginal}</del></p>
                        <p class="h2 text-success fw-bolder">R$ ${precoComDesconto}</p>
                        
                        <p class="text-success fw-bold mt-3">
                            <i class="bi bi-truck"></i> Frete Grátis
                        </p>
                        
                        <div class="alert alert-info py-2 small" role="alert">
                            <i class="bi bi-info-circle"></i> Apenas ${
                              produto.estoque
                            } unidades em estoque!
                        </div>

                        <div class="d-flex align-items-center mb-4" data-produto-id="${
                          produto.id
                        }">
                            <label for="quantidade" class="me-3 fw-bold">Quantidade:</label>
                            <input type="number" id="quantidadeProduto" value="1" min="1" max="${
                              produto.estoque
                            }" class="form-control me-3" style="width: 80px;">
                        </div>

                        <button class="btn btn-lg btn-danger w-100" onclick="adicionarAoCarrinho(${
                          produto.id
                        }, true, false)">
                            <i class="bi bi-lightning-fill"></i> COMPRAR AGORA
                        </button>
                        <button class="btn btn-lg btn-outline-dark w-100 mt-2" onclick="adicionarAoCarrinho(${
                          produto.id
                        }, true, true)">
                            <i class="bi bi-cart-plus"></i> Adicionar ao Carrinho
                        </button>
                    </div>
                </div>
            `;
      }

      // Volta para a lista principal (atualizado para usar alternarVista)
      function voltarParaLista() {
        alternarVista("vistaLista");
      }

      // Adiciona ao Carrinho (mantido)
      function adicionarAoCarrinho(
        produtoId,
        isFromDetails = false,
        shouldStayOnDetails = false
      ) {
        const produto = produtos.find((p) => p.id === produtoId);
        if (!produto) return;

        let quantidade = 1;
        if (isFromDetails) {
          const inputQuant = document.getElementById("quantidadeProduto");
          quantidade = parseInt(inputQuant ? inputQuant.value : 1);
        }

        if (quantidade < 1) quantidade = 1;

        const precoFinal = calcularPrecoFinal(produto.preco, produto.desconto);
        const itemExistente = carrinho.find((item) => item.id === produtoId);

        if (itemExistente) {
          itemExistente.quantidade += quantidade;
        } else {
          carrinho.push({
            ...produto,
            precoFinal: precoFinal,
            quantidade: quantidade,
          });
        }

        atualizarCarrinho();

        const modalBody = document.querySelector("#carrinhoModal .modal-body");
        const mensagem = document.createElement("div");
        mensagem.className =
          "alert alert-info alert-dismissible fade show mb-2";
        mensagem.role = "alert";
        mensagem.innerHTML = `Adicionado ${quantidade}x de <strong>${produto.nome}</strong> ao carrinho.`;
        mensagem.innerHTML +=
          '<button type="button" class="btn-close" data-bs-dismiss="alert" aria-label="Close"></button>';

        document
          .querySelectorAll("#carrinhoModal .alert")
          .forEach((a) => a.remove());
        modalBody.prepend(mensagem);

        setTimeout(() => {
          const alertElement = document.querySelector("#carrinhoModal .alert");
          if (alertElement) alertElement.remove();
        }, 3000);

        if (isFromDetails) {
          if (!shouldStayOnDetails) {
            const carrinhoModal = new bootstrap.Modal(
              document.getElementById("carrinhoModal")
            );
            carrinhoModal.show();
          } else {
            const inputQuant = document.getElementById("quantidadeProduto");
            if (inputQuant) inputQuant.value = 1;
          }
        }
      }

      // Atualiza a visualização do carrinho e o total (mantido)
      function atualizarCarrinho() {
        const itensCarrinho = document.getElementById("itensCarrinho");
        const contadorCarrinho = document.getElementById("contadorCarrinho");
        const totalCarrinho = document.getElementById("totalCarrinho");

        let total = 0;
        let totalItens = 0;

        itensCarrinho.innerHTML = carrinho
          .map((item) => {
            const subtotal = item.precoFinal * item.quantidade;
            total += subtotal;
            totalItens += item.quantidade;

            return `
                    <li class="list-group-item d-flex justify-content-between align-items-center">
                        <div>
                            ${item.nome} (${item.quantidade}x)
                            <span class="text-muted small d-block">R$ ${formatarMoeda(
                              item.precoFinal
                            )} cada</span>
                        </div>
                        <div>
                            R$ ${formatarMoeda(subtotal)}
                            <button class="btn btn-sm btn-danger ms-2" onclick="removerDoCarrinho(${
                              item.id
                            })">
                                &times;
                            </button>
                        </div>
                    </li>
                `;
          })
          .join("");

        contadorCarrinho.textContent = totalItens;
        totalCarrinho.textContent = formatarMoeda(total);
      }

      // Remove um item do carrinho (mantido)
      function removerDoCarrinho(produtoId) {
        const itemIndex = carrinho.findIndex((item) => item.id === produtoId);
        if (itemIndex > -1) {
          carrinho[itemIndex].quantidade--;
          if (carrinho[itemIndex].quantidade === 0) {
            carrinho.splice(itemIndex, 1);
          }
        }
        atualizarCarrinho();
      }

      // Função para simular pagamento concluído e limpar carrinho (mantido)
      function limparCarrinho() {
        carrinho = [];
        atualizarCarrinho();
        const sucesso = document.createElement("div");
        sucesso.className = "alert alert-success text-center mb-0 fixed-top";
        sucesso.role = "alert";
        sucesso.innerHTML =
          "<strong>Parabéns!</strong> Seu pedido foi concluído com sucesso. A Loja do Tio Zé agradece!";
        document.body.prepend(sucesso);
        setTimeout(() => {
          sucesso.remove();
        }, 5000);
        alternarVista("vistaLista"); // Volta para a lista
      }

      // Listener para o botão Finalizar Compra (mantido)
      document
        .getElementById("finalizarCompra")
        .addEventListener("click", function () {
          if (carrinho.length === 0) {
            const erro = document.createElement("div");
            erro.className = "alert alert-warning text-center fixed-top";
            erro.role = "alert";
            erro.innerHTML =
              "<strong>Seu carrinho está vazio!</strong> Adicione produtos antes de finalizar a compra.";
            document.body.prepend(erro);
            setTimeout(() => {
              erro.remove();
            }, 3000);
            return;
          }

          const carrinhoModal = bootstrap.Modal.getInstance(
            document.getElementById("carrinhoModal")
          );
          if (carrinhoModal) {
            carrinhoModal.hide();
          }

          const totalTexto =
            document.getElementById("totalCarrinho").textContent;
          const totalValor = parseFloat(totalTexto.replace(",", "."));

          document.getElementById("totalPagamento").textContent =
            formatarMoeda(totalValor);

          const pixData = `LojaDoTioZe.PIX.Total=${totalValor.toFixed(
            2
          )}.ID_Compra=${Date.now()}`;
          const qrContainer = document.getElementById("qrcodeContainer");
          qrContainer.innerHTML = "";

          if (typeof QRCode !== "undefined") {
            new QRCode(qrContainer, {
              text: pixData,
              width: 200,
              height: 200,
              colorDark: "#000000",
              colorLight: "#ffffff",
              correctLevel: QRCode.CorrectLevel.H,
            });
          } else {
            qrContainer.innerHTML =
              '<p class="text-danger">Erro: Gerador de QR Code indisponível.</p>';
          }

          const pagamentoModal = new bootstrap.Modal(
            document.getElementById("pagamentoModal")
          );
          pagamentoModal.show();
        });

      // Inicialização do Mapa Leaflet (mantido)
      function initMap() {
        var map = L.map("map").setView([-30.00013, -51.201063], 14);

        L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
          maxZoom: 19,
          attribution:
            '&copy; <a href="http://www.openstreetmap.org/copyright">OpenStreetMap</a>',
        }).addTo(map);

        L.circle([-30.00013, -51.201063], {
          color: "red",
          fillColor: "#f03",
          fillOpacity: 0.5,
          radius: 200,
        })
          .addTo(map)
          .bindPopup("Localização da Loja do Tio Zé (Simulada)")
          .openPopup();
      }

      // Inicializa a aplicação
      document.addEventListener("DOMContentLoaded", () => {
        renderizarProdutos();
        atualizarCarrinho();
        initMap(); // Inicializa o mapa
        alternarVista("vistaLista"); // Garante que a vista inicial é a lista
      });