window.WINTHOR_SCHEDULE_DATA = {
  "meta": {
    "title": "Portal de Implantação — TOTVS Linha WinThor",
    "subtitle": "Cronograma Interativo, Matriz de Responsabilidades e Central de Tutoriais",
    "totalDays": 313,
    "totalPhases": 17,
    "totalTasks": 653,
    "version": "1.0"
  },
  "phases": [
    {
      "number": 1,
      "id": "preparacao-ambiente",
      "title": "Preparação de Ambiente",
      "responsible": "TOTVS",
      "durationLabel": "15 dias",
      "durationDays": 15,
      "summary": "Provisionamento de servidor, banco de dados Oracle, licenciamento e acessos ao ambiente WinThor. Prazo e responsabilidade TOTVS válidos para ambiente T-Cloud TOTVS; para ambientes externos, consultar prazo com o fornecedor responsável.",
      "objective": "Garantir a disponibilidade técnica completa da infraestrutura (servidor de aplicação, banco de dados Oracle, licenças e acessos) antes do início das atividades de implantação. Observação: o prazo médio (15 dias) e a responsabilidade da TOTVS aplicam-se quando o ambiente é o T-Cloud da TOTVS. Para ambientes que não serão preparados pela TOTVS, o prazo deve ser consultado diretamente com o fornecedor responsável pela preparação do ambiente.",
      "tasks": [
        {
          "id": "e1-t1",
          "group": "INFRAESTRUTURA E AMBIENTE",
          "routine": "",
          "title": "Preparação e disponibilização do ambiente WinThor",
          "description": "Provisionamento do ambiente e liberação de licenças pela equipe TOTVS após assinatura do contrato. Observação: o prazo médio (15 dias) e a responsabilidade da TOTVS aplicam-se quando o ambiente é o T-Cloud da TOTVS. Para ambientes que não serão preparados pela TOTVS, o prazo deve ser consultado diretamente com o fornecedor responsável pela preparação do ambiente.",
          "responsible": "TOTVS",
          "videos": []
        },
        {
          "id": "e1-t2",
          "group": "INFRAESTRUTURA E AMBIENTE",
          "routine": "",
          "title": "Reunião de entrega e validação do primeiro acesso",
          "description": "Agendamento com o cliente para entrega formal do ambiente e acompanhamento do primeiro acesso ao sistema. Observação: o prazo médio (15 dias) e a responsabilidade da TOTVS aplicam-se quando o ambiente é o T-Cloud da TOTVS. Para ambientes que não serão preparados pela TOTVS, o prazo deve ser consultado diretamente com o fornecedor responsável pela preparação do ambiente.",
          "responsible": "TOTVS / CLIENTE",
          "videos": []
        }
      ],
      "startDay": 0,
      "endDay": 15
    },
    {
      "number": 2,
      "id": "envio-xmls",
      "title": "Envio de XMLs",
      "responsible": "CLIENTE",
      "durationLabel": "15 dias",
      "durationDays": 15,
      "summary": "Envio dos arquivos XML fiscais (NF-e / NFC-e / CT-e) pelo cliente para análise de cenários tributários e preparação das parametrizações fiscais do WinThor.",
      "objective": "Coletar amostras reais das operações fiscais do cliente para garantir aderência tributária na parametrização do ERP WinThor.",
      "tasks": [
        {
          "id": "e2-t1",
          "group": "DOCUMENTAÇÃO FISCAL",
          "routine": "",
          "title": "Coleta e envio dos arquivos XML de entrada e saída",
          "description": "Separação dos XMLs representativos das operações fiscais da empresa e envio à equipe TOTVS.",
          "responsible": "CLIENTE",
          "videos": []
        },
        {
          "id": "e2-t2",
          "group": "DOCUMENTAÇÃO FISCAL",
          "routine": "",
          "title": "Validação inicial dos cenários fiscais",
          "description": "Conferência dos CFOPs, CSTs, NCMs e particularidades tributárias identificadas nos XMLs.",
          "responsible": "TOTVS / CLIENTE",
          "videos": []
        }
      ],
      "startDay": 15,
      "endDay": 30
    },
    {
      "number": 3,
      "id": "kickoff",
      "title": "KICKOFF",
      "responsible": "TOTVS / CLIENTE",
      "durationLabel": "1 dia",
      "durationDays": 1,
      "summary": "Reunião inicial de alinhamento entre TOTVS e Cliente para apresentação das equipes, validação do escopo, cronograma e matriz de responsabilidades.",
      "objective": "O Kick-off é a reunião oficial de abertura do projeto de implantação do WinThor. Alinha expectativas, apresenta os times envolvidos, valida o escopo contratado e estabelece as regras de governança e comunicação até o Go-Live.",
      "tasks": [
        {
          "id": "e3-t1",
          "group": "PAUTA DO KICK-OFF",
          "routine": "",
          "title": "Apresentação das Equipes",
          "description": "Apresentação do Gerente de Projeto / Consultores da TOTVS e dos Key Users (usuários-chave) e patrocinadores do Cliente.",
          "responsible": "TOTVS / CLIENTE",
          "videos": []
        },
        {
          "id": "e3-t2",
          "group": "PAUTA DO KICK-OFF",
          "routine": "",
          "title": "Validação do Escopo",
          "description": "Revisão dos módulos, rotinas e integrações contratadas do sistema WinThor.",
          "responsible": "TOTVS / CLIENTE",
          "videos": []
        },
        {
          "id": "e3-t3",
          "group": "PAUTA DO KICK-OFF",
          "routine": "",
          "title": "Alinhamento do Cronograma",
          "description": "Apresentação e validação das 13 etapas do projeto, prazos médios esperados e marcos principais.",
          "responsible": "TOTVS / CLIENTE",
          "videos": []
        },
        {
          "id": "e3-t4",
          "group": "PAUTA DO KICK-OFF",
          "routine": "",
          "title": "Matriz de Responsabilidades",
          "description": "Definição clara do que é responsabilidade da TOTVS e do que é responsabilidade do Cliente em cada fase (incluindo replicação de parametrização e treinamentos).",
          "responsible": "TOTVS / CLIENTE",
          "videos": []
        },
        {
          "id": "e3-t5",
          "group": "PAUTA DO KICK-OFF",
          "routine": "",
          "title": "Pré-requisitos e Infraestrutura",
          "description": "Confirmação da disponibilidade de ambiente, acessos remotos, envio de XMLs e saneamento de cadastros.",
          "responsible": "CLIENTE",
          "videos": []
        },
        {
          "id": "e3-t6",
          "group": "PAUTA DO KICK-OFF",
          "routine": "",
          "title": "Comunicação e Governança",
          "description": "Definição dos canais oficiais de contato, ritos de acompanhamento semanal e fluxo de abertura/tratativa de chamados.",
          "responsible": "TOTVS / CLIENTE",
          "videos": []
        },
        {
          "id": "e3-t7",
          "group": "PAUTA DO KICK-OFF",
          "routine": "",
          "title": "Registro da Ata de Kick-off",
          "description": "Formalização dos combinados, próximos passos e datas das próximas agendas.",
          "responsible": "TOTVS",
          "videos": []
        }
      ],
      "startDay": 30,
      "endDay": 31
    },
    {
      "number": 4,
      "id": "parametrizacao",
      "title": "Parametrização",
      "responsible": "TOTVS / CLIENTE",
      "durationLabel": "5 dias",
      "durationDays": 5,
      "summary": "Treinamento prático de parametrização com preenchimento dos cadastros básicos, configurações gerais, logística, comercial, financeiro, tributação e migração.",
      "objective": "Capacitar os usuários-chave e configurar os cadastros estruturais do sistema WinThor conforme as regras de negócio da empresa. Observação: anular rotinas que não se aplicam à operação.",
      "tasks": [
        {
          "id": "e4-t1",
          "group": "CONFIGURAÇÕES E PARÂMETROS",
          "routine": "535",
          "title": "Cadastrar Filial",
          "description": "",
          "responsible": "CLIENTE",
          "videos": [
            {
              "title": "535 - Cadastrar Filiais",
              "url": "https://www.youtube.com/watch?v=8FCBhmB4m7w&list=PLXa8l0dq5zRmer_tpTtBkI7pJD5ZwbFT_"
            }
          ]
        },
        {
          "id": "e4-t2",
          "group": "CONFIGURAÇÕES E PARÂMETROS",
          "routine": "532",
          "title": "Cadastrar Parâmetros Gerais do Sistema",
          "description": "",
          "responsible": "CLIENTE",
          "videos": [
            {
              "title": "532 - Cadastrar Parâmetro do Sistema",
              "url": "https://www.youtube.com/watch?v=XkDqYcbJSdk&list=PLXa8l0dq5zRmer_tpTtBkI7pJD5ZwbFT_"
            }
          ]
        },
        {
          "id": "e4-t3",
          "group": "CONFIGURAÇÕES E PARÂMETROS",
          "routine": "528",
          "title": "Cadastrar setores / usuários",
          "description": "",
          "responsible": "CLIENTE",
          "videos": [
            {
              "title": "528 - Cadastrar Func/Setor - Parte I",
              "url": "https://www.youtube.com/watch?v=3uj56rG2YTk&list=PLXa8l0dq5zRmer_tpTtBkI7pJD5ZwbFT_"
            },
            {
              "title": "528 - Cadastrar Func/Setor - Parte II",
              "url": "https://www.youtube.com/watch?v=1fYnrnq0hC0&list=PLXa8l0dq5zRmer_tpTtBkI7pJD5ZwbFT_"
            },
            {
              "title": "528 - Cadastrar Func/Setor - Parte III",
              "url": "https://www.youtube.com/watch?v=gDA4mjp93pU&list=PLXa8l0dq5zRmer_tpTtBkI7pJD5ZwbFT_"
            },
            {
              "title": "Cadastrar Perfil de Operação, Setores e Usuários 1775 e 528",
              "url": "https://www.youtube.com/watch?v=WxmmjfB5TQA&list=PLXa8l0dq5zRn9hMgPmB4AVWKBpGSxXpKN"
            }
          ]
        },
        {
          "id": "e4-t4",
          "group": "CONFIGURAÇÕES E PARÂMETROS",
          "routine": "530",
          "title": "Permitir acesso à rotina",
          "description": "",
          "responsible": "CLIENTE",
          "videos": [
            {
              "title": "530 - Permitir Acesso a Rotina - Parte I",
              "url": "https://www.youtube.com/watch?v=mr1ePm1ehMM&list=PLXa8l0dq5zRmer_tpTtBkI7pJD5ZwbFT_"
            },
            {
              "title": "530 - Permitir Acesso a Rotina - Parte II",
              "url": "https://www.youtube.com/watch?v=evIuvjfzCvo&list=PLXa8l0dq5zRmer_tpTtBkI7pJD5ZwbFT_"
            }
          ]
        },
        {
          "id": "e4-t5",
          "group": "CONFIGURAÇÕES E PARÂMETROS",
          "routine": "131",
          "title": "Permitir acesso à dados",
          "description": "",
          "responsible": "CLIENTE",
          "videos": [
            {
              "title": "131 - Permitir Acesso a Dados",
              "url": "https://www.youtube.com/watch?v=ou2RBWTghTY&list=PLXa8l0dq5zRmer_tpTtBkI7pJD5ZwbFT_"
            }
          ]
        },
        {
          "id": "e4-t6",
          "group": "CONFIGURAÇÕES E PARÂMETROS",
          "routine": "579",
          "title": "Atualizar Versão WinThor",
          "description": "",
          "responsible": "CLIENTE",
          "videos": []
        },
        {
          "id": "e4-t7",
          "group": "CONFIGURAÇÕES E PARÂMETROS",
          "routine": "560",
          "title": "Atualizar Banco de Dados",
          "description": "",
          "responsible": "CLIENTE",
          "videos": [
            {
              "title": "560 - Atualizar Banco de Dados",
              "url": "https://www.youtube.com/watch?v=EgKVkxCZyeo&list=PLXa8l0dq5zRmer_tpTtBkI7pJD5ZwbFT_"
            }
          ]
        },
        {
          "id": "e4-t8",
          "group": "CONFIGURAÇÕES E PARÂMETROS",
          "routine": "500",
          "title": "Atualizar Procedures Gerais",
          "description": "",
          "responsible": "CLIENTE",
          "videos": [
            {
              "title": "500 - Atualizar Procedure",
              "url": "https://www.youtube.com/watch?v=C7n66ajsuMA&list=PLXa8l0dq5zRmer_tpTtBkI7pJD5ZwbFT_"
            }
          ]
        },
        {
          "id": "e4-t9",
          "group": "CONFIGURAÇÕES E PARÂMETROS",
          "routine": "300",
          "title": "Atualizar Funções de Venda",
          "description": "",
          "responsible": "CLIENTE",
          "videos": [
            {
              "title": "300 - Atualizar Funções de Venda",
              "url": "https://www.youtube.com/watch?v=rstYwJga4YE&list=PLXa8l0dq5zRmer_tpTtBkI7pJD5ZwbFT_"
            }
          ]
        },
        {
          "id": "e4-t10",
          "group": "CONFIGURAÇÕES E PARÂMETROS",
          "routine": "1400",
          "title": "Atualizações de Procedures Venda",
          "description": "",
          "responsible": "CLIENTE",
          "videos": [
            {
              "title": "1400 - Atualizar Procedures",
              "url": "https://www.youtube.com/watch?v=78PswiNUCvM&list=PLXa8l0dq5zRmer_tpTtBkI7pJD5ZwbFT_"
            }
          ]
        },
        {
          "id": "e4-t11",
          "group": "CONFIGURAÇÕES E PARÂMETROS",
          "routine": "2016",
          "title": "Cadastrar Operadores e Fiscais de Caixa",
          "description": "",
          "responsible": "CLIENTE",
          "videos": [
            {
              "title": "Pc Sistemas by TOTVS - ABAD 2016 3° Dia",
              "url": "https://www.youtube.com/watch?v=KFcxDLyaISo"
            }
          ]
        },
        {
          "id": "e4-t12",
          "group": "CONFIGURAÇÕES E PARÂMETROS",
          "routine": "1460",
          "title": "Atualizar Pré-Cadastro de NF-e",
          "description": "",
          "responsible": "CLIENTE",
          "videos": [
            {
              "title": "1460 - Pré-Cadastro de NF-e",
              "url": "https://www.youtube.com/watch?v=5GgPW0UeZ7I&list=PLXa8l0dq5zRmer_tpTtBkI7pJD5ZwbFT_"
            }
          ]
        },
        {
          "id": "e4-t13",
          "group": "CONFIGURAÇÕES E PARÂMETROS",
          "routine": "2300",
          "title": "Atualizações Informações Módulo Medicamento",
          "description": "",
          "responsible": "CLIENTE",
          "videos": []
        },
        {
          "id": "e4-t14",
          "group": "LOGÍSTICA",
          "routine": "520",
          "title": "Cadastrar Rotas de Entrega",
          "description": "",
          "responsible": "CLIENTE",
          "videos": [
            {
              "title": "520 - Cadastrar Rotas de Entrega",
              "url": "https://www.youtube.com/watch?v=BP58WgVe7rg&list=PLXa8l0dq5zRmer_tpTtBkI7pJD5ZwbFT_"
            }
          ]
        },
        {
          "id": "e4-t15",
          "group": "LOGÍSTICA",
          "routine": "572",
          "title": "Sequência de entrega das praças",
          "description": "",
          "responsible": "CLIENTE",
          "videos": [
            {
              "title": "572 - Cadastrar Praças",
              "url": "https://www.youtube.com/watch?v=Ux5-D3mIQQE&list=PLXa8l0dq5zRmer_tpTtBkI7pJD5ZwbFT_"
            }
          ]
        },
        {
          "id": "e4-t16",
          "group": "LOGÍSTICA",
          "routine": "518",
          "title": "Cadastrar Motivo de Devolução",
          "description": "",
          "responsible": "CLIENTE",
          "videos": [
            {
              "title": "518 - Cadastrar Motivo de Devolução",
              "url": "https://www.youtube.com/watch?v=xSAFxe5u1O0&list=PLXa8l0dq5zRmer_tpTtBkI7pJD5ZwbFT_"
            },
            {
              "title": "Cadastro de Motivos - Rotina 518",
              "url": "https://www.youtube.com/watch?v=fQPD7X4eBRU&list=PLXa8l0dq5zRn9hMgPmB4AVWKBpGSxXpKN"
            },
            {
              "title": "Cadastro de Endereços de Avaria por Motivo WMS - 518 - 1702",
              "url": "https://www.youtube.com/watch?v=vFe3CEPaHw4&list=PLXa8l0dq5zRn9hMgPmB4AVWKBpGSxXpKN"
            },
            {
              "title": "Cadastro de Endereços de Avaria por Motivo WMS - 518 - 1702",
              "url": "https://www.youtube.com/watch?v=LaJHdp4Qq04&list=PLXa8l0dq5zRn9hMgPmB4AVWKBpGSxXpKN"
            }
          ]
        },
        {
          "id": "e4-t17",
          "group": "LOGÍSTICA",
          "routine": "521",
          "title": "Cadastrar Veículos",
          "description": "",
          "responsible": "CLIENTE",
          "videos": [
            {
              "title": "521 - Cadastrar Veículos",
              "url": "https://www.youtube.com/watch?v=0hJdYEy2x60&list=PLXa8l0dq5zRmer_tpTtBkI7pJD5ZwbFT_"
            }
          ]
        },
        {
          "id": "e4-t18",
          "group": "LOGÍSTICA",
          "routine": "381",
          "title": "Cadastrar Endereço de Entrega (PCVAR)",
          "description": "",
          "responsible": "CLIENTE",
          "videos": [
            {
              "title": "381 - Autorizar Limite de Crédito",
              "url": "https://www.youtube.com/watch?v=PgU2hkTvvm8"
            }
          ]
        },
        {
          "id": "e4-t19",
          "group": "COMERCIAL",
          "routine": "513",
          "title": "Cadastrar Departamentos",
          "description": "",
          "responsible": "CLIENTE",
          "videos": [
            {
              "title": "513 - Cadastrar Departamentos",
              "url": "https://www.youtube.com/watch?v=NBWxqDiLImE&list=PLXa8l0dq5zRmer_tpTtBkI7pJD5ZwbFT_"
            }
          ]
        },
        {
          "id": "e4-t20",
          "group": "COMERCIAL",
          "routine": "571",
          "title": "Cadastrar as Seções de cada Departamento",
          "description": "",
          "responsible": "CLIENTE",
          "videos": [
            {
              "title": "571-Cadastrar Seções de cada Departamento",
              "url": "https://www.youtube.com/watch?v=MxaP2UsFytw&list=PLXa8l0dq5zRmer_tpTtBkI7pJD5ZwbFT_"
            }
          ]
        },
        {
          "id": "e4-t21",
          "group": "COMERCIAL",
          "routine": "549",
          "title": "Cadastrar Categoria",
          "description": "",
          "responsible": "CLIENTE",
          "videos": [
            {
              "title": "549 - Cadastrar Categoria",
              "url": "https://www.youtube.com/watch?v=BW84iIcAnx4&list=PLXa8l0dq5zRmer_tpTtBkI7pJD5ZwbFT_"
            }
          ]
        },
        {
          "id": "e4-t22",
          "group": "COMERCIAL",
          "routine": "569",
          "title": "Cadastrar Subcategoria",
          "description": "",
          "responsible": "CLIENTE",
          "videos": [
            {
              "title": "569 - Cadastrar Subcategoria",
              "url": "https://www.youtube.com/watch?v=YPoQ3MYtta0&list=PLXa8l0dq5zRmer_tpTtBkI7pJD5ZwbFT_"
            }
          ]
        },
        {
          "id": "e4-t23",
          "group": "COMERCIAL",
          "routine": "512",
          "title": "Cadastrar Ramos de Atividade",
          "description": "",
          "responsible": "CLIENTE",
          "videos": [
            {
              "title": "512 - Cadastrar Ramos de Atividade",
              "url": "https://www.youtube.com/watch?v=287r_ebavMU&list=PLXa8l0dq5zRmer_tpTtBkI7pJD5ZwbFT_"
            }
          ]
        },
        {
          "id": "e4-t24",
          "group": "COMERCIAL",
          "routine": "555",
          "title": "Cadastrar Distribuição",
          "description": "",
          "responsible": "CLIENTE",
          "videos": [
            {
              "title": "555 - Cadastrar Distribuição",
              "url": "https://www.youtube.com/watch?v=Dfu96flhl_s&list=PLXa8l0dq5zRmer_tpTtBkI7pJD5ZwbFT_"
            }
          ]
        },
        {
          "id": "e4-t25",
          "group": "COMERCIAL",
          "routine": "516",
          "title": "Cadastrar Supervisores de Venda",
          "description": "",
          "responsible": "CLIENTE",
          "videos": [
            {
              "title": "516 - Cadastrar Supervisores de Venda",
              "url": "https://www.youtube.com/watch?v=9XYVOWPxZt8&list=PLXa8l0dq5zRmer_tpTtBkI7pJD5ZwbFT_"
            }
          ]
        },
        {
          "id": "e4-t26",
          "group": "COMERCIAL",
          "routine": "517",
          "title": "Cadastrar Vendedores (RCA)",
          "description": "",
          "responsible": "CLIENTE",
          "videos": [
            {
              "title": "517 - Cadastrar Vendedores (RCA)",
              "url": "https://www.youtube.com/watch?v=v6Xzadq-cxg&list=PLXa8l0dq5zRmer_tpTtBkI7pJD5ZwbFT_"
            }
          ]
        },
        {
          "id": "e4-t27",
          "group": "COMERCIAL",
          "routine": "517",
          "title": "Cadastrar Comissão Fixa",
          "description": "",
          "responsible": "CLIENTE",
          "videos": [
            {
              "title": "517 - Cadastrar Vendedores (RCA)",
              "url": "https://www.youtube.com/watch?v=v6Xzadq-cxg&list=PLXa8l0dq5zRmer_tpTtBkI7pJD5ZwbFT_"
            }
          ]
        },
        {
          "id": "e4-t28",
          "group": "COMERCIAL",
          "routine": "517",
          "title": "Vincular RCA e Distribuição",
          "description": "",
          "responsible": "CLIENTE",
          "videos": [
            {
              "title": "517 - Cadastrar Vendedores (RCA)",
              "url": "https://www.youtube.com/watch?v=v6Xzadq-cxg&list=PLXa8l0dq5zRmer_tpTtBkI7pJD5ZwbFT_"
            }
          ]
        },
        {
          "id": "e4-t29",
          "group": "COMERCIAL",
          "routine": "523",
          "title": "Cadastrar Planos de Pagamentos",
          "description": "",
          "responsible": "CLIENTE",
          "videos": [
            {
              "title": "523 - Cadastrar Planos Pgtos - Parte I",
              "url": "https://www.youtube.com/watch?v=K81bE_q1K88&list=PLXa8l0dq5zRmer_tpTtBkI7pJD5ZwbFT_"
            },
            {
              "title": "523 - Cadastrar Planos Pgtos - Parte II",
              "url": "https://www.youtube.com/watch?v=Qc2BjDJOKwA&list=PLXa8l0dq5zRmer_tpTtBkI7pJD5ZwbFT_"
            },
            {
              "title": "523 - Desconto por Plano de Pagamento",
              "url": "https://www.youtube.com/watch?v=8iSwopmSHuw&list=PLXa8l0dq5zRn1y67NWRdKSMCCllm7Dh37"
            }
          ]
        },
        {
          "id": "e4-t30",
          "group": "COMERCIAL",
          "routine": "256",
          "title": "Cadastrar Parcelas de Pagamento para Fornecedor",
          "description": "",
          "responsible": "CLIENTE",
          "videos": [
            {
              "title": "256 - Cadastrar Parcelas de Pagamento",
              "url": "https://www.youtube.com/watch?v=0s6hKbG0etU&list=PLXa8l0dq5zRmer_tpTtBkI7pJD5ZwbFT_"
            }
          ]
        },
        {
          "id": "e4-t31",
          "group": "COMERCIAL",
          "routine": "519",
          "title": "Cadastrar Regiões de Venda",
          "description": "",
          "responsible": "CLIENTE",
          "videos": [
            {
              "title": "519 - Cadastrar Regiões de Venda",
              "url": "https://www.youtube.com/watch?v=laXcJug-wYQ&list=PLXa8l0dq5zRmer_tpTtBkI7pJD5ZwbFT_"
            }
          ]
        },
        {
          "id": "e4-t32",
          "group": "COMERCIAL",
          "routine": "202",
          "title": "Cadastrar Rede de Fornecedor (Grupo Econômico)",
          "description": "",
          "responsible": "CLIENTE",
          "videos": [
            {
              "title": "202 - Cadastrar Fornec/Transp  - Parte I",
              "url": "https://www.youtube.com/watch?v=bEMv0AovOEI&list=PLXa8l0dq5zRmer_tpTtBkI7pJD5ZwbFT_"
            },
            {
              "title": "202 - Cadastrar Fornec/Transp  - Parte II",
              "url": "https://www.youtube.com/watch?v=b-OBXZyGBcM&list=PLXa8l0dq5zRmer_tpTtBkI7pJD5ZwbFT_"
            }
          ]
        },
        {
          "id": "e4-t33",
          "group": "COMERCIAL",
          "routine": "202",
          "title": "Cadastrar Transportadora",
          "description": "",
          "responsible": "CLIENTE",
          "videos": [
            {
              "title": "202 - Cadastrar Fornec/Transp  - Parte I",
              "url": "https://www.youtube.com/watch?v=bEMv0AovOEI&list=PLXa8l0dq5zRmer_tpTtBkI7pJD5ZwbFT_"
            },
            {
              "title": "202 - Cadastrar Fornec/Transp  - Parte II",
              "url": "https://www.youtube.com/watch?v=b-OBXZyGBcM&list=PLXa8l0dq5zRmer_tpTtBkI7pJD5ZwbFT_"
            }
          ]
        },
        {
          "id": "e4-t34",
          "group": "COMERCIAL",
          "routine": "202",
          "title": "Vincular Fornecedor e Distribuição",
          "description": "",
          "responsible": "CLIENTE",
          "videos": [
            {
              "title": "202 - Cadastrar Fornec/Transp  - Parte I",
              "url": "https://www.youtube.com/watch?v=bEMv0AovOEI&list=PLXa8l0dq5zRmer_tpTtBkI7pJD5ZwbFT_"
            },
            {
              "title": "202 - Cadastrar Fornec/Transp  - Parte II",
              "url": "https://www.youtube.com/watch?v=b-OBXZyGBcM&list=PLXa8l0dq5zRmer_tpTtBkI7pJD5ZwbFT_"
            }
          ]
        },
        {
          "id": "e4-t35",
          "group": "COMERCIAL",
          "routine": "204",
          "title": "Cadastrar Unidades",
          "description": "",
          "responsible": "CLIENTE",
          "videos": [
            {
              "title": "204 - Cadastrar Unidades",
              "url": "https://www.youtube.com/watch?v=dNlVnrPRvjA&list=PLXa8l0dq5zRmer_tpTtBkI7pJD5ZwbFT_"
            }
          ]
        },
        {
          "id": "e4-t36",
          "group": "COMERCIAL",
          "routine": "203",
          "title": "Cadastrar Parâmetros Comerciais do Produto",
          "description": "",
          "responsible": "CLIENTE",
          "videos": [
            {
              "title": "203 - Cadastrar Produto - Parte I",
              "url": "https://www.youtube.com/watch?v=6xUHZHVvl0w&list=PLXa8l0dq5zRmer_tpTtBkI7pJD5ZwbFT_"
            },
            {
              "title": "203 - Cadastrar Produto - Parte II",
              "url": "https://www.youtube.com/watch?v=PDHpreljAnc&list=PLXa8l0dq5zRmer_tpTtBkI7pJD5ZwbFT_"
            },
            {
              "title": "203 - Cadastrar Produto - Parte III",
              "url": "https://www.youtube.com/watch?v=pDWhgsM8psg&list=PLXa8l0dq5zRmer_tpTtBkI7pJD5ZwbFT_"
            },
            {
              "title": "203 - Cadastrar Produto - Parte IV",
              "url": "https://www.youtube.com/watch?v=RAVRD94UYv0&list=PLXa8l0dq5zRmer_tpTtBkI7pJD5ZwbFT_"
            }
          ]
        },
        {
          "id": "e4-t37",
          "group": "COMERCIAL",
          "routine": "282",
          "title": "Informar Dados Logísticos do Produto",
          "description": "",
          "responsible": "CLIENTE",
          "videos": [
            {
              "title": "282 -Informar Dados Logísticos do Produto",
              "url": "https://www.youtube.com/watch?v=wb9-D6yYwOs&list=PLXa8l0dq5zRmer_tpTtBkI7pJD5ZwbFT_"
            }
          ]
        },
        {
          "id": "e4-t38",
          "group": "COMERCIAL",
          "routine": "292",
          "title": "Cadastrar Embalagem",
          "description": "",
          "responsible": "CLIENTE",
          "videos": [
            {
              "title": "292 - Cadastrar Embalagem",
              "url": "https://www.youtube.com/watch?v=jqwRpkGaw6E&list=PLXa8l0dq5zRmer_tpTtBkI7pJD5ZwbFT_"
            }
          ]
        },
        {
          "id": "e4-t39",
          "group": "COMERCIAL",
          "routine": "515",
          "title": "Cadastrar Concorrente",
          "description": "",
          "responsible": "CLIENTE",
          "videos": [
            {
              "title": "515 - Cadastrar Concorrente",
              "url": "https://www.youtube.com/watch?v=QVWORijvRy4&list=PLXa8l0dq5zRmer_tpTtBkI7pJD5ZwbFT_"
            }
          ]
        },
        {
          "id": "e4-t40",
          "group": "COMERCIAL",
          "routine": "2034",
          "title": "Cadastrar Classificação Mercadológica (Auto Serv.)",
          "description": "",
          "responsible": "CLIENTE",
          "videos": []
        },
        {
          "id": "e4-t41",
          "group": "COMERCIAL",
          "routine": "2014",
          "title": "Cadastrar Embalagens (Auto Serv.)",
          "description": "",
          "responsible": "CLIENTE",
          "videos": []
        },
        {
          "id": "e4-t42",
          "group": "COMERCIAL",
          "routine": "2053",
          "title": "Cadastrar Informação Nutricional (Auto Serv.)",
          "description": "",
          "responsible": "CLIENTE",
          "videos": []
        },
        {
          "id": "e4-t43",
          "group": "COMERCIAL",
          "routine": "1122",
          "title": "Cadastrar Cesta Básica",
          "description": "",
          "responsible": "CLIENTE",
          "videos": [
            {
              "title": "1122 - Cad Cesta Básica/KIT - Parte I",
              "url": "https://www.youtube.com/watch?v=fue6w-MpsSA&list=PLXa8l0dq5zRmer_tpTtBkI7pJD5ZwbFT_"
            },
            {
              "title": "1122 - Cad Cesta Básica/KIT - Parte II",
              "url": "https://www.youtube.com/watch?v=_XIWSEsNV9Y&list=PLXa8l0dq5zRmer_tpTtBkI7pJD5ZwbFT_"
            },
            {
              "title": "1122 - Cad Cesta Básica/KIT - Parte III",
              "url": "https://www.youtube.com/watch?v=SFIfOxxl5wM&list=PLXa8l0dq5zRmer_tpTtBkI7pJD5ZwbFT_"
            },
            {
              "title": "1122 - Cad Cesta Básica/KIT - Parte IV",
              "url": "https://www.youtube.com/watch?v=gWZ78McqCY4&list=PLXa8l0dq5zRmer_tpTtBkI7pJD5ZwbFT_"
            },
            {
              "title": "1122 - Boi casado",
              "url": "https://www.youtube.com/watch?v=rKD3JwZMVU4&list=PLXa8l0dq5zRmdNRw-zHJO3gzhcRt3km2k"
            }
          ]
        },
        {
          "id": "e4-t44",
          "group": "COMERCIAL",
          "routine": "313",
          "title": "Conferir Lista de Clientes por RCA",
          "description": "",
          "responsible": "CLIENTE",
          "videos": [
            {
              "title": "313 - Conferir Lista de Clientes por RCA",
              "url": "https://www.youtube.com/watch?v=jRuF9g5LI7I&list=PLXa8l0dq5zRmer_tpTtBkI7pJD5ZwbFT_"
            }
          ]
        },
        {
          "id": "e4-t45",
          "group": "COMERCIAL",
          "routine": "2073",
          "title": "Cadastrar Kits (Auto Serv.)",
          "description": "",
          "responsible": "CLIENTE",
          "videos": []
        },
        {
          "id": "e4-t46",
          "group": "COMERCIAL",
          "routine": "559",
          "title": "Cadastrar Linha de Produtos",
          "description": "",
          "responsible": "CLIENTE",
          "videos": [
            {
              "title": "559 - Cadastrar Linha de Produtos",
              "url": "https://www.youtube.com/watch?v=_GGvDsmodIM&list=PLXa8l0dq5zRmer_tpTtBkI7pJD5ZwbFT_"
            }
          ]
        },
        {
          "id": "e4-t47",
          "group": "COMERCIAL",
          "routine": "564",
          "title": "Cadastrar Marcas de Produtos",
          "description": "",
          "responsible": "CLIENTE",
          "videos": [
            {
              "title": "564 - Cadastrar Marcas de Produtos",
              "url": "https://www.youtube.com/watch?v=i332grCi8ow&list=PLXa8l0dq5zRmer_tpTtBkI7pJD5ZwbFT_"
            }
          ]
        },
        {
          "id": "e4-t48",
          "group": "COMERCIAL",
          "routine": "3331",
          "title": "Associar Controle de Venda nos Clientes (Vendas Essencial II)",
          "description": "",
          "responsible": "CLIENTE",
          "videos": []
        },
        {
          "id": "e4-t49",
          "group": "COMERCIAL",
          "routine": "3332",
          "title": "Associar Controle de Venda nos Produtos (Vendas Essencial II)",
          "description": "",
          "responsible": "CLIENTE",
          "videos": []
        },
        {
          "id": "e4-t50",
          "group": "COMERCIAL",
          "routine": "3333",
          "title": "Cadastrar Tipos de Controle de Venda de Produto (Vendas Essencial II)",
          "description": "",
          "responsible": "CLIENTE",
          "videos": []
        },
        {
          "id": "e4-t61",
          "group": "CLIENTE",
          "routine": "302",
          "title": "Cadastrar Clientes",
          "description": "",
          "responsible": "CLIENTE",
          "videos": [
            {
              "title": "302 - Cadastrar Clientes - Parte I",
              "url": "https://www.youtube.com/watch?v=3tl9q0ue7Q4&list=PLXa8l0dq5zRmer_tpTtBkI7pJD5ZwbFT_"
            },
            {
              "title": "302 - Cadastrar Clientes - Parte II",
              "url": "https://www.youtube.com/watch?v=yU3XNvuJgWs&list=PLXa8l0dq5zRmer_tpTtBkI7pJD5ZwbFT_"
            }
          ]
        },
        {
          "id": "e4-t62",
          "group": "CLIENTE",
          "routine": "1203",
          "title": "Extrato de Cliente",
          "description": "",
          "responsible": "CLIENTE",
          "videos": [
            {
              "title": "1203 - Definir Limite de Crédito Cobrança",
              "url": "https://www.youtube.com/watch?v=BwEc1Zsam3Y&list=PLXa8l0dq5zRmer_tpTtBkI7pJD5ZwbFT_"
            }
          ]
        },
        {
          "id": "e4-t63",
          "group": "CLIENTE",
          "routine": "308",
          "title": "Alterações das Condições Comerciais do Cliente",
          "description": "",
          "responsible": "CLIENTE",
          "videos": [
            {
              "title": "308 - Cadastrar Cond Comerciais Cliente",
              "url": "https://www.youtube.com/watch?v=hGK-gM2Ztlo&list=PLXa8l0dq5zRmer_tpTtBkI7pJD5ZwbFT_"
            },
            {
              "title": "308 - Condições Comerciais do Cliente",
              "url": "https://www.youtube.com/watch?v=89Qa9S6tk84&list=PLXa8l0dq5zRn1y67NWRdKSMCCllm7Dh37"
            }
          ]
        },
        {
          "id": "e4-t64",
          "group": "FINANCEIRO",
          "routine": "524",
          "title": "Cadastrar Caixas e Contas Bancárias",
          "description": "",
          "responsible": "CLIENTE",
          "videos": [
            {
              "title": "524 - Cadastrar Caixas e Contas Bancárias",
              "url": "https://www.youtube.com/watch?v=TgIgNRerqpU&list=PLXa8l0dq5zRmer_tpTtBkI7pJD5ZwbFT_"
            }
          ]
        },
        {
          "id": "e4-t65",
          "group": "FINANCEIRO",
          "routine": "525",
          "title": "Cadastrar Ocorrências Bancárias",
          "description": "",
          "responsible": "CLIENTE",
          "videos": [
            {
              "title": "525 - Cadastrar Ocorrências Bancárias",
              "url": "https://www.youtube.com/watch?v=2SPOXSPYj_4&list=PLXa8l0dq5zRmer_tpTtBkI7pJD5ZwbFT_"
            }
          ]
        },
        {
          "id": "e4-t66",
          "group": "FINANCEIRO",
          "routine": "526",
          "title": "Cadastrar Grupo de Conta Gerencial",
          "description": "",
          "responsible": "CLIENTE",
          "videos": [
            {
              "title": "526 - Cadastrar Grupo de Conta Gerencial",
              "url": "https://www.youtube.com/watch?v=m8bQLOQjwdo&list=PLXa8l0dq5zRmer_tpTtBkI7pJD5ZwbFT_"
            }
          ]
        },
        {
          "id": "e4-t67",
          "group": "FINANCEIRO",
          "routine": "570",
          "title": "Cadastrar Conta Gerencial",
          "description": "",
          "responsible": "CLIENTE",
          "videos": [
            {
              "title": "570 - Cadastrar Conta Gerencial",
              "url": "https://www.youtube.com/watch?v=eZre6D1rH4g&list=PLXa8l0dq5zRmer_tpTtBkI7pJD5ZwbFT_"
            }
          ]
        },
        {
          "id": "e4-t68",
          "group": "FINANCEIRO",
          "routine": "527",
          "title": "Cadastrar Moedas - Transitórias",
          "description": "",
          "responsible": "CLIENTE",
          "videos": [
            {
              "title": "527 - Cadastrar Moedas",
              "url": "https://www.youtube.com/watch?v=Skw9rhsTZeA&list=PLXa8l0dq5zRmer_tpTtBkI7pJD5ZwbFT_"
            }
          ]
        },
        {
          "id": "e4-t69",
          "group": "FINANCEIRO",
          "routine": "522",
          "title": "Cadastrar Cobrança",
          "description": "",
          "responsible": "CLIENTE",
          "videos": [
            {
              "title": "522 - Cadastrar Cobrança - Parte I",
              "url": "https://www.youtube.com/watch?v=agkbPKFg2sA&list=PLXa8l0dq5zRmer_tpTtBkI7pJD5ZwbFT_"
            },
            {
              "title": "522 - Cadastrar Cobrança - Parte II",
              "url": "https://www.youtube.com/watch?v=xZ3Ukdf4vGE&list=PLXa8l0dq5zRmer_tpTtBkI7pJD5ZwbFT_"
            },
            {
              "title": "522 - Cadastrar Cobrança - Parte III",
              "url": "https://www.youtube.com/watch?v=N0H7bLW-dKU&list=PLXa8l0dq5zRmer_tpTtBkI7pJD5ZwbFT_"
            },
            {
              "title": "522 - Cadastrar Cobrança - Parte IV",
              "url": "https://www.youtube.com/watch?v=ZlpVgIcVUHc&list=PLXa8l0dq5zRmer_tpTtBkI7pJD5ZwbFT_"
            }
          ]
        },
        {
          "id": "e4-t70",
          "group": "FINANCEIRO",
          "routine": "536",
          "title": "Cadastrar Histórico Padrão",
          "description": "",
          "responsible": "CLIENTE",
          "videos": [
            {
              "title": "536 - Cadastrar Histórico Padrão",
              "url": "https://www.youtube.com/watch?v=prp72Y0-16U&list=PLXa8l0dq5zRmer_tpTtBkI7pJD5ZwbFT_"
            }
          ]
        },
        {
          "id": "e4-t71",
          "group": "FINANCEIRO",
          "routine": "522",
          "title": "Aprovar Cadastro de Cobrança",
          "description": "",
          "responsible": "CLIENTE",
          "videos": [
            {
              "title": "522 - Cadastrar Cobrança - Parte I",
              "url": "https://www.youtube.com/watch?v=agkbPKFg2sA&list=PLXa8l0dq5zRmer_tpTtBkI7pJD5ZwbFT_"
            },
            {
              "title": "522 - Cadastrar Cobrança - Parte II",
              "url": "https://www.youtube.com/watch?v=xZ3Ukdf4vGE&list=PLXa8l0dq5zRmer_tpTtBkI7pJD5ZwbFT_"
            },
            {
              "title": "522 - Cadastrar Cobrança - Parte III",
              "url": "https://www.youtube.com/watch?v=N0H7bLW-dKU&list=PLXa8l0dq5zRmer_tpTtBkI7pJD5ZwbFT_"
            },
            {
              "title": "522 - Cadastrar Cobrança - Parte IV",
              "url": "https://www.youtube.com/watch?v=ZlpVgIcVUHc&list=PLXa8l0dq5zRmer_tpTtBkI7pJD5ZwbFT_"
            }
          ]
        },
        {
          "id": "e4-t72",
          "group": "FINANCEIRO",
          "routine": "2044",
          "title": "Cadastrar Caixa (Auto Serv.)",
          "description": "",
          "responsible": "CLIENTE",
          "videos": [
            {
              "title": "2044 - Cadastrar Caixa",
              "url": "https://www.youtube.com/watch?v=TYrS_ICYVcA&list=PLXa8l0dq5zRmer_tpTtBkI7pJD5ZwbFT_"
            }
          ]
        },
        {
          "id": "e4-t73",
          "group": "FINANCEIRO",
          "routine": "2044",
          "title": "Cadastrar vinculo de região no cadastro do caixa",
          "description": "",
          "responsible": "CLIENTE",
          "videos": [
            {
              "title": "2044 - Cadastrar Caixa",
              "url": "https://www.youtube.com/watch?v=TYrS_ICYVcA&list=PLXa8l0dq5zRmer_tpTtBkI7pJD5ZwbFT_"
            }
          ]
        },
        {
          "id": "e4-t74",
          "group": "FINANCEIRO",
          "routine": "132",
          "title": "Foi configurado o parâmetro 2617 na rotina 132?",
          "description": "",
          "responsible": "CLIENTE",
          "videos": [
            {
              "title": "132 - Parâmetros da presidência",
              "url": "https://www.youtube.com/watch?v=0m6PGZVigeA&list=PLXa8l0dq5zRmer_tpTtBkI7pJD5ZwbFT_"
            },
            {
              "title": "132 - Produção automática por demanda",
              "url": "https://www.youtube.com/watch?v=fDgfRvFTW_0&list=PLXa8l0dq5zRmdNRw-zHJO3gzhcRt3km2k"
            }
          ]
        },
        {
          "id": "e4-t75",
          "group": "FINANCEIRO",
          "routine": "2005",
          "title": "Cadastrar Valor Parâmetro para Sangria (Auto Serv.)",
          "description": "",
          "responsible": "CLIENTE",
          "videos": []
        },
        {
          "id": "e4-t76",
          "group": "FINANCEIRO",
          "routine": "1520",
          "title": "Manter Integração Bancária",
          "description": "",
          "responsible": "CLIENTE",
          "videos": [
            {
              "title": "1520 -Manter dados de integração bancária",
              "url": "https://www.youtube.com/watch?v=fN2BL0MdT_Y&list=PLXa8l0dq5zRmer_tpTtBkI7pJD5ZwbFT_"
            }
          ]
        },
        {
          "id": "e4-t77",
          "group": "FINANCEIRO",
          "routine": "570",
          "title": "Aprovar o Cadastro de Conta Gerencial",
          "description": "",
          "responsible": "CLIENTE",
          "videos": [
            {
              "title": "570 - Cadastrar Conta Gerencial",
              "url": "https://www.youtube.com/watch?v=eZre6D1rH4g&list=PLXa8l0dq5zRmer_tpTtBkI7pJD5ZwbFT_"
            }
          ]
        },
        {
          "id": "e4-t78",
          "group": "FINANCEIRO",
          "routine": "1203",
          "title": "Cadastrar Limite de Crédito",
          "description": "",
          "responsible": "CLIENTE",
          "videos": [
            {
              "title": "1203 - Definir Limite de Crédito Cobrança",
              "url": "https://www.youtube.com/watch?v=BwEc1Zsam3Y&list=PLXa8l0dq5zRmer_tpTtBkI7pJD5ZwbFT_"
            }
          ]
        },
        {
          "id": "e4-t79",
          "group": "FINANCEIRO",
          "routine": "2310",
          "title": "Cadastrar Linha de Prazo (Medicamentos)",
          "description": "",
          "responsible": "CLIENTE",
          "videos": []
        },
        {
          "id": "e4-t80",
          "group": "TRIBUTAÇÃO",
          "routine": "543",
          "title": "Cadastrar Códigos Fiscais",
          "description": "",
          "responsible": "CLIENTE",
          "videos": [
            {
              "title": "543 - Cadastrar Código Fiscal (CFOP)",
              "url": "https://www.youtube.com/watch?v=YK-bEnJ1hzA&list=PLXa8l0dq5zRmer_tpTtBkI7pJD5ZwbFT_"
            }
          ]
        },
        {
          "id": "e4-t81",
          "group": "TRIBUTAÇÃO",
          "routine": "580",
          "title": "Cadastrar NCM",
          "description": "",
          "responsible": "CLIENTE",
          "videos": [
            {
              "title": "580 - Cadastrar NCM",
              "url": "https://www.youtube.com/watch?v=BpCgFKTEEK8&list=PLXa8l0dq5zRmer_tpTtBkI7pJD5ZwbFT_"
            }
          ]
        },
        {
          "id": "e4-t82",
          "group": "TRIBUTAÇÃO",
          "routine": "3328",
          "title": "Cadastrar Tributos por Filial/NCM",
          "description": "",
          "responsible": "CLIENTE",
          "videos": [
            {
              "title": "3328 - Cadastrar Tributos por Filial/NCM",
              "url": "https://www.youtube.com/watch?v=xFZNE2QYC50&list=PLXa8l0dq5zRmer_tpTtBkI7pJD5ZwbFT_"
            }
          ]
        },
        {
          "id": "e4-t83",
          "group": "TRIBUTAÇÃO",
          "routine": "4004",
          "title": "Cadastrar CEST",
          "description": "",
          "responsible": "CLIENTE",
          "videos": [
            {
              "title": "4004 - Cadastrar CEST",
              "url": "https://www.youtube.com/watch?v=ajdi4V44wfc&list=PLXa8l0dq5zRmer_tpTtBkI7pJD5ZwbFT_"
            }
          ]
        },
        {
          "id": "e4-t84",
          "group": "TRIBUTAÇÃO",
          "routine": "514",
          "title": "Cadastrar Figuras Tributárias",
          "description": "",
          "responsible": "CLIENTE",
          "videos": [
            {
              "title": "514 - Cadastrar Tipo  de Trib - Parte I",
              "url": "https://www.youtube.com/watch?v=HbdpDmAjEIA&list=PLXa8l0dq5zRmer_tpTtBkI7pJD5ZwbFT_"
            },
            {
              "title": "514 - Cadastrar Tipo  de Trib - Parte II",
              "url": "https://www.youtube.com/watch?v=gPxrAj_pPjU&list=PLXa8l0dq5zRmer_tpTtBkI7pJD5ZwbFT_"
            },
            {
              "title": "514 - Cadastrar Tipo  de Trib - Parte III",
              "url": "https://www.youtube.com/watch?v=v50SKrdheiE&list=PLXa8l0dq5zRmer_tpTtBkI7pJD5ZwbFT_"
            }
          ]
        },
        {
          "id": "e4-t85",
          "group": "TRIBUTAÇÃO",
          "routine": "4001",
          "title": "Cadastrar Tributação de PIS/COFINS",
          "description": "",
          "responsible": "CLIENTE",
          "videos": [
            {
              "title": "4001 - Cadastrar Tributação de PIS/COFINS",
              "url": "https://www.youtube.com/watch?v=WrANcCcYgfA&list=PLXa8l0dq5zRmer_tpTtBkI7pJD5ZwbFT_"
            }
          ]
        },
        {
          "id": "e4-t86",
          "group": "TRIBUTAÇÃO",
          "routine": "574",
          "title": "Tributar Produtos para Venda por \"Estado\" (UF) e \"Filial\"",
          "description": "",
          "responsible": "CLIENTE",
          "videos": [
            {
              "title": "574 - Cadastrar Tributação nos Produtos",
              "url": "https://www.youtube.com/watch?v=EkNCm6aHzpA&list=PLXa8l0dq5zRmer_tpTtBkI7pJD5ZwbFT_"
            }
          ]
        },
        {
          "id": "e4-t87",
          "group": "TRIBUTAÇÃO",
          "routine": "271",
          "title": "Cadastrar Tributação de Produtos pra Venda",
          "description": "",
          "responsible": "CLIENTE",
          "videos": [
            {
              "title": "271-Cadastrar Tributação de Produtos Venda",
              "url": "https://www.youtube.com/watch?v=XvfX7wHyrfM&list=PLXa8l0dq5zRmer_tpTtBkI7pJD5ZwbFT_"
            }
          ]
        },
        {
          "id": "e4-t88",
          "group": "TRIBUTAÇÃO",
          "routine": "212",
          "title": "Cadastrar Tributação de Entrada",
          "description": "",
          "responsible": "CLIENTE",
          "videos": [
            {
              "title": "212 - Cadastrar Trib. Entrada - Parte I",
              "url": "https://www.youtube.com/watch?v=kE-JJxEeapU&list=PLXa8l0dq5zRmer_tpTtBkI7pJD5ZwbFT_"
            },
            {
              "title": "212 - Cadastrar Trib. Entrada - Parte II",
              "url": "https://www.youtube.com/watch?v=lMhwGCFWgxY&list=PLXa8l0dq5zRmer_tpTtBkI7pJD5ZwbFT_"
            },
            {
              "title": "212 - Cadastrar Trib. Entrada - Parte III",
              "url": "https://www.youtube.com/watch?v=P1TGxDg1-0s&list=PLXa8l0dq5zRmer_tpTtBkI7pJD5ZwbFT_"
            },
            {
              "title": "212 - Cadastrar Trib. Entrada - Parte IV",
              "url": "https://www.youtube.com/watch?v=HvBsIQJMYQo&list=PLXa8l0dq5zRmer_tpTtBkI7pJD5ZwbFT_"
            },
            {
              "title": "212 - Cadastrar Trib. Entrada - Parte V",
              "url": "https://www.youtube.com/watch?v=xsHKN-Ya9jE&list=PLXa8l0dq5zRmer_tpTtBkI7pJD5ZwbFT_"
            },
            {
              "title": "212 - Cadastrar Trib. Entrada - Parte VI",
              "url": "https://www.youtube.com/watch?v=225yxrKYTQo&list=PLXa8l0dq5zRmer_tpTtBkI7pJD5ZwbFT_"
            },
            {
              "title": "212 - Cadastrar Trib. Entrada - Parte VII",
              "url": "https://www.youtube.com/watch?v=1tbXCwsSLiA&list=PLXa8l0dq5zRmer_tpTtBkI7pJD5ZwbFT_"
            }
          ]
        },
        {
          "id": "e4-t89",
          "group": "TRIBUTAÇÃO",
          "routine": "2034",
          "title": "Cadastrar Tributação por Classificação Mercadológica (Auto Serv.)",
          "description": "",
          "responsible": "CLIENTE",
          "videos": []
        },
        {
          "id": "e4-t90",
          "group": "TRIBUTAÇÃO",
          "routine": "2012",
          "title": "Cadastrar Layout de Etiqueta (Auto Serv.)",
          "description": "",
          "responsible": "CLIENTE",
          "videos": []
        },
        {
          "id": "e4-t91",
          "group": "TRIBUTAÇÃO",
          "routine": "212",
          "title": "Associar Tributação de Produtos - Entradas",
          "description": "",
          "responsible": "CLIENTE",
          "videos": [
            {
              "title": "212 - Cadastrar Trib. Entrada - Parte I",
              "url": "https://www.youtube.com/watch?v=kE-JJxEeapU&list=PLXa8l0dq5zRmer_tpTtBkI7pJD5ZwbFT_"
            },
            {
              "title": "212 - Cadastrar Trib. Entrada - Parte II",
              "url": "https://www.youtube.com/watch?v=lMhwGCFWgxY&list=PLXa8l0dq5zRmer_tpTtBkI7pJD5ZwbFT_"
            },
            {
              "title": "212 - Cadastrar Trib. Entrada - Parte III",
              "url": "https://www.youtube.com/watch?v=P1TGxDg1-0s&list=PLXa8l0dq5zRmer_tpTtBkI7pJD5ZwbFT_"
            },
            {
              "title": "212 - Cadastrar Trib. Entrada - Parte IV",
              "url": "https://www.youtube.com/watch?v=HvBsIQJMYQo&list=PLXa8l0dq5zRmer_tpTtBkI7pJD5ZwbFT_"
            },
            {
              "title": "212 - Cadastrar Trib. Entrada - Parte V",
              "url": "https://www.youtube.com/watch?v=xsHKN-Ya9jE&list=PLXa8l0dq5zRmer_tpTtBkI7pJD5ZwbFT_"
            },
            {
              "title": "212 - Cadastrar Trib. Entrada - Parte VI",
              "url": "https://www.youtube.com/watch?v=225yxrKYTQo&list=PLXa8l0dq5zRmer_tpTtBkI7pJD5ZwbFT_"
            },
            {
              "title": "212 - Cadastrar Trib. Entrada - Parte VII",
              "url": "https://www.youtube.com/watch?v=1tbXCwsSLiA&list=PLXa8l0dq5zRmer_tpTtBkI7pJD5ZwbFT_"
            }
          ]
        },
        {
          "id": "e4-t92",
          "group": "PARÂMETROS GERAIS",
          "routine": "132",
          "title": "Parâmetros da Presidência",
          "description": "",
          "responsible": "CLIENTE",
          "videos": [
            {
              "title": "132 - Parâmetros da presidência",
              "url": "https://www.youtube.com/watch?v=0m6PGZVigeA&list=PLXa8l0dq5zRmer_tpTtBkI7pJD5ZwbFT_"
            },
            {
              "title": "132 - Produção automática por demanda",
              "url": "https://www.youtube.com/watch?v=fDgfRvFTW_0&list=PLXa8l0dq5zRmdNRw-zHJO3gzhcRt3km2k"
            }
          ]
        },
        {
          "id": "e4-t93",
          "group": "PARÂMETROS GERAIS",
          "routine": "532",
          "title": "Cadastrar Parâmetros Gerais do Sistema",
          "description": "",
          "responsible": "CLIENTE",
          "videos": [
            {
              "title": "532 - Cadastrar Parâmetro do Sistema",
              "url": "https://www.youtube.com/watch?v=XkDqYcbJSdk&list=PLXa8l0dq5zRmer_tpTtBkI7pJD5ZwbFT_"
            }
          ]
        },
        {
          "id": "e4-t94",
          "group": "LAYOUTS E INTEGRAÇÕES",
          "routine": "534",
          "title": "Cadastrar Layouts Matriciais",
          "description": "",
          "responsible": "CLIENTE",
          "videos": []
        },
        {
          "id": "e4-t95",
          "group": "LAYOUTS E INTEGRAÇÕES",
          "routine": "1521",
          "title": "Cadastrar Layouts para Integração Bancária",
          "description": "",
          "responsible": "CLIENTE",
          "videos": [
            {
              "title": "1521 - Layout integração bancária",
              "url": "https://www.youtube.com/watch?v=tmGUCtFr8Wo&list=PLXa8l0dq5zRmer_tpTtBkI7pJD5ZwbFT_"
            },
            {
              "title": "1521 - Layout integração bancária",
              "url": "https://www.youtube.com/watch?v=ay6ja8wko-g&list=PLXa8l0dq5zRmdNRw-zHJO3gzhcRt3km2k"
            }
          ]
        },
        {
          "id": "e4-t96",
          "group": "MIGRAÇÃO",
          "routine": "",
          "title": "Gerar Dados para Migração",
          "description": "",
          "responsible": "CLIENTE",
          "videos": [],
          "noVideo": true
        },
        {
          "id": "e4-t97",
          "group": "MIGRAÇÃO",
          "routine": "",
          "title": "Validar Estrutura de Arquivo TXT",
          "description": "",
          "responsible": "CLIENTE",
          "videos": [],
          "noVideo": true
        },
        {
          "id": "e4-t98",
          "group": "MIGRAÇÃO",
          "routine": "",
          "title": "Enviar os arquivos de dados Help Desk da Totvs",
          "description": "",
          "responsible": "CLIENTE",
          "videos": [],
          "noVideo": true
        },
        {
          "id": "e4-t99",
          "group": "MIGRAÇÃO",
          "routine": "",
          "title": "Conferências",
          "description": "",
          "responsible": "CLIENTE",
          "videos": [],
          "noVideo": true
        }
      ],
      "startDay": 31,
      "endDay": 36
    },
    {
      "number": 5,
      "id": "replicacao-parametrizacao",
      "title": "Replicação de Parametrização",
      "responsible": "CLIENTE",
      "durationLabel": "2 meses",
      "durationDays": 60,
      "summary": "Execução completa e conferência de todos os cadastros, parâmetros, tributações e preparação dos arquivos de migração pelo cliente no ambiente WinThor.",
      "objective": "Consolidar todos os 98 itens de cadastros, parâmetros gerais, logística, comercial, financeiro, fiscal, layouts e migração de dados no WinThor antes dos treinamentos operacionais.",
      "tasks": [
        {
          "id": "e5-t1",
          "group": "CONFIGURAÇÕES E PARÂMETROS",
          "routine": "535",
          "title": "Cadastrar Filial",
          "description": "",
          "responsible": "CLIENTE",
          "videos": [
            {
              "title": "535 - Cadastrar Filiais",
              "url": "https://www.youtube.com/watch?v=8FCBhmB4m7w&list=PLXa8l0dq5zRmer_tpTtBkI7pJD5ZwbFT_"
            }
          ]
        },
        {
          "id": "e5-t2",
          "group": "CONFIGURAÇÕES E PARÂMETROS",
          "routine": "532",
          "title": "Cadastrar Parâmetros Gerais do Sistema",
          "description": "",
          "responsible": "CLIENTE",
          "videos": [
            {
              "title": "532 - Cadastrar Parâmetro do Sistema",
              "url": "https://www.youtube.com/watch?v=XkDqYcbJSdk&list=PLXa8l0dq5zRmer_tpTtBkI7pJD5ZwbFT_"
            }
          ]
        },
        {
          "id": "e5-t3",
          "group": "CONFIGURAÇÕES E PARÂMETROS",
          "routine": "528",
          "title": "Cadastrar setores / usuários",
          "description": "",
          "responsible": "CLIENTE",
          "videos": [
            {
              "title": "528 - Cadastrar Func/Setor - Parte I",
              "url": "https://www.youtube.com/watch?v=3uj56rG2YTk&list=PLXa8l0dq5zRmer_tpTtBkI7pJD5ZwbFT_"
            },
            {
              "title": "528 - Cadastrar Func/Setor - Parte II",
              "url": "https://www.youtube.com/watch?v=1fYnrnq0hC0&list=PLXa8l0dq5zRmer_tpTtBkI7pJD5ZwbFT_"
            },
            {
              "title": "528 - Cadastrar Func/Setor - Parte III",
              "url": "https://www.youtube.com/watch?v=gDA4mjp93pU&list=PLXa8l0dq5zRmer_tpTtBkI7pJD5ZwbFT_"
            },
            {
              "title": "Cadastrar Perfil de Operação, Setores e Usuários 1775 e 528",
              "url": "https://www.youtube.com/watch?v=WxmmjfB5TQA&list=PLXa8l0dq5zRn9hMgPmB4AVWKBpGSxXpKN"
            }
          ]
        },
        {
          "id": "e5-t4",
          "group": "CONFIGURAÇÕES E PARÂMETROS",
          "routine": "530",
          "title": "Permitir acesso à rotina",
          "description": "",
          "responsible": "CLIENTE",
          "videos": [
            {
              "title": "530 - Permitir Acesso a Rotina - Parte I",
              "url": "https://www.youtube.com/watch?v=mr1ePm1ehMM&list=PLXa8l0dq5zRmer_tpTtBkI7pJD5ZwbFT_"
            },
            {
              "title": "530 - Permitir Acesso a Rotina - Parte II",
              "url": "https://www.youtube.com/watch?v=evIuvjfzCvo&list=PLXa8l0dq5zRmer_tpTtBkI7pJD5ZwbFT_"
            }
          ]
        },
        {
          "id": "e5-t5",
          "group": "CONFIGURAÇÕES E PARÂMETROS",
          "routine": "131",
          "title": "Permitir acesso à dados",
          "description": "",
          "responsible": "CLIENTE",
          "videos": [
            {
              "title": "131 - Permitir Acesso a Dados",
              "url": "https://www.youtube.com/watch?v=ou2RBWTghTY&list=PLXa8l0dq5zRmer_tpTtBkI7pJD5ZwbFT_"
            }
          ]
        },
        {
          "id": "e5-t6",
          "group": "CONFIGURAÇÕES E PARÂMETROS",
          "routine": "579",
          "title": "Atualizar Versão WinThor",
          "description": "",
          "responsible": "CLIENTE",
          "videos": []
        },
        {
          "id": "e5-t7",
          "group": "CONFIGURAÇÕES E PARÂMETROS",
          "routine": "560",
          "title": "Atualizar Banco de Dados",
          "description": "",
          "responsible": "CLIENTE",
          "videos": [
            {
              "title": "560 - Atualizar Banco de Dados",
              "url": "https://www.youtube.com/watch?v=EgKVkxCZyeo&list=PLXa8l0dq5zRmer_tpTtBkI7pJD5ZwbFT_"
            }
          ]
        },
        {
          "id": "e5-t8",
          "group": "CONFIGURAÇÕES E PARÂMETROS",
          "routine": "500",
          "title": "Atualizar Procedures Gerais",
          "description": "",
          "responsible": "CLIENTE",
          "videos": [
            {
              "title": "500 - Atualizar Procedure",
              "url": "https://www.youtube.com/watch?v=C7n66ajsuMA&list=PLXa8l0dq5zRmer_tpTtBkI7pJD5ZwbFT_"
            }
          ]
        },
        {
          "id": "e5-t9",
          "group": "CONFIGURAÇÕES E PARÂMETROS",
          "routine": "300",
          "title": "Atualizar Funções de Venda",
          "description": "",
          "responsible": "CLIENTE",
          "videos": [
            {
              "title": "300 - Atualizar Funções de Venda",
              "url": "https://www.youtube.com/watch?v=rstYwJga4YE&list=PLXa8l0dq5zRmer_tpTtBkI7pJD5ZwbFT_"
            }
          ]
        },
        {
          "id": "e5-t10",
          "group": "CONFIGURAÇÕES E PARÂMETROS",
          "routine": "1400",
          "title": "Atualizações de Procedures Venda",
          "description": "",
          "responsible": "CLIENTE",
          "videos": [
            {
              "title": "1400 - Atualizar Procedures",
              "url": "https://www.youtube.com/watch?v=78PswiNUCvM&list=PLXa8l0dq5zRmer_tpTtBkI7pJD5ZwbFT_"
            }
          ]
        },
        {
          "id": "e5-t11",
          "group": "CONFIGURAÇÕES E PARÂMETROS",
          "routine": "2016",
          "title": "Cadastrar Operadores e Fiscais de Caixa",
          "description": "",
          "responsible": "CLIENTE",
          "videos": [
            {
              "title": "Pc Sistemas by TOTVS - ABAD 2016 3° Dia",
              "url": "https://www.youtube.com/watch?v=KFcxDLyaISo"
            }
          ]
        },
        {
          "id": "e5-t14",
          "group": "CONFIGURAÇÕES E PARÂMETROS",
          "routine": "1460",
          "title": "Atualizar Pré-Cadastro de NF-e",
          "description": "",
          "responsible": "CLIENTE",
          "videos": [
            {
              "title": "1460 - Pré-Cadastro de NF-e",
              "url": "https://www.youtube.com/watch?v=5GgPW0UeZ7I&list=PLXa8l0dq5zRmer_tpTtBkI7pJD5ZwbFT_"
            }
          ]
        },
        {
          "id": "e5-t16",
          "group": "CONFIGURAÇÕES E PARÂMETROS",
          "routine": "2300",
          "title": "Atualizações Informações Módulo Medicamento",
          "description": "",
          "responsible": "CLIENTE",
          "videos": []
        },
        {
          "id": "e5-t17",
          "group": "LOGÍSTICA",
          "routine": "520",
          "title": "Cadastrar Rotas de Entrega",
          "description": "",
          "responsible": "CLIENTE",
          "videos": [
            {
              "title": "520 - Cadastrar Rotas de Entrega",
              "url": "https://www.youtube.com/watch?v=BP58WgVe7rg&list=PLXa8l0dq5zRmer_tpTtBkI7pJD5ZwbFT_"
            }
          ]
        },
        {
          "id": "e5-t18",
          "group": "LOGÍSTICA",
          "routine": "572",
          "title": "Sequência de entrega das praças",
          "description": "",
          "responsible": "CLIENTE",
          "videos": [
            {
              "title": "572 - Cadastrar Praças",
              "url": "https://www.youtube.com/watch?v=Ux5-D3mIQQE&list=PLXa8l0dq5zRmer_tpTtBkI7pJD5ZwbFT_"
            }
          ]
        },
        {
          "id": "e5-t19",
          "group": "LOGÍSTICA",
          "routine": "518",
          "title": "Cadastrar Motivo de Devolução",
          "description": "",
          "responsible": "CLIENTE",
          "videos": [
            {
              "title": "518 - Cadastrar Motivo de Devolução",
              "url": "https://www.youtube.com/watch?v=xSAFxe5u1O0&list=PLXa8l0dq5zRmer_tpTtBkI7pJD5ZwbFT_"
            },
            {
              "title": "Cadastro de Motivos - Rotina 518",
              "url": "https://www.youtube.com/watch?v=fQPD7X4eBRU&list=PLXa8l0dq5zRn9hMgPmB4AVWKBpGSxXpKN"
            },
            {
              "title": "Cadastro de Endereços de Avaria por Motivo WMS - 518 - 1702",
              "url": "https://www.youtube.com/watch?v=vFe3CEPaHw4&list=PLXa8l0dq5zRn9hMgPmB4AVWKBpGSxXpKN"
            },
            {
              "title": "Cadastro de Endereços de Avaria por Motivo WMS - 518 - 1702",
              "url": "https://www.youtube.com/watch?v=LaJHdp4Qq04&list=PLXa8l0dq5zRn9hMgPmB4AVWKBpGSxXpKN"
            }
          ]
        },
        {
          "id": "e5-t20",
          "group": "LOGÍSTICA",
          "routine": "521",
          "title": "Cadastrar Veículos",
          "description": "",
          "responsible": "CLIENTE",
          "videos": [
            {
              "title": "521 - Cadastrar Veículos",
              "url": "https://www.youtube.com/watch?v=0hJdYEy2x60&list=PLXa8l0dq5zRmer_tpTtBkI7pJD5ZwbFT_"
            }
          ]
        },
        {
          "id": "e5-t21",
          "group": "LOGÍSTICA",
          "routine": "381",
          "title": "Autorizar Limite de Crédito",
          "description": "",
          "responsible": "CLIENTE",
          "videos": [
            {
              "title": "381 - Autorizar Limite de Crédito",
              "url": "https://www.youtube.com/watch?v=PgU2hkTvvm8"
            }
          ]
        },
        {
          "id": "e5-t22",
          "group": "COMERCIAL",
          "routine": "513",
          "title": "Cadastrar Departamentos",
          "description": "",
          "responsible": "CLIENTE",
          "videos": [
            {
              "title": "513 - Cadastrar Departamentos",
              "url": "https://www.youtube.com/watch?v=NBWxqDiLImE&list=PLXa8l0dq5zRmer_tpTtBkI7pJD5ZwbFT_"
            }
          ]
        },
        {
          "id": "e5-t23",
          "group": "COMERCIAL",
          "routine": "571",
          "title": "Cadastrar as Seções de cada Departamento",
          "description": "",
          "responsible": "CLIENTE",
          "videos": [
            {
              "title": "571-Cadastrar Seções de cada Departamento",
              "url": "https://www.youtube.com/watch?v=MxaP2UsFytw&list=PLXa8l0dq5zRmer_tpTtBkI7pJD5ZwbFT_"
            }
          ]
        },
        {
          "id": "e5-t24",
          "group": "COMERCIAL",
          "routine": "549",
          "title": "Cadastrar Categoria",
          "description": "",
          "responsible": "CLIENTE",
          "videos": [
            {
              "title": "549 - Cadastrar Categoria",
              "url": "https://www.youtube.com/watch?v=BW84iIcAnx4&list=PLXa8l0dq5zRmer_tpTtBkI7pJD5ZwbFT_"
            }
          ]
        },
        {
          "id": "e5-t25",
          "group": "COMERCIAL",
          "routine": "569",
          "title": "Cadastrar Subcategoria",
          "description": "",
          "responsible": "CLIENTE",
          "videos": [
            {
              "title": "569 - Cadastrar Subcategoria",
              "url": "https://www.youtube.com/watch?v=YPoQ3MYtta0&list=PLXa8l0dq5zRmer_tpTtBkI7pJD5ZwbFT_"
            }
          ]
        },
        {
          "id": "e5-t26",
          "group": "COMERCIAL",
          "routine": "512",
          "title": "Cadastrar Ramos de Atividade",
          "description": "",
          "responsible": "CLIENTE",
          "videos": [
            {
              "title": "512 - Cadastrar Ramos de Atividade",
              "url": "https://www.youtube.com/watch?v=287r_ebavMU&list=PLXa8l0dq5zRmer_tpTtBkI7pJD5ZwbFT_"
            }
          ]
        },
        {
          "id": "e5-t27",
          "group": "COMERCIAL",
          "routine": "555",
          "title": "Cadastrar Distribuição",
          "description": "",
          "responsible": "CLIENTE",
          "videos": [
            {
              "title": "555 - Cadastrar Distribuição",
              "url": "https://www.youtube.com/watch?v=Dfu96flhl_s&list=PLXa8l0dq5zRmer_tpTtBkI7pJD5ZwbFT_"
            }
          ]
        },
        {
          "id": "e5-t28",
          "group": "COMERCIAL",
          "routine": "516",
          "title": "Cadastrar Supervisores de Venda",
          "description": "",
          "responsible": "CLIENTE",
          "videos": [
            {
              "title": "516 - Cadastrar Supervisores de Venda",
              "url": "https://www.youtube.com/watch?v=9XYVOWPxZt8&list=PLXa8l0dq5zRmer_tpTtBkI7pJD5ZwbFT_"
            }
          ]
        },
        {
          "id": "e5-t29",
          "group": "COMERCIAL",
          "routine": "517",
          "title": "Cadastrar Vendedores (RCA)",
          "description": "",
          "responsible": "CLIENTE",
          "videos": [
            {
              "title": "517 - Cadastrar Vendedores (RCA)",
              "url": "https://www.youtube.com/watch?v=v6Xzadq-cxg&list=PLXa8l0dq5zRmer_tpTtBkI7pJD5ZwbFT_"
            }
          ]
        },
        {
          "id": "e5-t30",
          "group": "COMERCIAL",
          "routine": "517",
          "title": "Cadastrar Comissão Fixa",
          "description": "",
          "responsible": "CLIENTE",
          "videos": [
            {
              "title": "517 - Cadastrar Vendedores (RCA)",
              "url": "https://www.youtube.com/watch?v=v6Xzadq-cxg&list=PLXa8l0dq5zRmer_tpTtBkI7pJD5ZwbFT_"
            }
          ]
        },
        {
          "id": "e5-t31",
          "group": "COMERCIAL",
          "routine": "517",
          "title": "Vincular RCA e Distribuição",
          "description": "",
          "responsible": "CLIENTE",
          "videos": [
            {
              "title": "517 - Cadastrar Vendedores (RCA)",
              "url": "https://www.youtube.com/watch?v=v6Xzadq-cxg&list=PLXa8l0dq5zRmer_tpTtBkI7pJD5ZwbFT_"
            }
          ]
        },
        {
          "id": "e5-t32",
          "group": "COMERCIAL",
          "routine": "523",
          "title": "Cadastrar Planos de Pagamentos",
          "description": "",
          "responsible": "CLIENTE",
          "videos": [
            {
              "title": "523 - Cadastrar Planos Pgtos - Parte I",
              "url": "https://www.youtube.com/watch?v=K81bE_q1K88&list=PLXa8l0dq5zRmer_tpTtBkI7pJD5ZwbFT_"
            },
            {
              "title": "523 - Cadastrar Planos Pgtos - Parte II",
              "url": "https://www.youtube.com/watch?v=Qc2BjDJOKwA&list=PLXa8l0dq5zRmer_tpTtBkI7pJD5ZwbFT_"
            },
            {
              "title": "523 - Desconto por Plano de Pagamento",
              "url": "https://www.youtube.com/watch?v=8iSwopmSHuw&list=PLXa8l0dq5zRn1y67NWRdKSMCCllm7Dh37"
            }
          ]
        },
        {
          "id": "e5-t33",
          "group": "COMERCIAL",
          "routine": "256",
          "title": "Cadastrar Parcelas de Pagamento para Fornecedor",
          "description": "",
          "responsible": "CLIENTE",
          "videos": [
            {
              "title": "256 - Cadastrar Parcelas de Pagamento",
              "url": "https://www.youtube.com/watch?v=0s6hKbG0etU&list=PLXa8l0dq5zRmer_tpTtBkI7pJD5ZwbFT_"
            }
          ]
        },
        {
          "id": "e5-t34",
          "group": "COMERCIAL",
          "routine": "519",
          "title": "Cadastrar Regiões de Venda",
          "description": "",
          "responsible": "CLIENTE",
          "videos": [
            {
              "title": "519 - Cadastrar Regiões de Venda",
              "url": "https://www.youtube.com/watch?v=laXcJug-wYQ&list=PLXa8l0dq5zRmer_tpTtBkI7pJD5ZwbFT_"
            }
          ]
        },
        {
          "id": "e5-t35",
          "group": "COMERCIAL",
          "routine": "202",
          "title": "Cadastrar Rede de Fornecedor (Grupo Econômico)",
          "description": "",
          "responsible": "CLIENTE",
          "videos": [
            {
              "title": "202 - Cadastrar Fornec/Transp  - Parte I",
              "url": "https://www.youtube.com/watch?v=bEMv0AovOEI&list=PLXa8l0dq5zRmer_tpTtBkI7pJD5ZwbFT_"
            },
            {
              "title": "202 - Cadastrar Fornec/Transp  - Parte II",
              "url": "https://www.youtube.com/watch?v=b-OBXZyGBcM&list=PLXa8l0dq5zRmer_tpTtBkI7pJD5ZwbFT_"
            }
          ]
        },
        {
          "id": "e5-t36",
          "group": "COMERCIAL",
          "routine": "202",
          "title": "Cadastrar Transportadora",
          "description": "",
          "responsible": "CLIENTE",
          "videos": [
            {
              "title": "202 - Cadastrar Fornec/Transp  - Parte I",
              "url": "https://www.youtube.com/watch?v=bEMv0AovOEI&list=PLXa8l0dq5zRmer_tpTtBkI7pJD5ZwbFT_"
            },
            {
              "title": "202 - Cadastrar Fornec/Transp  - Parte II",
              "url": "https://www.youtube.com/watch?v=b-OBXZyGBcM&list=PLXa8l0dq5zRmer_tpTtBkI7pJD5ZwbFT_"
            }
          ]
        },
        {
          "id": "e5-t37",
          "group": "COMERCIAL",
          "routine": "202",
          "title": "Vincular Fornecedor e Distribuição",
          "description": "",
          "responsible": "CLIENTE",
          "videos": [
            {
              "title": "202 - Cadastrar Fornec/Transp  - Parte I",
              "url": "https://www.youtube.com/watch?v=bEMv0AovOEI&list=PLXa8l0dq5zRmer_tpTtBkI7pJD5ZwbFT_"
            },
            {
              "title": "202 - Cadastrar Fornec/Transp  - Parte II",
              "url": "https://www.youtube.com/watch?v=b-OBXZyGBcM&list=PLXa8l0dq5zRmer_tpTtBkI7pJD5ZwbFT_"
            }
          ]
        },
        {
          "id": "e5-t38",
          "group": "COMERCIAL",
          "routine": "204",
          "title": "Cadastrar Unidades",
          "description": "",
          "responsible": "CLIENTE",
          "videos": [
            {
              "title": "204 - Cadastrar Unidades",
              "url": "https://www.youtube.com/watch?v=dNlVnrPRvjA&list=PLXa8l0dq5zRmer_tpTtBkI7pJD5ZwbFT_"
            }
          ]
        },
        {
          "id": "e5-t39",
          "group": "COMERCIAL",
          "routine": "203",
          "title": "Cadastrar Parâmetros Comerciais do Produto",
          "description": "",
          "responsible": "CLIENTE",
          "videos": [
            {
              "title": "203 - Cadastrar Produto - Parte I",
              "url": "https://www.youtube.com/watch?v=6xUHZHVvl0w&list=PLXa8l0dq5zRmer_tpTtBkI7pJD5ZwbFT_"
            },
            {
              "title": "203 - Cadastrar Produto - Parte II",
              "url": "https://www.youtube.com/watch?v=PDHpreljAnc&list=PLXa8l0dq5zRmer_tpTtBkI7pJD5ZwbFT_"
            },
            {
              "title": "203 - Cadastrar Produto - Parte III",
              "url": "https://www.youtube.com/watch?v=pDWhgsM8psg&list=PLXa8l0dq5zRmer_tpTtBkI7pJD5ZwbFT_"
            },
            {
              "title": "203 - Cadastrar Produto - Parte IV",
              "url": "https://www.youtube.com/watch?v=RAVRD94UYv0&list=PLXa8l0dq5zRmer_tpTtBkI7pJD5ZwbFT_"
            }
          ]
        },
        {
          "id": "e5-t40",
          "group": "COMERCIAL",
          "routine": "282",
          "title": "Informar Dados Logísticos do Produto",
          "description": "",
          "responsible": "CLIENTE",
          "videos": [
            {
              "title": "282 -Informar Dados Logísticos do Produto",
              "url": "https://www.youtube.com/watch?v=wb9-D6yYwOs&list=PLXa8l0dq5zRmer_tpTtBkI7pJD5ZwbFT_"
            }
          ]
        },
        {
          "id": "e5-t41",
          "group": "COMERCIAL",
          "routine": "292",
          "title": "Cadastrar Embalagem",
          "description": "",
          "responsible": "CLIENTE",
          "videos": [
            {
              "title": "292 - Cadastrar Embalagem",
              "url": "https://www.youtube.com/watch?v=jqwRpkGaw6E&list=PLXa8l0dq5zRmer_tpTtBkI7pJD5ZwbFT_"
            }
          ]
        },
        {
          "id": "e5-t42",
          "group": "COMERCIAL",
          "routine": "515",
          "title": "Cadastrar Concorrente",
          "description": "",
          "responsible": "CLIENTE",
          "videos": [
            {
              "title": "515 - Cadastrar Concorrente",
              "url": "https://www.youtube.com/watch?v=QVWORijvRy4&list=PLXa8l0dq5zRmer_tpTtBkI7pJD5ZwbFT_"
            }
          ]
        },
        {
          "id": "e5-t43",
          "group": "COMERCIAL",
          "routine": "2034",
          "title": "Cadastrar Classificação Mercadológica",
          "description": "",
          "responsible": "CLIENTE",
          "videos": []
        },
        {
          "id": "e5-t44",
          "group": "COMERCIAL",
          "routine": "2014",
          "title": "Cadastrar Embalagens",
          "description": "",
          "responsible": "CLIENTE",
          "videos": []
        },
        {
          "id": "e5-t45",
          "group": "COMERCIAL",
          "routine": "2053",
          "title": "Cadastrar Informação Nutricional",
          "description": "",
          "responsible": "CLIENTE",
          "videos": []
        },
        {
          "id": "e5-t46",
          "group": "COMERCIAL",
          "routine": "1122",
          "title": "Cadastrar Cesta Básica",
          "description": "",
          "responsible": "CLIENTE",
          "videos": [
            {
              "title": "1122 - Cad Cesta Básica/KIT - Parte I",
              "url": "https://www.youtube.com/watch?v=fue6w-MpsSA&list=PLXa8l0dq5zRmer_tpTtBkI7pJD5ZwbFT_"
            },
            {
              "title": "1122 - Cad Cesta Básica/KIT - Parte II",
              "url": "https://www.youtube.com/watch?v=_XIWSEsNV9Y&list=PLXa8l0dq5zRmer_tpTtBkI7pJD5ZwbFT_"
            },
            {
              "title": "1122 - Cad Cesta Básica/KIT - Parte III",
              "url": "https://www.youtube.com/watch?v=SFIfOxxl5wM&list=PLXa8l0dq5zRmer_tpTtBkI7pJD5ZwbFT_"
            },
            {
              "title": "1122 - Cad Cesta Básica/KIT - Parte IV",
              "url": "https://www.youtube.com/watch?v=gWZ78McqCY4&list=PLXa8l0dq5zRmer_tpTtBkI7pJD5ZwbFT_"
            },
            {
              "title": "1122 - Boi casado",
              "url": "https://www.youtube.com/watch?v=rKD3JwZMVU4&list=PLXa8l0dq5zRmdNRw-zHJO3gzhcRt3km2k"
            }
          ]
        },
        {
          "id": "e5-t47",
          "group": "COMERCIAL",
          "routine": "313",
          "title": "Conferir Lista de Clientes por RCA",
          "description": "",
          "responsible": "CLIENTE",
          "videos": [
            {
              "title": "313 - Conferir Lista de Clientes por RCA",
              "url": "https://www.youtube.com/watch?v=jRuF9g5LI7I&list=PLXa8l0dq5zRmer_tpTtBkI7pJD5ZwbFT_"
            }
          ]
        },
        {
          "id": "e5-t50",
          "group": "COMERCIAL",
          "routine": "302",
          "title": "Cadastrar Clientes",
          "description": "",
          "responsible": "CLIENTE",
          "videos": [
            {
              "title": "302 - Cadastrar Clientes - Parte I",
              "url": "https://www.youtube.com/watch?v=3tl9q0ue7Q4&list=PLXa8l0dq5zRmer_tpTtBkI7pJD5ZwbFT_"
            },
            {
              "title": "302 - Cadastrar Clientes - Parte II",
              "url": "https://www.youtube.com/watch?v=yU3XNvuJgWs&list=PLXa8l0dq5zRmer_tpTtBkI7pJD5ZwbFT_"
            }
          ]
        },
        {
          "id": "e5-t51",
          "group": "COMERCIAL",
          "routine": "308",
          "title": "Alterações das Condições Comerciais do Cliente",
          "description": "",
          "responsible": "CLIENTE",
          "videos": [
            {
              "title": "308 - Cadastrar Cond Comerciais Cliente",
              "url": "https://www.youtube.com/watch?v=hGK-gM2Ztlo&list=PLXa8l0dq5zRmer_tpTtBkI7pJD5ZwbFT_"
            },
            {
              "title": "308 - Condições Comerciais do Cliente",
              "url": "https://www.youtube.com/watch?v=89Qa9S6tk84&list=PLXa8l0dq5zRn1y67NWRdKSMCCllm7Dh37"
            }
          ]
        },
        {
          "id": "e5-t59",
          "group": "COMERCIAL",
          "routine": "2073",
          "title": "Cadastrar Kits",
          "description": "",
          "responsible": "CLIENTE",
          "videos": []
        },
        {
          "id": "e5-t60",
          "group": "COMERCIAL",
          "routine": "559",
          "title": "Cadastrar Linha de Produtos",
          "description": "",
          "responsible": "CLIENTE",
          "videos": [
            {
              "title": "559 - Cadastrar Linha de Produtos",
              "url": "https://www.youtube.com/watch?v=_GGvDsmodIM&list=PLXa8l0dq5zRmer_tpTtBkI7pJD5ZwbFT_"
            }
          ]
        },
        {
          "id": "e5-t61",
          "group": "COMERCIAL",
          "routine": "564",
          "title": "Cadastrar Marcas de Produtos",
          "description": "",
          "responsible": "CLIENTE",
          "videos": [
            {
              "title": "564 - Cadastrar Marcas de Produtos",
              "url": "https://www.youtube.com/watch?v=i332grCi8ow&list=PLXa8l0dq5zRmer_tpTtBkI7pJD5ZwbFT_"
            }
          ]
        },
        {
          "id": "e5-t62",
          "group": "COMERCIAL",
          "routine": "3331",
          "title": "Associar Controle de Venda nos Clientes",
          "description": "",
          "responsible": "CLIENTE",
          "videos": []
        },
        {
          "id": "e5-t63",
          "group": "COMERCIAL",
          "routine": "3332",
          "title": "Associar Controle de Venda nos Produtos",
          "description": "",
          "responsible": "CLIENTE",
          "videos": []
        },
        {
          "id": "e5-t64",
          "group": "COMERCIAL",
          "routine": "3333",
          "title": "Cadastrar Tipos de Controle de Venda de Produto",
          "description": "",
          "responsible": "CLIENTE",
          "videos": []
        },
        {
          "id": "e5-t65",
          "group": "FINANCEIRO",
          "routine": "524",
          "title": "Cadastrar Caixas e Contas Bancárias",
          "description": "",
          "responsible": "CLIENTE",
          "videos": [
            {
              "title": "524 - Cadastrar Caixas e Contas Bancárias",
              "url": "https://www.youtube.com/watch?v=TgIgNRerqpU&list=PLXa8l0dq5zRmer_tpTtBkI7pJD5ZwbFT_"
            }
          ]
        },
        {
          "id": "e5-t66",
          "group": "FINANCEIRO",
          "routine": "525",
          "title": "Cadastrar Ocorrências Bancárias",
          "description": "",
          "responsible": "CLIENTE",
          "videos": [
            {
              "title": "525 - Cadastrar Ocorrências Bancárias",
              "url": "https://www.youtube.com/watch?v=2SPOXSPYj_4&list=PLXa8l0dq5zRmer_tpTtBkI7pJD5ZwbFT_"
            }
          ]
        },
        {
          "id": "e5-t67",
          "group": "FINANCEIRO",
          "routine": "526",
          "title": "Cadastrar Grupo de Conta Gerencial",
          "description": "",
          "responsible": "CLIENTE",
          "videos": [
            {
              "title": "526 - Cadastrar Grupo de Conta Gerencial",
              "url": "https://www.youtube.com/watch?v=m8bQLOQjwdo&list=PLXa8l0dq5zRmer_tpTtBkI7pJD5ZwbFT_"
            }
          ]
        },
        {
          "id": "e5-t68",
          "group": "FINANCEIRO",
          "routine": "570",
          "title": "Cadastrar Conta Gerencial",
          "description": "",
          "responsible": "CLIENTE",
          "videos": [
            {
              "title": "570 - Cadastrar Conta Gerencial",
              "url": "https://www.youtube.com/watch?v=eZre6D1rH4g&list=PLXa8l0dq5zRmer_tpTtBkI7pJD5ZwbFT_"
            }
          ]
        },
        {
          "id": "e5-t69",
          "group": "FINANCEIRO",
          "routine": "527",
          "title": "Cadastrar Moedas - Transitórias",
          "description": "",
          "responsible": "CLIENTE",
          "videos": [
            {
              "title": "527 - Cadastrar Moedas",
              "url": "https://www.youtube.com/watch?v=Skw9rhsTZeA&list=PLXa8l0dq5zRmer_tpTtBkI7pJD5ZwbFT_"
            }
          ]
        },
        {
          "id": "e5-t70",
          "group": "FINANCEIRO",
          "routine": "522",
          "title": "Cadastrar Cobrança",
          "description": "",
          "responsible": "CLIENTE",
          "videos": [
            {
              "title": "522 - Cadastrar Cobrança - Parte I",
              "url": "https://www.youtube.com/watch?v=agkbPKFg2sA&list=PLXa8l0dq5zRmer_tpTtBkI7pJD5ZwbFT_"
            },
            {
              "title": "522 - Cadastrar Cobrança - Parte II",
              "url": "https://www.youtube.com/watch?v=xZ3Ukdf4vGE&list=PLXa8l0dq5zRmer_tpTtBkI7pJD5ZwbFT_"
            },
            {
              "title": "522 - Cadastrar Cobrança - Parte III",
              "url": "https://www.youtube.com/watch?v=N0H7bLW-dKU&list=PLXa8l0dq5zRmer_tpTtBkI7pJD5ZwbFT_"
            },
            {
              "title": "522 - Cadastrar Cobrança - Parte IV",
              "url": "https://www.youtube.com/watch?v=ZlpVgIcVUHc&list=PLXa8l0dq5zRmer_tpTtBkI7pJD5ZwbFT_"
            }
          ]
        },
        {
          "id": "e5-t71",
          "group": "FINANCEIRO",
          "routine": "536",
          "title": "Cadastrar Histórico Padrão",
          "description": "",
          "responsible": "CLIENTE",
          "videos": [
            {
              "title": "536 - Cadastrar Histórico Padrão",
              "url": "https://www.youtube.com/watch?v=prp72Y0-16U&list=PLXa8l0dq5zRmer_tpTtBkI7pJD5ZwbFT_"
            }
          ]
        },
        {
          "id": "e5-t72",
          "group": "FINANCEIRO",
          "routine": "522",
          "title": "Aprovar Cadastro de Cobrança",
          "description": "",
          "responsible": "CLIENTE",
          "videos": [
            {
              "title": "522 - Cadastrar Cobrança - Parte I",
              "url": "https://www.youtube.com/watch?v=agkbPKFg2sA&list=PLXa8l0dq5zRmer_tpTtBkI7pJD5ZwbFT_"
            },
            {
              "title": "522 - Cadastrar Cobrança - Parte II",
              "url": "https://www.youtube.com/watch?v=xZ3Ukdf4vGE&list=PLXa8l0dq5zRmer_tpTtBkI7pJD5ZwbFT_"
            },
            {
              "title": "522 - Cadastrar Cobrança - Parte III",
              "url": "https://www.youtube.com/watch?v=N0H7bLW-dKU&list=PLXa8l0dq5zRmer_tpTtBkI7pJD5ZwbFT_"
            },
            {
              "title": "522 - Cadastrar Cobrança - Parte IV",
              "url": "https://www.youtube.com/watch?v=ZlpVgIcVUHc&list=PLXa8l0dq5zRmer_tpTtBkI7pJD5ZwbFT_"
            }
          ]
        },
        {
          "id": "e5-t73",
          "group": "FINANCEIRO",
          "routine": "2044",
          "title": "Cadastrar Caixa",
          "description": "",
          "responsible": "CLIENTE",
          "videos": [
            {
              "title": "2044 - Cadastrar Caixa",
              "url": "https://www.youtube.com/watch?v=TYrS_ICYVcA&list=PLXa8l0dq5zRmer_tpTtBkI7pJD5ZwbFT_"
            }
          ]
        },
        {
          "id": "e5-t74",
          "group": "FINANCEIRO",
          "routine": "2005",
          "title": "Cadastrar Valor Parâmetro para Sangria",
          "description": "",
          "responsible": "CLIENTE",
          "videos": []
        },
        {
          "id": "e5-t75",
          "group": "FINANCEIRO",
          "routine": "1520",
          "title": "Manter Integração Bancária",
          "description": "",
          "responsible": "CLIENTE",
          "videos": [
            {
              "title": "1520 -Manter dados de integração bancária",
              "url": "https://www.youtube.com/watch?v=fN2BL0MdT_Y&list=PLXa8l0dq5zRmer_tpTtBkI7pJD5ZwbFT_"
            }
          ]
        },
        {
          "id": "e5-t76",
          "group": "FINANCEIRO",
          "routine": "570",
          "title": "Aprovar o Cadastro de Conta Gerencial",
          "description": "",
          "responsible": "CLIENTE",
          "videos": [
            {
              "title": "570 - Cadastrar Conta Gerencial",
              "url": "https://www.youtube.com/watch?v=eZre6D1rH4g&list=PLXa8l0dq5zRmer_tpTtBkI7pJD5ZwbFT_"
            }
          ]
        },
        {
          "id": "e5-t77",
          "group": "FINANCEIRO",
          "routine": "1203",
          "title": "Cadastrar Limite de Crédito",
          "description": "",
          "responsible": "CLIENTE",
          "videos": [
            {
              "title": "1203 - Definir Limite de Crédito Cobrança",
              "url": "https://www.youtube.com/watch?v=BwEc1Zsam3Y&list=PLXa8l0dq5zRmer_tpTtBkI7pJD5ZwbFT_"
            }
          ]
        },
        {
          "id": "e5-t78",
          "group": "FINANCEIRO",
          "routine": "2310",
          "title": "Cadastrar Linha de Prazo",
          "description": "",
          "responsible": "CLIENTE",
          "videos": []
        },
        {
          "id": "e5-t79",
          "group": "FISCAL",
          "routine": "543",
          "title": "Cadastrar Códigos Fiscais",
          "description": "",
          "responsible": "CLIENTE",
          "videos": [
            {
              "title": "543 - Cadastrar Código Fiscal (CFOP)",
              "url": "https://www.youtube.com/watch?v=YK-bEnJ1hzA&list=PLXa8l0dq5zRmer_tpTtBkI7pJD5ZwbFT_"
            }
          ]
        },
        {
          "id": "e5-t80",
          "group": "FISCAL",
          "routine": "580",
          "title": "Cadastrar NCM",
          "description": "",
          "responsible": "CLIENTE",
          "videos": [
            {
              "title": "580 - Cadastrar NCM",
              "url": "https://www.youtube.com/watch?v=BpCgFKTEEK8&list=PLXa8l0dq5zRmer_tpTtBkI7pJD5ZwbFT_"
            }
          ]
        },
        {
          "id": "e5-t81",
          "group": "FISCAL",
          "routine": "3328",
          "title": "Cadastrar Tributos por NCM/Filial (lei da transparência fiscal)",
          "description": "",
          "responsible": "CLIENTE",
          "videos": [
            {
              "title": "3328 - Cadastrar Tributos por Filial/NCM",
              "url": "https://www.youtube.com/watch?v=xFZNE2QYC50&list=PLXa8l0dq5zRmer_tpTtBkI7pJD5ZwbFT_"
            }
          ]
        },
        {
          "id": "e5-t82",
          "group": "FISCAL",
          "routine": "4004",
          "title": "Cadastrar CEST",
          "description": "",
          "responsible": "CLIENTE",
          "videos": [
            {
              "title": "4004 - Cadastrar CEST",
              "url": "https://www.youtube.com/watch?v=ajdi4V44wfc&list=PLXa8l0dq5zRmer_tpTtBkI7pJD5ZwbFT_"
            }
          ]
        },
        {
          "id": "e5-t83",
          "group": "FISCAL",
          "routine": "514",
          "title": "Cadastrar Figuras Tributárias",
          "description": "",
          "responsible": "CLIENTE",
          "videos": [
            {
              "title": "514 - Cadastrar Tipo  de Trib - Parte I",
              "url": "https://www.youtube.com/watch?v=HbdpDmAjEIA&list=PLXa8l0dq5zRmer_tpTtBkI7pJD5ZwbFT_"
            },
            {
              "title": "514 - Cadastrar Tipo  de Trib - Parte II",
              "url": "https://www.youtube.com/watch?v=gPxrAj_pPjU&list=PLXa8l0dq5zRmer_tpTtBkI7pJD5ZwbFT_"
            },
            {
              "title": "514 - Cadastrar Tipo  de Trib - Parte III",
              "url": "https://www.youtube.com/watch?v=v50SKrdheiE&list=PLXa8l0dq5zRmer_tpTtBkI7pJD5ZwbFT_"
            }
          ]
        },
        {
          "id": "e5-t84",
          "group": "FISCAL",
          "routine": "4001",
          "title": "Cadastrar Tributação de PIS/COFINS",
          "description": "",
          "responsible": "CLIENTE",
          "videos": [
            {
              "title": "4001 - Cadastrar Tributação de PIS/COFINS",
              "url": "https://www.youtube.com/watch?v=WrANcCcYgfA&list=PLXa8l0dq5zRmer_tpTtBkI7pJD5ZwbFT_"
            }
          ]
        },
        {
          "id": "e5-t85",
          "group": "FISCAL",
          "routine": "574",
          "title": "Tributar Produtos para Venda por \"Estado\" (UF) e \"Filial\"",
          "description": "",
          "responsible": "CLIENTE",
          "videos": [
            {
              "title": "574 - Cadastrar Tributação nos Produtos",
              "url": "https://www.youtube.com/watch?v=EkNCm6aHzpA&list=PLXa8l0dq5zRmer_tpTtBkI7pJD5ZwbFT_"
            }
          ]
        },
        {
          "id": "e5-t86",
          "group": "FISCAL",
          "routine": "271",
          "title": "Cadastrar Tributação de Produtos pra Venda",
          "description": "",
          "responsible": "CLIENTE",
          "videos": [
            {
              "title": "271-Cadastrar Tributação de Produtos Venda",
              "url": "https://www.youtube.com/watch?v=XvfX7wHyrfM&list=PLXa8l0dq5zRmer_tpTtBkI7pJD5ZwbFT_"
            }
          ]
        },
        {
          "id": "e5-t87",
          "group": "FISCAL",
          "routine": "212",
          "title": "Cadastrar Tributação de Entrada",
          "description": "",
          "responsible": "CLIENTE",
          "videos": [
            {
              "title": "212 - Cadastrar Trib. Entrada - Parte I",
              "url": "https://www.youtube.com/watch?v=kE-JJxEeapU&list=PLXa8l0dq5zRmer_tpTtBkI7pJD5ZwbFT_"
            },
            {
              "title": "212 - Cadastrar Trib. Entrada - Parte II",
              "url": "https://www.youtube.com/watch?v=lMhwGCFWgxY&list=PLXa8l0dq5zRmer_tpTtBkI7pJD5ZwbFT_"
            },
            {
              "title": "212 - Cadastrar Trib. Entrada - Parte III",
              "url": "https://www.youtube.com/watch?v=P1TGxDg1-0s&list=PLXa8l0dq5zRmer_tpTtBkI7pJD5ZwbFT_"
            },
            {
              "title": "212 - Cadastrar Trib. Entrada - Parte IV",
              "url": "https://www.youtube.com/watch?v=HvBsIQJMYQo&list=PLXa8l0dq5zRmer_tpTtBkI7pJD5ZwbFT_"
            },
            {
              "title": "212 - Cadastrar Trib. Entrada - Parte V",
              "url": "https://www.youtube.com/watch?v=xsHKN-Ya9jE&list=PLXa8l0dq5zRmer_tpTtBkI7pJD5ZwbFT_"
            },
            {
              "title": "212 - Cadastrar Trib. Entrada - Parte VI",
              "url": "https://www.youtube.com/watch?v=225yxrKYTQo&list=PLXa8l0dq5zRmer_tpTtBkI7pJD5ZwbFT_"
            },
            {
              "title": "212 - Cadastrar Trib. Entrada - Parte VII",
              "url": "https://www.youtube.com/watch?v=1tbXCwsSLiA&list=PLXa8l0dq5zRmer_tpTtBkI7pJD5ZwbFT_"
            }
          ]
        },
        {
          "id": "e5-t88",
          "group": "FISCAL",
          "routine": "2034",
          "title": "Cadastrar Tributação por Classificação Mercadológica",
          "description": "",
          "responsible": "CLIENTE",
          "videos": []
        },
        {
          "id": "e5-t89",
          "group": "FISCAL",
          "routine": "2012",
          "title": "Cadastrar Layout de Etiqueta",
          "description": "",
          "responsible": "CLIENTE",
          "videos": []
        },
        {
          "id": "e5-t90",
          "group": "FISCAL",
          "routine": "212",
          "title": "Associar Tributação de Produtos - Entradas",
          "description": "",
          "responsible": "CLIENTE",
          "videos": [
            {
              "title": "212 - Cadastrar Trib. Entrada - Parte I",
              "url": "https://www.youtube.com/watch?v=kE-JJxEeapU&list=PLXa8l0dq5zRmer_tpTtBkI7pJD5ZwbFT_"
            },
            {
              "title": "212 - Cadastrar Trib. Entrada - Parte II",
              "url": "https://www.youtube.com/watch?v=lMhwGCFWgxY&list=PLXa8l0dq5zRmer_tpTtBkI7pJD5ZwbFT_"
            },
            {
              "title": "212 - Cadastrar Trib. Entrada - Parte III",
              "url": "https://www.youtube.com/watch?v=P1TGxDg1-0s&list=PLXa8l0dq5zRmer_tpTtBkI7pJD5ZwbFT_"
            },
            {
              "title": "212 - Cadastrar Trib. Entrada - Parte IV",
              "url": "https://www.youtube.com/watch?v=HvBsIQJMYQo&list=PLXa8l0dq5zRmer_tpTtBkI7pJD5ZwbFT_"
            },
            {
              "title": "212 - Cadastrar Trib. Entrada - Parte V",
              "url": "https://www.youtube.com/watch?v=xsHKN-Ya9jE&list=PLXa8l0dq5zRmer_tpTtBkI7pJD5ZwbFT_"
            },
            {
              "title": "212 - Cadastrar Trib. Entrada - Parte VI",
              "url": "https://www.youtube.com/watch?v=225yxrKYTQo&list=PLXa8l0dq5zRmer_tpTtBkI7pJD5ZwbFT_"
            },
            {
              "title": "212 - Cadastrar Trib. Entrada - Parte VII",
              "url": "https://www.youtube.com/watch?v=1tbXCwsSLiA&list=PLXa8l0dq5zRmer_tpTtBkI7pJD5ZwbFT_"
            }
          ]
        },
        {
          "id": "e5-t91",
          "group": "PARÂMETROS GERAIS",
          "routine": "132",
          "title": "Parâmetros da Presidência",
          "description": "",
          "responsible": "CLIENTE",
          "videos": [
            {
              "title": "132 - Parâmetros da presidência",
              "url": "https://www.youtube.com/watch?v=0m6PGZVigeA&list=PLXa8l0dq5zRmer_tpTtBkI7pJD5ZwbFT_"
            },
            {
              "title": "132 - Produção automática por demanda",
              "url": "https://www.youtube.com/watch?v=fDgfRvFTW_0&list=PLXa8l0dq5zRmdNRw-zHJO3gzhcRt3km2k"
            }
          ]
        },
        {
          "id": "e5-t92",
          "group": "PARÂMETROS GERAIS",
          "routine": "532",
          "title": "Cadastrar Parâmetros Gerais do Sistema",
          "description": "",
          "responsible": "CLIENTE",
          "videos": [
            {
              "title": "532 - Cadastrar Parâmetro do Sistema",
              "url": "https://www.youtube.com/watch?v=XkDqYcbJSdk&list=PLXa8l0dq5zRmer_tpTtBkI7pJD5ZwbFT_"
            }
          ]
        },
        {
          "id": "e5-t93",
          "group": "LAYOUTS E INTEGRAÇÕES",
          "routine": "534",
          "title": "Cadastrar Layouts Matriciais",
          "description": "",
          "responsible": "CLIENTE",
          "videos": []
        },
        {
          "id": "e5-t94",
          "group": "LAYOUTS E INTEGRAÇÕES",
          "routine": "1521",
          "title": "Cadastrar Layouts para Integração Bancária",
          "description": "",
          "responsible": "CLIENTE",
          "videos": [
            {
              "title": "1521 - Layout integração bancária",
              "url": "https://www.youtube.com/watch?v=tmGUCtFr8Wo&list=PLXa8l0dq5zRmer_tpTtBkI7pJD5ZwbFT_"
            },
            {
              "title": "1521 - Layout integração bancária",
              "url": "https://www.youtube.com/watch?v=ay6ja8wko-g&list=PLXa8l0dq5zRmdNRw-zHJO3gzhcRt3km2k"
            }
          ]
        },
        {
          "id": "e5-t95",
          "group": "MIGRAÇÃO",
          "routine": "",
          "title": "Gerar Dados para Migração",
          "description": "",
          "responsible": "CLIENTE",
          "videos": [],
          "noVideo": true
        },
        {
          "id": "e5-t96",
          "group": "MIGRAÇÃO",
          "routine": "",
          "title": "Validar Estrutura de Arquivo TXT",
          "description": "",
          "responsible": "CLIENTE",
          "videos": [],
          "noVideo": true
        },
        {
          "id": "e5-t97",
          "group": "MIGRAÇÃO",
          "routine": "",
          "title": "Enviar os arquivos de dados Help Desk da Totvs",
          "description": "",
          "responsible": "CLIENTE",
          "videos": [],
          "noVideo": true
        },
        {
          "id": "e5-t98",
          "group": "MIGRAÇÃO",
          "routine": "",
          "title": "Conferências",
          "description": "",
          "responsible": "CLIENTE",
          "videos": [],
          "noVideo": true
        }
      ],
      "startDay": 36,
      "endDay": 96
    },
    {
      "number": 6,
      "id": "treinamento-essencial-1",
      "title": "Treinamento Essencial 1",
      "responsible": "TOTVS / CLIENTE",
      "durationLabel": "5 dias",
      "durationDays": 5,
      "summary": "Treinamento Essencial I Distribuidor (aproximadamente 32h + 5º dia de revisão) cobrindo compras, recebimento, vendas, expedição, faturamento, financeiro e fiscal.",
      "objective": "Transferir o conhecimento operacional das rotinas essenciais do WinThor em 4 dias de conteúdo prático + 1 dia dedicado à revisão do treinamento.",
      "tasks": [
        {
          "id": "e6-t1",
          "group": "1º DIA",
          "routine": "",
          "title": "Boas vindas",
          "description": "Recepção dos participantes",
          "responsible": "TOTVS / CLIENTE",
          "videos": []
        },
        {
          "id": "e6-t2",
          "group": "1º DIA",
          "routine": "",
          "title": "Apresentação do Winthor",
          "description": "Apresentar o Winthor",
          "responsible": "TOTVS / CLIENTE",
          "videos": []
        },
        {
          "id": "e6-t3",
          "group": "1º DIA",
          "routine": "220",
          "title": "Digitar Pedido de Compra",
          "description": "Digitar Pedido de compra; Sugestão de Compra; Imprimir Pedido de Compra",
          "responsible": "TOTVS / CLIENTE",
          "videos": [
            {
              "title": "220 - Digitar Pedido Compra - Parte I",
              "url": "https://www.youtube.com/watch?v=yVSXiY1AShc&list=PLXa8l0dq5zRmer_tpTtBkI7pJD5ZwbFT_"
            },
            {
              "title": "220 - Digitar Pedido Compra - Parte II",
              "url": "https://www.youtube.com/watch?v=s6A1WkAhqEs&list=PLXa8l0dq5zRmer_tpTtBkI7pJD5ZwbFT_"
            },
            {
              "title": "220 - Digitar Pedido Compra - Parte III",
              "url": "https://www.youtube.com/watch?v=6qZasGaEtgw&list=PLXa8l0dq5zRmer_tpTtBkI7pJD5ZwbFT_"
            },
            {
              "title": "220 - Digitar Pedido Compra - Parte IV",
              "url": "https://www.youtube.com/watch?v=o5devt4kgx0&list=PLXa8l0dq5zRmer_tpTtBkI7pJD5ZwbFT_"
            },
            {
              "title": "220 - Digitar Pedido Compra - Parte V",
              "url": "https://www.youtube.com/watch?v=SkYQ8TSGhBQ&list=PLXa8l0dq5zRmer_tpTtBkI7pJD5ZwbFT_"
            },
            {
              "title": "220 - Digitar Pedido Compra - Parte VI",
              "url": "https://www.youtube.com/watch?v=XCHW_CpyGpE&list=PLXa8l0dq5zRmer_tpTtBkI7pJD5ZwbFT_"
            },
            {
              "title": "220 - Digitar Pedido Compra - Parte VII",
              "url": "https://www.youtube.com/watch?v=JNZQVINRKaY&list=PLXa8l0dq5zRmer_tpTtBkI7pJD5ZwbFT_"
            }
          ]
        },
        {
          "id": "e6-t4",
          "group": "1º DIA",
          "routine": "1301",
          "title": "Receber Mercadoria",
          "description": "Lançar Nota de Entrada de Mercadoria; Imprimir Espelho da Entrada; Imprimir Relatório de Notas de Entrada; Cancelar Nota de Entrada",
          "responsible": "TOTVS / CLIENTE",
          "videos": [
            {
              "title": "1301 - Receber Mercadoria - Parte I",
              "url": "https://www.youtube.com/watch?v=quR-MWS2sKk&list=PLXa8l0dq5zRmer_tpTtBkI7pJD5ZwbFT_"
            },
            {
              "title": "1301 - Receber Mercadoria - Parte II",
              "url": "https://www.youtube.com/watch?v=cF0beaLOm-0&list=PLXa8l0dq5zRmer_tpTtBkI7pJD5ZwbFT_"
            },
            {
              "title": "1301 - Receber Mercadoria - Parte III",
              "url": "https://www.youtube.com/watch?v=iHuEN9leQ68&list=PLXa8l0dq5zRmer_tpTtBkI7pJD5ZwbFT_"
            },
            {
              "title": "1301 - Entrada de Mercadoria tipo \"S\"",
              "url": "https://www.youtube.com/watch?v=WQnXLFDVBNU&list=PLXa8l0dq5zRn1y67NWRdKSMCCllm7Dh37"
            },
            {
              "title": "1301 - Entrada de Mercadoria tipo \"R\"",
              "url": "https://www.youtube.com/watch?v=zqXzfAjAPBs&list=PLXa8l0dq5zRn1y67NWRdKSMCCllm7Dh37"
            },
            {
              "title": "1301 - Processo de conta e ordem",
              "url": "https://www.youtube.com/watch?v=2tGTpkUd0gQ&list=PLXa8l0dq5zRmdNRw-zHJO3gzhcRt3km2k"
            }
          ]
        },
        {
          "id": "e6-t5",
          "group": "1º DIA",
          "routine": "1095",
          "title": "Manifestação",
          "description": "Manifestação de Destinatário",
          "responsible": "TOTVS / CLIENTE",
          "videos": [
            {
              "title": "1095 - Processo de Manifestação de NF-e",
              "url": "https://www.youtube.com/watch?v=BW_WUgkG0VA&list=PLXa8l0dq5zRmdNRw-zHJO3gzhcRt3km2k"
            }
          ]
        },
        {
          "id": "e6-t6",
          "group": "1º DIA",
          "routine": "1106",
          "title": "Montar Bônus",
          "description": "Gerar Bônus de Conferência; Imprimir Bônus de Conferência; Digitar Bônus de Conferência; Verificar Divergência no Bônus; Fechar Bônus de Conferência; Consultar Bônus de Conferência; Cancelar Bônus de Conferência",
          "responsible": "TOTVS / CLIENTE",
          "videos": [
            {
              "title": "How To | Dicas sobre o Processo de Recebimento rotina 1106 #TOTVS_Distribuição_Linha_Winthor",
              "url": "https://www.youtube.com/watch?v=kGc4ATC4S5A"
            },
            {
              "title": "TOTVS Distribuição e Varejo (Linha WinThor) | Fluxo de Compras | Montar Bônus (Rotina 1106)",
              "url": "https://www.youtube.com/watch?v=JAOrixml7IA"
            }
          ]
        },
        {
          "id": "e6-t7",
          "group": "1º DIA",
          "routine": "1302",
          "title": "Devolução a Fornecedor",
          "description": "Lançar nota de devolução de fornecedor; Imprimir Nota de Devolução a Fornecedor; Imprimir Espelho da Devolução a Fornecedor; Cancelar Nota de Devolução a Fornecedor; Imprimir Relatório Devolução Fornecedor",
          "responsible": "TOTVS / CLIENTE",
          "videos": [
            {
              "title": "TOTVS Distribuição e Varejo (Linha WinThor) | Fluxo de Compras | Devolução Fornecedor (Rotina 1302)",
              "url": "https://www.youtube.com/watch?v=TqKBB4_741Y"
            }
          ]
        },
        {
          "id": "e6-t8",
          "group": "2º DIA",
          "routine": "201",
          "title": "Precificar Produto",
          "description": "Precificar Produtos; Sugestão de Preço; Atualização de tabela de preço",
          "responsible": "TOTVS / CLIENTE",
          "videos": [
            {
              "title": "TOTVS Distribuição e Varejo (Linha WinThor) | Fluxo de Compras | Precificar Produto (Rotina 201)",
              "url": "https://www.youtube.com/watch?v=0vsJXkJMUhM"
            },
            {
              "title": "Rotina 201",
              "url": "https://www.youtube.com/watch?v=TMuH3EI4b4E"
            }
          ]
        },
        {
          "id": "e6-t9",
          "group": "2º DIA",
          "routine": "266",
          "title": "Bloquear Produtos no Estoque e 552 - Atualização Diária II",
          "description": "Bloquear / Desbloquear Produtos",
          "responsible": "TOTVS / CLIENTE",
          "videos": []
        },
        {
          "id": "e6-t10",
          "group": "2º DIA",
          "routine": "",
          "title": "Revisão e Avaliação",
          "description": "Avaliação I",
          "responsible": "TOTVS / CLIENTE",
          "videos": []
        },
        {
          "id": "e6-t11",
          "group": "2º DIA",
          "routine": "316",
          "title": "Digitar Pedido de Venda",
          "description": "Registrar Pedido de Venda",
          "responsible": "TOTVS / CLIENTE",
          "videos": [
            {
              "title": "316 - Venda Manifesto",
              "url": "https://www.youtube.com/watch?v=ARfSi-Ump2M&list=PLXa8l0dq5zRmdNRw-zHJO3gzhcRt3km2k"
            }
          ]
        },
        {
          "id": "e6-t12",
          "group": "2º DIA",
          "routine": "301",
          "title": "Autorizar Preço de Venda",
          "description": "Autorizar Desconto",
          "responsible": "TOTVS / CLIENTE",
          "videos": [
            {
              "title": "301 - Autorizar Preço de Venda",
              "url": "https://www.youtube.com/watch?v=eCuJ9ZsrE4w"
            }
          ]
        },
        {
          "id": "e6-t13",
          "group": "2º DIA",
          "routine": "336",
          "title": "Alterar Pedido de Venda",
          "description": "Alterar pedido de venda",
          "responsible": "TOTVS / CLIENTE",
          "videos": [
            {
              "title": "How To - Ratear Estoque Disponível (Rotina 336)",
              "url": "https://www.youtube.com/watch?v=mJSVJfmISoA"
            },
            {
              "title": "How To - Gravar Motivo de Bloqueio ao Cadastrar/Liberar Pedido (Rotina 316 e 336)",
              "url": "https://www.youtube.com/watch?v=Dej9dbbDRMQ"
            }
          ]
        },
        {
          "id": "e6-t14",
          "group": "2º DIA",
          "routine": "",
          "title": "Expedição",
          "description": "Explicar a diferença entre os processos de Expedição",
          "responsible": "TOTVS / CLIENTE",
          "videos": []
        },
        {
          "id": "e6-t15",
          "group": "2º DIA",
          "routine": "901",
          "title": "Montar Carga",
          "description": "Montagem de carga no processo de expedir pedidos por carga",
          "responsible": "TOTVS / CLIENTE",
          "videos": [
            {
              "title": "Rotina 901",
              "url": "https://www.youtube.com/watch?v=4Zu9MYcBX2I"
            }
          ]
        },
        {
          "id": "e6-t16",
          "group": "2º DIA",
          "routine": "967",
          "title": "Consultar Carregamento",
          "description": "Consulta de carregamentos, suas montagens, faturamentos e respectivos acertos",
          "responsible": "TOTVS / CLIENTE",
          "videos": [
            {
              "title": "967 - Consultar Carregamento",
              "url": "https://www.youtube.com/watch?v=n09urdxeuDs"
            }
          ]
        },
        {
          "id": "e6-t17",
          "group": "2º DIA",
          "routine": "902",
          "title": "Mapa de Separação por rua",
          "description": "Emitir mapa de separação de carga por rua",
          "responsible": "TOTVS / CLIENTE",
          "videos": [
            {
              "title": "902 - Emitir Mapa de Separação por Carregamento",
              "url": "https://www.youtube.com/watch?v=fFP7RsM0J00"
            }
          ]
        },
        {
          "id": "e6-t18",
          "group": "2º DIA",
          "routine": "938",
          "title": "Emitir Mapa de Separação por Pedido",
          "description": "",
          "responsible": "TOTVS / CLIENTE",
          "videos": [
            {
              "title": "938 - Emitir Mapa de Separação de Pedido por Rua",
              "url": "https://www.youtube.com/watch?v=fcQGBlevHwc"
            }
          ]
        },
        {
          "id": "e6-t19",
          "group": "2º DIA",
          "routine": "1401",
          "title": "Corte por carga",
          "description": "Realizar corte informando o número do carregamento",
          "responsible": "TOTVS / CLIENTE",
          "videos": [
            {
              "title": "1401 - Lançar Corte (por Carregamento)",
              "url": "https://www.youtube.com/watch?v=_Y_dTnQPRC4"
            }
          ]
        },
        {
          "id": "e6-t20",
          "group": "2º DIA",
          "routine": "932",
          "title": "Corte por pedido de venda",
          "description": "Realizar corte de produtos por pedido",
          "responsible": "TOTVS / CLIENTE",
          "videos": [
            {
              "title": "932 - Lançar Corte por Pedido de Venda",
              "url": "https://www.youtube.com/watch?v=55IeQF3Mpa4"
            }
          ]
        },
        {
          "id": "e6-t21",
          "group": "2º DIA",
          "routine": "936",
          "title": "Conferir separação do pedido",
          "description": "Realizar conferência do pedido separado e corte de produtos por pedido",
          "responsible": "TOTVS / CLIENTE",
          "videos": [
            {
              "title": "936 - Conferir Separação por Pedido",
              "url": "https://www.youtube.com/watch?v=b_qtUExizBE"
            }
          ]
        },
        {
          "id": "e6-t22",
          "group": "3º DIA",
          "routine": "1432",
          "title": "Gerar Faturamento Balcão Reserva",
          "description": "Faturar os pedidos de origem de venda balcão reserva",
          "responsible": "TOTVS / CLIENTE",
          "videos": [
            {
              "title": "1432 - Gerar Faturamento do Balcão Reserva",
              "url": "https://www.youtube.com/watch?v=CQZXIxQMkyU"
            }
          ]
        },
        {
          "id": "e6-t23",
          "group": "3º DIA",
          "routine": "1402",
          "title": "Faturar Pedido",
          "description": "Faturar os pedidos de venda de origem telemarketing ou de venda assistida para entrega",
          "responsible": "TOTVS / CLIENTE",
          "videos": [
            {
              "title": "1402 - Gerar Faturamento",
              "url": "https://www.youtube.com/watch?v=2jLNC4T7bd8"
            }
          ]
        },
        {
          "id": "e6-t24",
          "group": "3º DIA",
          "routine": "1452",
          "title": "Emissão de Documento Fiscal eletrônico",
          "description": "Emitir nota fiscal eletrônica",
          "responsible": "TOTVS / CLIENTE",
          "videos": [
            {
              "title": "1452 - Documento Fiscal Eletrônico P1",
              "url": "https://www.youtube.com/watch?v=sFblHJwjfUA&list=PLXa8l0dq5zRmdNRw-zHJO3gzhcRt3km2k"
            },
            {
              "title": "1452 - Documento Fiscal Eletrônico P2",
              "url": "https://www.youtube.com/watch?v=kXcFkbNV9rg&list=PLXa8l0dq5zRmdNRw-zHJO3gzhcRt3km2k"
            }
          ]
        },
        {
          "id": "e6-t25",
          "group": "3º DIA",
          "routine": "1504",
          "title": "Emitir boleto bancário laser",
          "description": "Emissão de boleto bancário",
          "responsible": "TOTVS / CLIENTE",
          "videos": [
            {
              "title": "1504 - Imprimir Boletos Bancários",
              "url": "https://www.youtube.com/watch?v=l0Nw9NRC8pk"
            }
          ]
        },
        {
          "id": "e6-t26",
          "group": "3º DIA",
          "routine": "1407",
          "title": "Romaneio",
          "description": "Emitir documento que auxiliará o motorista na entrega",
          "responsible": "TOTVS / CLIENTE",
          "videos": [
            {
              "title": "1407 - Romaneio Simplificado",
              "url": "https://www.youtube.com/watch?v=2cHfkJ_VUkw"
            }
          ]
        },
        {
          "id": "e6-t27",
          "group": "3º DIA",
          "routine": "",
          "title": "Revisão e Avaliação",
          "description": "Avaliação II",
          "responsible": "TOTVS / CLIENTE",
          "videos": []
        },
        {
          "id": "e6-t28",
          "group": "3º DIA",
          "routine": "1303",
          "title": "Devolução de Cliente",
          "description": "Receber devolução de cliente",
          "responsible": "TOTVS / CLIENTE",
          "videos": [
            {
              "title": "How to - Como realizar devolução na rotina 1303 com Nota Fiscal própria?",
              "url": "https://www.youtube.com/watch?v=SlYIv1sboCk"
            },
            {
              "title": "How to - Como realizar devolução de venda com nota fiscal de cliente na rotina 1303?",
              "url": "https://www.youtube.com/watch?v=ZHXcwVAtkSY"
            }
          ]
        },
        {
          "id": "e6-t29",
          "group": "3º DIA",
          "routine": "410",
          "title": "Acerto de caixa/ carga",
          "description": "Acerto do carregamento ou das vendas de origem Balcão e Venda assistida",
          "responsible": "TOTVS / CLIENTE",
          "videos": [
            {
              "title": "Aprenda a fazer o fechamento de cargas na rotina 410 do ERP WinThor de maneira correta",
              "url": "https://www.youtube.com/watch?v=bAQ-2CLZFmE"
            },
            {
              "title": "Aprenda a fazer o fechamento de caixas na rotina 410 do ERP WinThor de maneira correta",
              "url": "https://www.youtube.com/watch?v=t4LMXztXFMQ"
            }
          ]
        },
        {
          "id": "e6-t30",
          "group": "3º DIA",
          "routine": "1228",
          "title": "Agrupamento de contas a receber",
          "description": "Agrupar e desdobrar títulos a receber",
          "responsible": "TOTVS / CLIENTE",
          "videos": [
            {
              "title": "1228 - Agrupamento de Contas a Receber",
              "url": "https://www.youtube.com/watch?v=dJTQiembifY"
            }
          ]
        },
        {
          "id": "e6-t31",
          "group": "3º DIA",
          "routine": "1207",
          "title": "Baixar Títulos",
          "description": "Realizar manualmente a baixa de títulos recebidos",
          "responsible": "TOTVS / CLIENTE",
          "videos": [
            {
              "title": "1207 - Baixar Título",
              "url": "https://www.youtube.com/watch?v=KHw0ct6dqA8"
            }
          ]
        },
        {
          "id": "e6-t32",
          "group": "3º DIA",
          "routine": "1209",
          "title": "Estorno de baixa",
          "description": "Estorno títulos baixados",
          "responsible": "TOTVS / CLIENTE",
          "videos": [
            {
              "title": "1209 - Estornar Baixa de Títulos",
              "url": "https://www.youtube.com/watch?v=cGPQYHugSfw"
            }
          ]
        },
        {
          "id": "e6-t33",
          "group": "3º DIA",
          "routine": "1231",
          "title": "Prorrogação de Títulos",
          "description": "Prorrogar títulos a receber",
          "responsible": "TOTVS / CLIENTE",
          "videos": [
            {
              "title": "1231 - Prorrogar Títulos",
              "url": "https://www.youtube.com/watch?v=jk9H1JDL__0"
            }
          ]
        },
        {
          "id": "e6-t34",
          "group": "3º DIA",
          "routine": "1203",
          "title": "Extrato de clientes",
          "description": "Informação alimentada por várias outras onde tenho um extrato do cliente",
          "responsible": "TOTVS / CLIENTE",
          "videos": [
            {
              "title": "1203 - Definir Limite de Crédito Cobrança",
              "url": "https://www.youtube.com/watch?v=BwEc1Zsam3Y&list=PLXa8l0dq5zRmer_tpTtBkI7pJD5ZwbFT_"
            }
          ]
        },
        {
          "id": "e6-t35",
          "group": "3º DIA",
          "routine": "1501",
          "title": "Gerar Arquivo magnético de remessa CNAB 400",
          "description": "Gerar arquivo magnético CNAB 400 para envio ao banco",
          "responsible": "TOTVS / CLIENTE",
          "videos": [
            {
              "title": "1501 - Gerar Arquivo de Remessa CNAB400",
              "url": "https://www.youtube.com/watch?v=I3y8sB4_slg"
            }
          ]
        },
        {
          "id": "e6-t36",
          "group": "3º DIA",
          "routine": "1502",
          "title": "Baixar arquivo magnético CNAB 400",
          "description": "Leitura do arquivo magnético enviado pelo banco com informações referentes aos boletos pagos",
          "responsible": "TOTVS / CLIENTE",
          "videos": [
            {
              "title": "1502 - Baixar Arquivo de Retorno CNAB400",
              "url": "https://www.youtube.com/watch?v=NfcsvIwPmmU"
            }
          ]
        },
        {
          "id": "e6-t37",
          "group": "4º DIA",
          "routine": "749",
          "title": "Inclusão no lançamento do contas a pagar",
          "description": "Incluir títulos a pagar não provenientes de compra de mercadoria para revenda",
          "responsible": "TOTVS / CLIENTE",
          "videos": []
        },
        {
          "id": "e6-t38",
          "group": "4º DIA",
          "routine": "750",
          "title": "Consultar/Alterar títulos a pagar",
          "description": "Consultar e editar os títulos a pagar",
          "responsible": "TOTVS / CLIENTE",
          "videos": []
        },
        {
          "id": "e6-t39",
          "group": "4º DIA",
          "routine": "744",
          "title": "Prorrogar título a pagar",
          "description": "Prorrogar títulos a pagar",
          "responsible": "TOTVS / CLIENTE",
          "videos": []
        },
        {
          "id": "e6-t40",
          "group": "4º DIA",
          "routine": "737",
          "title": "Desdobrar títulos a pagar",
          "description": "Agrupar e desdobrar títulos a pagar",
          "responsible": "TOTVS / CLIENTE",
          "videos": [
            {
              "title": "737 - Desdobrar/Agrupar Título a Pagar",
              "url": "https://www.youtube.com/watch?v=0fSE27eKdW4"
            }
          ]
        },
        {
          "id": "e6-t41",
          "group": "4º DIA",
          "routine": "775",
          "title": "Gerir Contas a Pagar",
          "description": "Criar Cheque para Pagamento de Títulos; Assinar Cheque; Imprimir Cheque; Baixar Cheque; Montar Borderô de Pagamento de Títulos; Manutenção em Borderô; Assinar Borderô; Cancelar Cheque; Imprimir Borderô; Cancelar Borderô; Baixar Borderô; Cancelar borderô já baixado; Baixar Caixa/Banco",
          "responsible": "TOTVS / CLIENTE",
          "videos": [
            {
              "title": "Rotina 775 - Lançar Contas a Pagar (Caixinha)",
              "url": "https://www.youtube.com/watch?v=H1cQTxaFuss"
            }
          ]
        },
        {
          "id": "e6-t42",
          "group": "4º DIA",
          "routine": "631",
          "title": "Lançamento de Despesas e receitas",
          "description": "Lançar Despesas Direto em Caixa; Lançar Receitas Direto em Caixa",
          "responsible": "TOTVS / CLIENTE",
          "videos": []
        },
        {
          "id": "e6-t43",
          "group": "4º DIA",
          "routine": "632",
          "title": "Transferir numerários",
          "description": "Transferência de numerários entre caixas/bancos",
          "responsible": "TOTVS / CLIENTE",
          "videos": []
        },
        {
          "id": "e6-t44",
          "group": "4º DIA",
          "routine": "604",
          "title": "Conciliar",
          "description": "Conciliação de caixas/bancos",
          "responsible": "TOTVS / CLIENTE",
          "videos": [
            {
              "title": "Rotina 604",
              "url": "https://www.youtube.com/watch?v=gPReUu4VbRc"
            }
          ]
        },
        {
          "id": "e6-t45",
          "group": "4º DIA",
          "routine": "614",
          "title": "Vales",
          "description": "Lançar, baixar, transferir e emitir vales; Lançar Vales para Funcionários; Imprimir Vales; Imprimir Extrato Vales; Transferir vales entre funcionários; Prorrogar Vales; Baixar Vales de Funcionários",
          "responsible": "TOTVS / CLIENTE",
          "videos": []
        },
        {
          "id": "e6-t46",
          "group": "4º DIA",
          "routine": "820",
          "title": "Atualização de dados de sistema",
          "description": "Atualização diária, semanal e contempla funcionalidades da rotina 880",
          "responsible": "TOTVS / CLIENTE",
          "videos": []
        },
        {
          "id": "e6-t47",
          "group": "4º DIA",
          "routine": "504",
          "title": "Atualização Diária I",
          "description": "Atualização realizada diariamente",
          "responsible": "TOTVS / CLIENTE",
          "videos": [
            {
              "title": "Rotina 504",
              "url": "https://www.youtube.com/watch?v=JRsBeNmNMEM"
            }
          ]
        },
        {
          "id": "e6-t48",
          "group": "4º DIA",
          "routine": "552",
          "title": "Atualização Diária II",
          "description": "Atualização realizada semanalmente, no mínimo",
          "responsible": "TOTVS / CLIENTE",
          "videos": [
            {
              "title": "Dica 1#  WinThor - Agendamento de Atualizações Semanal e Mensal - Rotina 880  (552 e 506)",
              "url": "https://www.youtube.com/watch?v=E_Ai5YwQP_8"
            }
          ]
        },
        {
          "id": "e6-t49",
          "group": "4º DIA",
          "routine": "506",
          "title": "Atualização Mensal",
          "description": "Atualização realizada mensalmente",
          "responsible": "TOTVS / CLIENTE",
          "videos": [
            {
              "title": "Dica 1#  WinThor - Agendamento de Atualizações Semanal e Mensal - Rotina 880  (552 e 506)",
              "url": "https://www.youtube.com/watch?v=E_Ai5YwQP_8"
            }
          ]
        },
        {
          "id": "e6-t50",
          "group": "4º DIA",
          "routine": "1000",
          "title": "Processamentos Fiscais",
          "description": "Realizar o fechamento dos livros fiscais",
          "responsible": "TOTVS / CLIENTE",
          "videos": [
            {
              "title": "1000 - Processamentos fiscais",
              "url": "https://www.youtube.com/watch?v=p2s6m_DgDyM&list=PLXa8l0dq5zRmdNRw-zHJO3gzhcRt3km2k"
            }
          ]
        },
        {
          "id": "e6-t51",
          "group": "4º DIA",
          "routine": "1097",
          "title": "SPED",
          "description": "Noções gerais para geração do SPED",
          "responsible": "TOTVS / CLIENTE",
          "videos": [
            {
              "title": "1097 - Geração do arquivo SPED P1",
              "url": "https://www.youtube.com/watch?v=jH-3Ra1bpVI&list=PLXa8l0dq5zRmdNRw-zHJO3gzhcRt3km2k"
            },
            {
              "title": "1097 - Geração do arquivo SPED P2",
              "url": "https://www.youtube.com/watch?v=qGGi2wBRCTM&list=PLXa8l0dq5zRmdNRw-zHJO3gzhcRt3km2k"
            }
          ]
        },
        {
          "id": "e6-t52",
          "group": "4º DIA",
          "routine": "",
          "title": "Revisão e Avaliação",
          "description": "Avaliação III",
          "responsible": "TOTVS / CLIENTE",
          "videos": []
        },
        {
          "id": "e6-t53",
          "group": "5º DIA",
          "routine": "",
          "title": "Revisão do treinamento",
          "description": "",
          "responsible": "TOTVS / CLIENTE",
          "videos": []
        }
      ],
      "startDay": 96,
      "endDay": 101
    },
    {
      "number": 14,
      "id": "parametrizacao-wms",
      "isWms": true,
      "title": "Parametrização do WMS",
      "responsible": "TOTVS / CLIENTE",
      "durationLabel": "1 mês",
      "durationDays": 30,
      "summary": "Parametrização completa do módulo WMS WinThor: atualização de versão/banco/procedures, usuários e perfis de operação, endereçamento, dados logísticos, picking via RF e layouts.",
      "objective": "Configurar e validar toda a estrutura logística, usuários, perfis, endereços, parâmetros (1795) e layouts necessários para a operação do WMS WinThor. Escopo opcional vinculado à flag WMS do projeto.",
      "tasks": [
        {
          "id": "wms-p1-t1",
          "group": "PARAMETRIZAÇÃO",
          "routine": "579",
          "title": "Atualizar Versão Winthor",
          "description": "",
          "responsible": "TOTVS / CLIENTE",
          "videos": [
            {
              "title": "01.02.01 Atualizar Tabelas, Parâmetros Filial, Cadastro de Usuário",
              "url": "https://www.youtube.com/watch?v=RHJTd5ErVmc&list=PLXa8l0dq5zRn9hMgPmB4AVWKBpGSxXpKN"
            },
            {
              "title": "Atualizar Banco de Dados e Objetos no CCW - 1700 e 814",
              "url": "https://www.youtube.com/watch?v=mqg68G4XNVI&list=PLXa8l0dq5zRn9hMgPmB4AVWKBpGSxXpKN"
            }
          ]
        },
        {
          "id": "wms-p1-t2",
          "group": "PARAMETRIZAÇÃO",
          "routine": "560",
          "title": "Atualizar Banco de Dados",
          "description": "",
          "responsible": "TOTVS / CLIENTE",
          "videos": [
            {
              "title": "560 - Atualizar Banco de Dados",
              "url": "https://www.youtube.com/watch?v=EgKVkxCZyeo&list=PLXa8l0dq5zRmer_tpTtBkI7pJD5ZwbFT_"
            },
            {
              "title": "Atualizar Banco de Dados e Objetos no CCW - 1700 e 814",
              "url": "https://www.youtube.com/watch?v=mqg68G4XNVI&list=PLXa8l0dq5zRn9hMgPmB4AVWKBpGSxXpKN"
            }
          ]
        },
        {
          "id": "wms-p1-t3",
          "group": "PARAMETRIZAÇÃO",
          "routine": "500",
          "title": "Atualizar Procedures Gerais",
          "description": "",
          "responsible": "TOTVS / CLIENTE",
          "videos": [
            {
              "title": "500 - Atualizar Procedure",
              "url": "https://www.youtube.com/watch?v=C7n66ajsuMA&list=PLXa8l0dq5zRmer_tpTtBkI7pJD5ZwbFT_"
            }
          ]
        },
        {
          "id": "wms-p1-t4",
          "group": "PARAMETRIZAÇÃO",
          "routine": "132",
          "title": "Parâmetros da Presidência",
          "description": "",
          "responsible": "TOTVS / CLIENTE",
          "videos": [
            {
              "title": "132 - Parâmetros da presidência",
              "url": "https://www.youtube.com/watch?v=0m6PGZVigeA&list=PLXa8l0dq5zRmer_tpTtBkI7pJD5ZwbFT_"
            }
          ]
        },
        {
          "id": "wms-p1-t5",
          "group": "USUÁRIOS",
          "routine": "528",
          "title": "Cadastrar setores / usuários",
          "description": "",
          "responsible": "TOTVS / CLIENTE",
          "videos": [
            {
              "title": "528 - Cadastrar Func/Setor - Parte I",
              "url": "https://www.youtube.com/watch?v=3uj56rG2YTk&list=PLXa8l0dq5zRmer_tpTtBkI7pJD5ZwbFT_"
            },
            {
              "title": "528 - Cadastrar Func/Setor - Parte II",
              "url": "https://www.youtube.com/watch?v=1fYnrnq0hC0&list=PLXa8l0dq5zRmer_tpTtBkI7pJD5ZwbFT_"
            },
            {
              "title": "528 - Cadastrar Func/Setor - Parte III",
              "url": "https://www.youtube.com/watch?v=gDA4mjp93pU&list=PLXa8l0dq5zRmer_tpTtBkI7pJD5ZwbFT_"
            },
            {
              "title": "Cadastrar Perfil de Operação, Setores e Usuários 1775 e 528",
              "url": "https://www.youtube.com/watch?v=WxmmjfB5TQA&list=PLXa8l0dq5zRn9hMgPmB4AVWKBpGSxXpKN"
            }
          ]
        },
        {
          "id": "wms-p1-t6",
          "group": "USUÁRIOS",
          "routine": "530",
          "title": "Permitir Acesso à Rotina",
          "description": "",
          "responsible": "TOTVS / CLIENTE",
          "videos": [
            {
              "title": "530 - Permitir Acesso a Rotina - Parte I",
              "url": "https://www.youtube.com/watch?v=mr1ePm1ehMM&list=PLXa8l0dq5zRmer_tpTtBkI7pJD5ZwbFT_"
            },
            {
              "title": "530 - Permitir Acesso a Rotina - Parte II",
              "url": "https://www.youtube.com/watch?v=evIuvjfzCvo&list=PLXa8l0dq5zRmer_tpTtBkI7pJD5ZwbFT_"
            }
          ]
        },
        {
          "id": "wms-p1-t7",
          "group": "USUÁRIOS",
          "routine": "1775",
          "title": "Cadastrar Perfil de Operação",
          "description": "",
          "responsible": "TOTVS / CLIENTE",
          "videos": [
            {
              "title": "Cadastrar Perfil de Operação, Setores e Usuários 1775 e 528",
              "url": "https://www.youtube.com/watch?v=WxmmjfB5TQA&list=PLXa8l0dq5zRn9hMgPmB4AVWKBpGSxXpKN"
            }
          ]
        },
        {
          "id": "wms-p1-t8",
          "group": "USUÁRIOS",
          "routine": "1784",
          "title": "Cadastrar Grupos de Operação",
          "description": "",
          "responsible": "TOTVS / CLIENTE",
          "videos": [
            {
              "title": "Cadastrar Grupo de Estação (Flow Rack) - Rotina 1784",
              "url": "https://www.youtube.com/watch?v=f1f_ycydeBc&list=PLXa8l0dq5zRn9hMgPmB4AVWKBpGSxXpKN"
            }
          ]
        },
        {
          "id": "wms-p1-t9",
          "group": "LOGÍSTICA",
          "routine": "1718",
          "title": "Cadastrar Tipos de Endereços",
          "description": "",
          "responsible": "TOTVS / CLIENTE",
          "videos": [
            {
              "title": "Cadastrar Tipos de Endereço - Rotina 1718",
              "url": "https://www.youtube.com/watch?v=EQPN--7-Gwg&list=PLXa8l0dq5zRn9hMgPmB4AVWKBpGSxXpKN"
            }
          ]
        },
        {
          "id": "wms-p1-t10",
          "group": "LOGÍSTICA",
          "routine": "1720",
          "title": "Cadastrar Características dos Produtos",
          "description": "",
          "responsible": "TOTVS / CLIENTE",
          "videos": [
            {
              "title": "Cadastrar Características de Produtos - Rotina 1720",
              "url": "https://www.youtube.com/watch?v=1X-Phpe3umA&list=PLXa8l0dq5zRn9hMgPmB4AVWKBpGSxXpKN"
            }
          ]
        },
        {
          "id": "wms-p1-t11",
          "group": "LOGÍSTICA",
          "routine": "1702",
          "title": "Cadastrar Endereços",
          "description": "",
          "responsible": "TOTVS / CLIENTE",
          "videos": [
            {
              "title": "Cadastrar Endereços - Rotina 1702 - Parte 1",
              "url": "https://www.youtube.com/watch?v=W6zssvwkYAc&list=PLXa8l0dq5zRn9hMgPmB4AVWKBpGSxXpKN"
            },
            {
              "title": "Cadastrar Endereços - Rotina 1702 - Parte 2",
              "url": "https://www.youtube.com/watch?v=6qaGsZKmFO8&list=PLXa8l0dq5zRn9hMgPmB4AVWKBpGSxXpKN"
            }
          ]
        },
        {
          "id": "wms-p1-t12",
          "group": "LOGÍSTICA",
          "routine": "1701",
          "title": "Cadastrar Dados Logísticos do Produto I",
          "description": "",
          "responsible": "TOTVS / CLIENTE",
          "videos": [
            {
              "title": "Cadastro de Dados Logísticos - Rotina 1701 - Parte 1",
              "url": "https://www.youtube.com/watch?v=8ykt0A45T8k&list=PLXa8l0dq5zRn9hMgPmB4AVWKBpGSxXpKN"
            },
            {
              "title": "Cadastro de Dados Logísticos - Rotina 1701 - Parte 2",
              "url": "https://www.youtube.com/watch?v=j1i072JS6oQ&list=PLXa8l0dq5zRn9hMgPmB4AVWKBpGSxXpKN"
            },
            {
              "title": "Cadastro de Dados Logísticos - Rotina 1701 - Parte 3",
              "url": "https://www.youtube.com/watch?v=vDfJCPJdh-U&list=PLXa8l0dq5zRn9hMgPmB4AVWKBpGSxXpKN"
            },
            {
              "title": "Cadastro de Dados Logísticos - Rotina 1701 - Parte 4",
              "url": "https://www.youtube.com/watch?v=uOh8DuMTOUU&list=PLXa8l0dq5zRn9hMgPmB4AVWKBpGSxXpKN"
            }
          ]
        },
        {
          "id": "wms-p1-t13",
          "group": "LOGÍSTICA",
          "routine": "1773",
          "title": "Auditar Dados Logísticos",
          "description": "",
          "responsible": "TOTVS / CLIENTE",
          "videos": [
            {
              "title": "Produtos com Problemas Logísticos - Rotina 1773",
              "url": "https://www.youtube.com/watch?v=jIo_E6eJ56E&list=PLXa8l0dq5zRn9hMgPmB4AVWKBpGSxXpKN"
            }
          ]
        },
        {
          "id": "wms-p1-t14",
          "group": "LOGÍSTICA",
          "routine": "1713",
          "title": "Cadastrar Erros",
          "description": "",
          "responsible": "TOTVS / CLIENTE",
          "videos": [
            {
              "title": "Cadastrar Erros - Rotina 1713",
              "url": "https://www.youtube.com/watch?v=vTWCKytuFtk&list=PLXa8l0dq5zRn9hMgPmB4AVWKBpGSxXpKN"
            }
          ]
        },
        {
          "id": "wms-p1-t15",
          "group": "LOGÍSTICA",
          "routine": "915",
          "title": "Analisar Roteirização dos Clientes",
          "description": "",
          "responsible": "TOTVS / CLIENTE",
          "videos": []
        },
        {
          "id": "wms-p1-t16",
          "group": "LOGÍSTICA",
          "routine": "521",
          "title": "Revisar Cadastro de Veículos",
          "description": "",
          "responsible": "TOTVS / CLIENTE",
          "videos": [
            {
              "title": "521 - Cadastrar Veículos",
              "url": "https://www.youtube.com/watch?v=0hJdYEy2x60&list=PLXa8l0dq5zRmer_tpTtBkI7pJD5ZwbFT_"
            }
          ]
        },
        {
          "id": "wms-p1-t17",
          "group": "LOGÍSTICA",
          "routine": "1795",
          "title": "Revisar Parâmetros do WMS (Endereço de falta e avaria)",
          "description": "",
          "responsible": "TOTVS / CLIENTE",
          "videos": [
            {
              "title": "Parâmetros WMS - Rotina 1795 - Parte 1",
              "url": "https://www.youtube.com/watch?v=gFk53K_6vqY&list=PLXa8l0dq5zRn9hMgPmB4AVWKBpGSxXpKN"
            },
            {
              "title": "Parâmetros WMS - Rotina 1795 - Parte 2",
              "url": "https://www.youtube.com/watch?v=RNzsUqSz_eI&list=PLXa8l0dq5zRn9hMgPmB4AVWKBpGSxXpKN"
            },
            {
              "title": "Parâmetros WMS - Rotina 1795 - Parte 3",
              "url": "https://www.youtube.com/watch?v=YTJlOKbdt58&list=PLXa8l0dq5zRn9hMgPmB4AVWKBpGSxXpKN"
            },
            {
              "title": "Parâmetros WMS - Rotina 1795 - Parte 4",
              "url": "https://www.youtube.com/watch?v=_GjesoiMJcQ&list=PLXa8l0dq5zRn9hMgPmB4AVWKBpGSxXpKN"
            }
          ]
        },
        {
          "id": "wms-p1-t18",
          "group": "LOGÍSTICA",
          "routine": "",
          "title": "Execução dos Processos Operacionais",
          "description": "",
          "responsible": "TOTVS / CLIENTE",
          "videos": []
        },
        {
          "id": "wms-p1-t19",
          "group": "LOGÍSTICA",
          "routine": "3706",
          "title": "Atribuir Picking no RF",
          "description": "",
          "responsible": "TOTVS / CLIENTE",
          "videos": [
            {
              "title": "Atribuir Picking no RF - Rotina 3706",
              "url": "https://www.youtube.com/watch?v=U6dmA601aB4&list=PLXa8l0dq5zRn9hMgPmB4AVWKBpGSxXpKN"
            }
          ]
        },
        {
          "id": "wms-p1-t20",
          "group": "LOGÍSTICA",
          "routine": "3708",
          "title": "Trocar Picking Venda no RF",
          "description": "",
          "responsible": "TOTVS / CLIENTE",
          "videos": [
            {
              "title": "Troca de Picking no RF - Rotina 3708",
              "url": "https://www.youtube.com/watch?v=X9KtnLyMhY8&list=PLXa8l0dq5zRn9hMgPmB4AVWKBpGSxXpKN"
            }
          ]
        },
        {
          "id": "wms-p1-t21",
          "group": "LOGÍSTICA",
          "routine": "3707",
          "title": "Transferir Picking Venda no RF",
          "description": "",
          "responsible": "TOTVS / CLIENTE",
          "videos": [
            {
              "title": "Transferir Picking no RF - Rotina 3707",
              "url": "https://www.youtube.com/watch?v=qhuNi4ACt-o&list=PLXa8l0dq5zRn9hMgPmB4AVWKBpGSxXpKN"
            }
          ]
        },
        {
          "id": "wms-p1-t22",
          "group": "LOGÍSTICA",
          "routine": "3715",
          "title": "Cadastro de Dados Logísticos pelo RF",
          "description": "",
          "responsible": "TOTVS / CLIENTE",
          "videos": [
            {
              "title": "Cadastrar Dados Logísticos no RF - Rotina 3715",
              "url": "https://www.youtube.com/watch?v=RqNX7lTkBSk&list=PLXa8l0dq5zRn9hMgPmB4AVWKBpGSxXpKN"
            }
          ]
        },
        {
          "id": "wms-p1-t23",
          "group": "LOGÍSTICA",
          "routine": "528",
          "title": "Associar Perfil e Grupo de Estação",
          "description": "",
          "responsible": "TOTVS / CLIENTE",
          "videos": [
            {
              "title": "Cadastrar Perfil de Operação, Setores e Usuários 1775 e 528",
              "url": "https://www.youtube.com/watch?v=WxmmjfB5TQA&list=PLXa8l0dq5zRn9hMgPmB4AVWKBpGSxXpKN"
            },
            {
              "title": "Cadastrar Grupo de Estação (Flow Rack) - Rotina 1784",
              "url": "https://www.youtube.com/watch?v=f1f_ycydeBc&list=PLXa8l0dq5zRn9hMgPmB4AVWKBpGSxXpKN"
            }
          ]
        },
        {
          "id": "wms-p1-t24",
          "group": "LOGÍSTICA",
          "routine": "1756",
          "title": "Configurar Layouts I",
          "description": "",
          "responsible": "TOTVS / CLIENTE",
          "videos": [
            {
              "title": "Layouts - Mapas e Etiquetas - Rotina 1756",
              "url": "https://www.youtube.com/watch?v=3HJ1uTwsXJI&list=PLXa8l0dq5zRn9hMgPmB4AVWKBpGSxXpKN"
            }
          ]
        },
        {
          "id": "wms-p1-t25",
          "group": "LOGÍSTICA",
          "routine": "1756",
          "title": "Configurar Layouts II",
          "description": "",
          "responsible": "TOTVS / CLIENTE",
          "videos": [
            {
              "title": "Layouts - Mapas e Etiquetas - Rotina 1756",
              "url": "https://www.youtube.com/watch?v=3HJ1uTwsXJI&list=PLXa8l0dq5zRn9hMgPmB4AVWKBpGSxXpKN"
            }
          ]
        }
      ],
      "startDay": 101,
      "endDay": 131
    },
    {
      "number": 15,
      "id": "treinamento-wms",
      "isWms": true,
      "title": "Treinamento WMS",
      "responsible": "TOTVS / CLIENTE",
      "durationLabel": "5 dias",
      "durationDays": 5,
      "summary": "Treinamento prático completo de operação do módulo WMS WinThor: recebimento, conferência, armazenagem, devoluções, expedição (carregamento e pedido), movimentações internas, inventário e relatórios.",
      "objective": "Capacitar os operadores e gestores logísticos na execução ponta a ponta das rotinas WMS WinThor (desktop e coletor RF).",
      "tasks": [
        {
          "id": "wms-p2-t1",
          "group": "COMPRAR MERCADORIA — EMITIR PEDIDO DE COMPRA",
          "routine": "220",
          "title": "Digitar Pedido de Compra (I)",
          "description": "",
          "responsible": "TOTVS / CLIENTE",
          "videos": [
            {
              "title": "220 - Digitar Pedido Compra - Parte I",
              "url": "https://www.youtube.com/watch?v=yVSXiY1AShc&list=PLXa8l0dq5zRmer_tpTtBkI7pJD5ZwbFT_"
            },
            {
              "title": "220 - Digitar Pedido Compra - Parte II",
              "url": "https://www.youtube.com/watch?v=s6A1WkAhqEs&list=PLXa8l0dq5zRmer_tpTtBkI7pJD5ZwbFT_"
            },
            {
              "title": "220 - Digitar Pedido Compra - Parte III",
              "url": "https://www.youtube.com/watch?v=6qZasGaEtgw&list=PLXa8l0dq5zRmer_tpTtBkI7pJD5ZwbFT_"
            },
            {
              "title": "220 - Digitar Pedido Compra - Parte IV",
              "url": "https://www.youtube.com/watch?v=o5devt4kgx0&list=PLXa8l0dq5zRmer_tpTtBkI7pJD5ZwbFT_"
            },
            {
              "title": "220 - Digitar Pedido Compra - Parte V",
              "url": "https://www.youtube.com/watch?v=SkYQ8TSGhBQ&list=PLXa8l0dq5zRmer_tpTtBkI7pJD5ZwbFT_"
            },
            {
              "title": "220 - Digitar Pedido Compra - Parte VI",
              "url": "https://www.youtube.com/watch?v=XCHW_CpyGpE&list=PLXa8l0dq5zRmer_tpTtBkI7pJD5ZwbFT_"
            },
            {
              "title": "220 - Digitar Pedido Compra - Parte VII",
              "url": "https://www.youtube.com/watch?v=JNZQVINRKaY&list=PLXa8l0dq5zRmer_tpTtBkI7pJD5ZwbFT_"
            }
          ]
        },
        {
          "id": "wms-p2-t2",
          "group": "COMPRAR MERCADORIA — RECEBER MERCADORIA",
          "routine": "1301",
          "title": "Lançar Nota de Entrada de Mercadoria (I)",
          "description": "",
          "responsible": "TOTVS / CLIENTE",
          "videos": [
            {
              "title": "1301 - Receber Mercadoria - Parte I",
              "url": "https://www.youtube.com/watch?v=quR-MWS2sKk&list=PLXa8l0dq5zRmer_tpTtBkI7pJD5ZwbFT_"
            },
            {
              "title": "1301 - Receber Mercadoria - Parte II",
              "url": "https://www.youtube.com/watch?v=cF0beaLOm-0&list=PLXa8l0dq5zRmer_tpTtBkI7pJD5ZwbFT_"
            },
            {
              "title": "1301 - Receber Mercadoria - Parte III",
              "url": "https://www.youtube.com/watch?v=iHuEN9leQ68&list=PLXa8l0dq5zRmer_tpTtBkI7pJD5ZwbFT_"
            },
            {
              "title": "1301 - Entrada de Mercadoria tipo \"S\"",
              "url": "https://www.youtube.com/watch?v=WQnXLFDVBNU&list=PLXa8l0dq5zRn1y67NWRdKSMCCllm7Dh37"
            },
            {
              "title": "1301 - Entrada de Mercadoria tipo \"R\"",
              "url": "https://www.youtube.com/watch?v=zqXzfAjAPBs&list=PLXa8l0dq5zRn1y67NWRdKSMCCllm7Dh37"
            },
            {
              "title": "1301 - Processo de conta e ordem",
              "url": "https://www.youtube.com/watch?v=2tGTpkUd0gQ&list=PLXa8l0dq5zRmdNRw-zHJO3gzhcRt3km2k"
            }
          ]
        },
        {
          "id": "wms-p2-t3",
          "group": "COMPRAR MERCADORIA — CONFERIR ENTRADA DE MERCADORIA",
          "routine": "1757",
          "title": "Gerar WMS (I)",
          "description": "",
          "responsible": "TOTVS / CLIENTE",
          "videos": [
            {
              "title": "Gerar WMS - Rotina 1757",
              "url": "https://www.youtube.com/watch?v=Fi3L-aliOO4&list=PLXa8l0dq5zRn9hMgPmB4AVWKBpGSxXpKN"
            }
          ]
        },
        {
          "id": "wms-p2-t4",
          "group": "COMPRAR MERCADORIA — CONFERIR ENTRADA DE MERCADORIA",
          "routine": "1710",
          "title": "Gerar Bônus (I)",
          "description": "",
          "responsible": "TOTVS / CLIENTE",
          "videos": [
            {
              "title": "Montagem e Manutenção da Conferência - Rotina 1710 - Parte 1",
              "url": "https://www.youtube.com/watch?v=0N01enrKFUg&list=PLXa8l0dq5zRn9hMgPmB4AVWKBpGSxXpKN"
            },
            {
              "title": "Montagem e Manutenção da Conferência - Rotina 1710 - Parte 2",
              "url": "https://www.youtube.com/watch?v=zYKHovuGI7M&list=PLXa8l0dq5zRn9hMgPmB4AVWKBpGSxXpKN"
            },
            {
              "title": "Montagem e Manutenção da Conferência - Rotina 1710 - Parte 3",
              "url": "https://www.youtube.com/watch?v=KrJ0KGXvl9U&list=PLXa8l0dq5zRn9hMgPmB4AVWKBpGSxXpKN"
            }
          ]
        },
        {
          "id": "wms-p2-t5",
          "group": "COMPRAR MERCADORIA — CONFERIR ENTRADA DE MERCADORIA",
          "routine": "1711",
          "title": "Digitar Bônus (I)",
          "description": "",
          "responsible": "TOTVS / CLIENTE",
          "videos": [
            {
              "title": "Conferência de Mercadoria - Digitação Manual - Rotina 1711",
              "url": "https://www.youtube.com/watch?v=HKU98bmgqGs&list=PLXa8l0dq5zRn9hMgPmB4AVWKBpGSxXpKN"
            }
          ]
        },
        {
          "id": "wms-p2-t6",
          "group": "COMPRAR MERCADORIA — CONFERIR ENTRADA DE MERCADORIA",
          "routine": "3712",
          "title": "Conferência Cega de Bônus RF (I)",
          "description": "",
          "responsible": "TOTVS / CLIENTE",
          "videos": [
            {
              "title": "Conferência de Mercadoria - RF - Rotina 3712 - Parte 1",
              "url": "https://www.youtube.com/watch?v=PV7cErTNtbc&list=PLXa8l0dq5zRn9hMgPmB4AVWKBpGSxXpKN"
            },
            {
              "title": "Conferência de Mercadoria - RF - Rotina 3712 - Parte 2",
              "url": "https://www.youtube.com/watch?v=0SX4DagiNxw&list=PLXa8l0dq5zRn9hMgPmB4AVWKBpGSxXpKN"
            },
            {
              "title": "Conferência de Mercadoria - RF - Rotina 3712 - Parte 3",
              "url": "https://www.youtube.com/watch?v=4cd-9PC9Gak&list=PLXa8l0dq5zRn9hMgPmB4AVWKBpGSxXpKN"
            }
          ]
        },
        {
          "id": "wms-p2-t7",
          "group": "COMPRAR MERCADORIA — CONFERIR ENTRADA DE MERCADORIA",
          "routine": "1710",
          "title": "Emitir Divergências, Cancelamento e Fechamento de Bônus (I)",
          "description": "",
          "responsible": "TOTVS / CLIENTE",
          "videos": [
            {
              "title": "Montagem e Manutenção da Conferência - Rotina 1710 - Parte 1",
              "url": "https://www.youtube.com/watch?v=0N01enrKFUg&list=PLXa8l0dq5zRn9hMgPmB4AVWKBpGSxXpKN"
            },
            {
              "title": "Montagem e Manutenção da Conferência - Rotina 1710 - Parte 2",
              "url": "https://www.youtube.com/watch?v=zYKHovuGI7M&list=PLXa8l0dq5zRn9hMgPmB4AVWKBpGSxXpKN"
            },
            {
              "title": "Montagem e Manutenção da Conferência - Rotina 1710 - Parte 3",
              "url": "https://www.youtube.com/watch?v=KrJ0KGXvl9U&list=PLXa8l0dq5zRn9hMgPmB4AVWKBpGSxXpKN"
            }
          ]
        },
        {
          "id": "wms-p2-t8",
          "group": "COMPRAR MERCADORIA — ENDEREÇAR MERCADORIA",
          "routine": "1704",
          "title": "Gerar Armazenagem Automática",
          "description": "",
          "responsible": "TOTVS / CLIENTE",
          "videos": [
            {
              "title": "Gerar Armazenagem Automática Conf. Fechada - Rotina 1704",
              "url": "https://www.youtube.com/watch?v=SZnPySRxGT4&list=PLXa8l0dq5zRn9hMgPmB4AVWKBpGSxXpKN"
            }
          ]
        },
        {
          "id": "wms-p2-t9",
          "group": "COMPRAR MERCADORIA — ENDEREÇAR MERCADORIA",
          "routine": "1708",
          "title": "Gerar Armazenagem Manualmente",
          "description": "",
          "responsible": "TOTVS / CLIENTE",
          "videos": [
            {
              "title": "Gerar Armazenagem Manual - Rotina 1708",
              "url": "https://www.youtube.com/watch?v=L33lRG--LcI&list=PLXa8l0dq5zRn9hMgPmB4AVWKBpGSxXpKN"
            }
          ]
        },
        {
          "id": "wms-p2-t10",
          "group": "COMPRAR MERCADORIA — ENDEREÇAR MERCADORIA",
          "routine": "3713",
          "title": "Endereçar por U.M.A no RF",
          "description": "",
          "responsible": "TOTVS / CLIENTE",
          "videos": [
            {
              "title": "Armazenagem Mercadoria - Rotina 3713",
              "url": "https://www.youtube.com/watch?v=wEgiPwx88DU&list=PLXa8l0dq5zRn9hMgPmB4AVWKBpGSxXpKN"
            }
          ]
        },
        {
          "id": "wms-p2-t11",
          "group": "COMPRAR MERCADORIA — ENDEREÇAR MERCADORIA",
          "routine": "3719",
          "title": "Endereçar por O.S no RF",
          "description": "",
          "responsible": "TOTVS / CLIENTE",
          "videos": [
            {
              "title": "Armazenagem Mercadoria - Rotina 3713",
              "url": "https://www.youtube.com/watch?v=wEgiPwx88DU&list=PLXa8l0dq5zRn9hMgPmB4AVWKBpGSxXpKN"
            }
          ]
        },
        {
          "id": "wms-p2-t12",
          "group": "COMPRAR MERCADORIA — ENDEREÇAR MERCADORIA",
          "routine": "1705",
          "title": "Estornar Endereçamento",
          "description": "",
          "responsible": "TOTVS / CLIENTE",
          "videos": [
            {
              "title": "Cancelamento de Armazenagem - Rotina 1705",
              "url": "https://www.youtube.com/watch?v=ZDV6I032nDo&list=PLXa8l0dq5zRn9hMgPmB4AVWKBpGSxXpKN"
            }
          ]
        },
        {
          "id": "wms-p2-t13",
          "group": "COMPRAR MERCADORIA — ENDEREÇAR MERCADORIA",
          "routine": "1706",
          "title": "Emitir Ordem de Serviço",
          "description": "",
          "responsible": "TOTVS / CLIENTE",
          "videos": [
            {
              "title": "Layouts - Mapas e Etiquetas - Rotina 1756",
              "url": "https://www.youtube.com/watch?v=3HJ1uTwsXJI&list=PLXa8l0dq5zRn9hMgPmB4AVWKBpGSxXpKN"
            },
            {
              "title": "Emitir Etiquetas OS - Rotina 1762",
              "url": "https://www.youtube.com/watch?v=0Uo33mwIdOY&list=PLXa8l0dq5zRn9hMgPmB4AVWKBpGSxXpKN"
            }
          ]
        },
        {
          "id": "wms-p2-t14",
          "group": "COMPRAR MERCADORIA — ENDEREÇAR MERCADORIA",
          "routine": "1740",
          "title": "Iniciar Ordem de Serviço",
          "description": "",
          "responsible": "TOTVS / CLIENTE",
          "videos": [
            {
              "title": "Registrar Início e Término de Operação de OS - Rotina 3725",
              "url": "https://www.youtube.com/watch?v=4OrSmW87iow&list=PLXa8l0dq5zRn9hMgPmB4AVWKBpGSxXpKN"
            },
            {
              "title": "Gestão RF WMS - Rotina 1781",
              "url": "https://www.youtube.com/watch?v=OX18yZ97Pbo&list=PLXa8l0dq5zRn9hMgPmB4AVWKBpGSxXpKN"
            }
          ]
        },
        {
          "id": "wms-p2-t15",
          "group": "COMPRAR MERCADORIA — ENDEREÇAR MERCADORIA",
          "routine": "1755",
          "title": "Finalizar Ordem de Serviço",
          "description": "",
          "responsible": "TOTVS / CLIENTE",
          "videos": [
            {
              "title": "Registrar Término de OS - Rotina 1755",
              "url": "https://www.youtube.com/watch?v=ZVrQOOsT1gU&list=PLXa8l0dq5zRn9hMgPmB4AVWKBpGSxXpKN"
            }
          ]
        },
        {
          "id": "wms-p2-t16",
          "group": "COMPRAR MERCADORIA — DEVOLVER A FORNECEDOR",
          "routine": "1302",
          "title": "Lançar nota de devolução de fornecedor (I)",
          "description": "",
          "responsible": "TOTVS / CLIENTE",
          "videos": [
            {
              "title": "TOTVS Distribuição e Varejo (Linha WinThor) | Fluxo de Compras | Devolução Fornecedor (Rotina 1302)",
              "url": "https://www.youtube.com/watch?v=TqKBB4_741Y"
            }
          ]
        },
        {
          "id": "wms-p2-t17",
          "group": "COMPRAR MERCADORIA — DEVOLVER A FORNECEDOR",
          "routine": "1757",
          "title": "Gerar WMS (I)",
          "description": "",
          "responsible": "TOTVS / CLIENTE",
          "videos": [
            {
              "title": "Gerar WMS - Rotina 1757",
              "url": "https://www.youtube.com/watch?v=Fi3L-aliOO4&list=PLXa8l0dq5zRn9hMgPmB4AVWKBpGSxXpKN"
            }
          ]
        },
        {
          "id": "wms-p2-t18",
          "group": "COMPRAR MERCADORIA — DEVOLVER A FORNECEDOR",
          "routine": "1725",
          "title": "Gerar Mapa de Separação",
          "description": "",
          "responsible": "TOTVS / CLIENTE",
          "videos": [
            {
              "title": "Gerar Mapa de Devolução de Fornecedor - Rotina 1725",
              "url": "https://www.youtube.com/watch?v=3CJjCi3Z7II&list=PLXa8l0dq5zRn9hMgPmB4AVWKBpGSxXpKN"
            }
          ]
        },
        {
          "id": "wms-p2-t19",
          "group": "COMPRAR MERCADORIA — DEVOLVER A FORNECEDOR",
          "routine": "1706",
          "title": "Emitir Ordem de Serviço",
          "description": "",
          "responsible": "TOTVS / CLIENTE",
          "videos": [
            {
              "title": "Layouts - Mapas e Etiquetas - Rotina 1756",
              "url": "https://www.youtube.com/watch?v=3HJ1uTwsXJI&list=PLXa8l0dq5zRn9hMgPmB4AVWKBpGSxXpKN"
            },
            {
              "title": "Emitir Etiquetas OS - Rotina 1762",
              "url": "https://www.youtube.com/watch?v=0Uo33mwIdOY&list=PLXa8l0dq5zRn9hMgPmB4AVWKBpGSxXpKN"
            }
          ]
        },
        {
          "id": "wms-p2-t20",
          "group": "COMPRAR MERCADORIA — DEVOLVER A FORNECEDOR",
          "routine": "1726",
          "title": "Estornar Mapa de Separação",
          "description": "",
          "responsible": "TOTVS / CLIENTE",
          "videos": [
            {
              "title": "Estorno dos Mapas de Separação - Rotina 1726",
              "url": "https://www.youtube.com/watch?v=Ric7s5AGIHA&list=PLXa8l0dq5zRn9hMgPmB4AVWKBpGSxXpKN"
            }
          ]
        },
        {
          "id": "wms-p2-t21",
          "group": "COMPRAR MERCADORIA — DEVOLVER A FORNECEDOR",
          "routine": "1740",
          "title": "Iniciar Ordem de Serviço",
          "description": "",
          "responsible": "TOTVS / CLIENTE",
          "videos": [
            {
              "title": "Registrar Início e Término de Operação de OS - Rotina 3725",
              "url": "https://www.youtube.com/watch?v=4OrSmW87iow&list=PLXa8l0dq5zRn9hMgPmB4AVWKBpGSxXpKN"
            },
            {
              "title": "Gestão RF WMS - Rotina 1781",
              "url": "https://www.youtube.com/watch?v=OX18yZ97Pbo&list=PLXa8l0dq5zRn9hMgPmB4AVWKBpGSxXpKN"
            }
          ]
        },
        {
          "id": "wms-p2-t22",
          "group": "COMPRAR MERCADORIA — DEVOLVER A FORNECEDOR",
          "routine": "1755",
          "title": "Finalizar Ordem de Serviço",
          "description": "",
          "responsible": "TOTVS / CLIENTE",
          "videos": [
            {
              "title": "Registrar Término de OS - Rotina 1755",
              "url": "https://www.youtube.com/watch?v=ZVrQOOsT1gU&list=PLXa8l0dq5zRn9hMgPmB4AVWKBpGSxXpKN"
            }
          ]
        },
        {
          "id": "wms-p2-t23",
          "group": "COMPRAR MERCADORIA — DEVOLVER A FORNECEDOR",
          "routine": "3704",
          "title": "Separar O.S no RF",
          "description": "",
          "responsible": "TOTVS / CLIENTE",
          "videos": [
            {
              "title": "Separar OS - Rotina 3734 - Parte 1",
              "url": "https://www.youtube.com/watch?v=nAykJGIvaBM&list=PLXa8l0dq5zRn9hMgPmB4AVWKBpGSxXpKN"
            },
            {
              "title": "Separar OS - Rotina 3734 - Parte 2",
              "url": "https://www.youtube.com/watch?v=M6xY-h5zUq8&list=PLXa8l0dq5zRn9hMgPmB4AVWKBpGSxXpKN"
            }
          ]
        },
        {
          "id": "wms-p2-t24",
          "group": "COMPRAR MERCADORIA — DEVOLVER A FORNECEDOR",
          "routine": "3722",
          "title": "Separar Pedido Caixa Fechada",
          "description": "",
          "responsible": "TOTVS / CLIENTE",
          "videos": [
            {
              "title": "Separação Caixa Fechada - Rotina 3722",
              "url": "https://www.youtube.com/watch?v=QUw46LI9EWs&list=PLXa8l0dq5zRn9hMgPmB4AVWKBpGSxXpKN"
            }
          ]
        },
        {
          "id": "wms-p2-t25",
          "group": "COMPRAR MERCADORIA — DEVOLVER A FORNECEDOR",
          "routine": "3723",
          "title": "Separar Flow-Rack",
          "description": "",
          "responsible": "TOTVS / CLIENTE",
          "videos": [
            {
              "title": "Separação Flow Rack - Rotina 3723",
              "url": "https://www.youtube.com/watch?v=Qxokes-Mp-s&list=PLXa8l0dq5zRn9hMgPmB4AVWKBpGSxXpKN"
            }
          ]
        },
        {
          "id": "wms-p2-t26",
          "group": "COMPRAR MERCADORIA — DEVOLVER A FORNECEDOR",
          "routine": "3705",
          "title": "Conferir Separação no RF",
          "description": "",
          "responsible": "TOTVS / CLIENTE",
          "videos": [
            {
              "title": "Conferir OS RF - Rotina 3735 - Parte 1",
              "url": "https://www.youtube.com/watch?v=-K8jK6tKJQs&list=PLXa8l0dq5zRn9hMgPmB4AVWKBpGSxXpKN"
            },
            {
              "title": "Conferir OS RF - Rotina 3735 - Parte 2",
              "url": "https://www.youtube.com/watch?v=BT_SK5TAxq8&list=PLXa8l0dq5zRn9hMgPmB4AVWKBpGSxXpKN"
            }
          ]
        },
        {
          "id": "wms-p2-t27",
          "group": "COMPRAR MERCADORIA — DEVOLVER A FORNECEDOR",
          "routine": "1351",
          "title": "Emitir Nota Fiscal de Devolução a Fornecedor",
          "description": "",
          "responsible": "TOTVS / CLIENTE",
          "videos": []
        },
        {
          "id": "wms-p2-t28",
          "group": "EXPEDIÇÃO — SEPARAR POR CARREGAMENTO",
          "routine": "316",
          "title": "Registrar Pedido de Venda (I)",
          "description": "",
          "responsible": "TOTVS / CLIENTE",
          "videos": [
            {
              "title": "316 - Venda Manifesto",
              "url": "https://www.youtube.com/watch?v=ARfSi-Ump2M&list=PLXa8l0dq5zRmdNRw-zHJO3gzhcRt3km2k"
            }
          ]
        },
        {
          "id": "wms-p2-t29",
          "group": "EXPEDIÇÃO — SEPARAR POR CARREGAMENTO",
          "routine": "901",
          "title": "Montar Carga (I)",
          "description": "",
          "responsible": "TOTVS / CLIENTE",
          "videos": [
            {
              "title": "Rotina 901",
              "url": "https://www.youtube.com/watch?v=4Zu9MYcBX2I"
            }
          ]
        },
        {
          "id": "wms-p2-t30",
          "group": "EXPEDIÇÃO — SEPARAR POR CARREGAMENTO",
          "routine": "1757",
          "title": "Gerar WMS (I)",
          "description": "",
          "responsible": "TOTVS / CLIENTE",
          "videos": [
            {
              "title": "Gerar WMS - Rotina 1757",
              "url": "https://www.youtube.com/watch?v=Fi3L-aliOO4&list=PLXa8l0dq5zRn9hMgPmB4AVWKBpGSxXpKN"
            }
          ]
        },
        {
          "id": "wms-p2-t31",
          "group": "EXPEDIÇÃO — SEPARAR POR CARREGAMENTO",
          "routine": "1722",
          "title": "Gerar Mapa de Separação por Carregamento (I)",
          "description": "",
          "responsible": "TOTVS / CLIENTE",
          "videos": [
            {
              "title": "Gerar Mapa Separação - Rotina 1752",
              "url": "https://www.youtube.com/watch?v=WqLTY-yxkzU&list=PLXa8l0dq5zRn9hMgPmB4AVWKBpGSxXpKN"
            }
          ]
        },
        {
          "id": "wms-p2-t32",
          "group": "EXPEDIÇÃO — SEPARAR POR CARREGAMENTO",
          "routine": "1722",
          "title": "Gerar Mapa de Separação Paletizado",
          "description": "",
          "responsible": "TOTVS / CLIENTE",
          "videos": [
            {
              "title": "Gerar Mapa Separação - Rotina 1752",
              "url": "https://www.youtube.com/watch?v=WqLTY-yxkzU&list=PLXa8l0dq5zRn9hMgPmB4AVWKBpGSxXpKN"
            }
          ]
        },
        {
          "id": "wms-p2-t33",
          "group": "EXPEDIÇÃO — SEPARAR POR CARREGAMENTO",
          "routine": "1722",
          "title": "Gerar Mapa de Separação por Rua (I)",
          "description": "",
          "responsible": "TOTVS / CLIENTE",
          "videos": [
            {
              "title": "Gerar Mapa Separação - Rotina 1752",
              "url": "https://www.youtube.com/watch?v=WqLTY-yxkzU&list=PLXa8l0dq5zRn9hMgPmB4AVWKBpGSxXpKN"
            }
          ]
        },
        {
          "id": "wms-p2-t34",
          "group": "EXPEDIÇÃO — SEPARAR POR CARREGAMENTO",
          "routine": "1722",
          "title": "Gerar Mapa de Separação por Praça (I)",
          "description": "",
          "responsible": "TOTVS / CLIENTE",
          "videos": [
            {
              "title": "Gerar Mapa Separação - Rotina 1752",
              "url": "https://www.youtube.com/watch?v=WqLTY-yxkzU&list=PLXa8l0dq5zRn9hMgPmB4AVWKBpGSxXpKN"
            }
          ]
        },
        {
          "id": "wms-p2-t35",
          "group": "EXPEDIÇÃO — SEPARAR POR CARREGAMENTO",
          "routine": "1722",
          "title": "Gerar Mapa de Separação por Cidade",
          "description": "",
          "responsible": "TOTVS / CLIENTE",
          "videos": [
            {
              "title": "Gerar Mapa Separação - Rotina 1752",
              "url": "https://www.youtube.com/watch?v=WqLTY-yxkzU&list=PLXa8l0dq5zRn9hMgPmB4AVWKBpGSxXpKN"
            }
          ]
        },
        {
          "id": "wms-p2-t36",
          "group": "EXPEDIÇÃO — SEPARAR POR CARREGAMENTO",
          "routine": "1706",
          "title": "Emitir Ordem de Serviço",
          "description": "",
          "responsible": "TOTVS / CLIENTE",
          "videos": [
            {
              "title": "Layouts - Mapas e Etiquetas - Rotina 1756",
              "url": "https://www.youtube.com/watch?v=3HJ1uTwsXJI&list=PLXa8l0dq5zRn9hMgPmB4AVWKBpGSxXpKN"
            },
            {
              "title": "Emitir Etiquetas OS - Rotina 1762",
              "url": "https://www.youtube.com/watch?v=0Uo33mwIdOY&list=PLXa8l0dq5zRn9hMgPmB4AVWKBpGSxXpKN"
            }
          ]
        },
        {
          "id": "wms-p2-t37",
          "group": "EXPEDIÇÃO — SEPARAR POR CARREGAMENTO",
          "routine": "3704",
          "title": "Separar O.S de Carregamento no RF",
          "description": "",
          "responsible": "TOTVS / CLIENTE",
          "videos": [
            {
              "title": "Separar OS - Rotina 3734 - Parte 1",
              "url": "https://www.youtube.com/watch?v=nAykJGIvaBM&list=PLXa8l0dq5zRn9hMgPmB4AVWKBpGSxXpKN"
            },
            {
              "title": "Separar OS - Rotina 3734 - Parte 2",
              "url": "https://www.youtube.com/watch?v=M6xY-h5zUq8&list=PLXa8l0dq5zRn9hMgPmB4AVWKBpGSxXpKN"
            }
          ]
        },
        {
          "id": "wms-p2-t38",
          "group": "EXPEDIÇÃO — SEPARAR POR CARREGAMENTO",
          "routine": "1743",
          "title": "Corte de Produto",
          "description": "",
          "responsible": "TOTVS / CLIENTE",
          "videos": [
            {
              "title": "Corte de Produtos - Rotina 1743",
              "url": "https://www.youtube.com/watch?v=7Vfukl6ZBjU&list=PLXa8l0dq5zRn9hMgPmB4AVWKBpGSxXpKN"
            }
          ]
        },
        {
          "id": "wms-p2-t39",
          "group": "EXPEDIÇÃO — SEPARAR POR CARREGAMENTO",
          "routine": "1740",
          "title": "Iniciar Ordem de Serviço",
          "description": "",
          "responsible": "TOTVS / CLIENTE",
          "videos": [
            {
              "title": "Registrar Início e Término de Operação de OS - Rotina 3725",
              "url": "https://www.youtube.com/watch?v=4OrSmW87iow&list=PLXa8l0dq5zRn9hMgPmB4AVWKBpGSxXpKN"
            },
            {
              "title": "Gestão RF WMS - Rotina 1781",
              "url": "https://www.youtube.com/watch?v=OX18yZ97Pbo&list=PLXa8l0dq5zRn9hMgPmB4AVWKBpGSxXpKN"
            }
          ]
        },
        {
          "id": "wms-p2-t40",
          "group": "EXPEDIÇÃO — SEPARAR POR CARREGAMENTO",
          "routine": "1755",
          "title": "Finalizar Ordem de Serviço",
          "description": "",
          "responsible": "TOTVS / CLIENTE",
          "videos": [
            {
              "title": "Registrar Término de OS - Rotina 1755",
              "url": "https://www.youtube.com/watch?v=ZVrQOOsT1gU&list=PLXa8l0dq5zRn9hMgPmB4AVWKBpGSxXpKN"
            }
          ]
        },
        {
          "id": "wms-p2-t41",
          "group": "EXPEDIÇÃO — SEPARAR POR CARREGAMENTO",
          "routine": "3711",
          "title": "Conferência Carregamento no RF",
          "description": "",
          "responsible": "TOTVS / CLIENTE",
          "videos": [
            {
              "title": "Conferência de Embarque - Rotina 3720",
              "url": "https://www.youtube.com/watch?v=EZfkqSBW86Q&list=PLXa8l0dq5zRn9hMgPmB4AVWKBpGSxXpKN"
            }
          ]
        },
        {
          "id": "wms-p2-t42",
          "group": "EXPEDIÇÃO — SEPARAR POR CARREGAMENTO",
          "routine": "1402",
          "title": "Faturar Carga",
          "description": "",
          "responsible": "TOTVS / CLIENTE",
          "videos": [
            {
              "title": "1402 - Gerar Faturamento",
              "url": "https://www.youtube.com/watch?v=2jLNC4T7bd8"
            }
          ]
        },
        {
          "id": "wms-p2-t43",
          "group": "EXPEDIÇÃO — SEPARAR POR PEDIDO",
          "routine": "316",
          "title": "Registrar Pedido de Venda (I)",
          "description": "",
          "responsible": "TOTVS / CLIENTE",
          "videos": [
            {
              "title": "316 - Venda Manifesto",
              "url": "https://www.youtube.com/watch?v=ARfSi-Ump2M&list=PLXa8l0dq5zRmdNRw-zHJO3gzhcRt3km2k"
            }
          ]
        },
        {
          "id": "wms-p2-t44",
          "group": "EXPEDIÇÃO — SEPARAR POR PEDIDO",
          "routine": "1757",
          "title": "Gerar WMS (I)",
          "description": "",
          "responsible": "TOTVS / CLIENTE",
          "videos": [
            {
              "title": "Gerar WMS - Rotina 1757",
              "url": "https://www.youtube.com/watch?v=Fi3L-aliOO4&list=PLXa8l0dq5zRn9hMgPmB4AVWKBpGSxXpKN"
            }
          ]
        },
        {
          "id": "wms-p2-t45",
          "group": "EXPEDIÇÃO — SEPARAR POR PEDIDO",
          "routine": "1722",
          "title": "Gerar Mapa de Separação por Pedido",
          "description": "",
          "responsible": "TOTVS / CLIENTE",
          "videos": [
            {
              "title": "Gerar Mapa Separação - Rotina 1752",
              "url": "https://www.youtube.com/watch?v=WqLTY-yxkzU&list=PLXa8l0dq5zRn9hMgPmB4AVWKBpGSxXpKN"
            }
          ]
        },
        {
          "id": "wms-p2-t46",
          "group": "EXPEDIÇÃO — SEPARAR POR PEDIDO",
          "routine": "1706",
          "title": "Emitir Ordem de Serviço",
          "description": "",
          "responsible": "TOTVS / CLIENTE",
          "videos": [
            {
              "title": "Layouts - Mapas e Etiquetas - Rotina 1756",
              "url": "https://www.youtube.com/watch?v=3HJ1uTwsXJI&list=PLXa8l0dq5zRn9hMgPmB4AVWKBpGSxXpKN"
            },
            {
              "title": "Emitir Etiquetas OS - Rotina 1762",
              "url": "https://www.youtube.com/watch?v=0Uo33mwIdOY&list=PLXa8l0dq5zRn9hMgPmB4AVWKBpGSxXpKN"
            }
          ]
        },
        {
          "id": "wms-p2-t47",
          "group": "EXPEDIÇÃO — SEPARAR POR PEDIDO",
          "routine": "1726",
          "title": "Estornar Separação",
          "description": "",
          "responsible": "TOTVS / CLIENTE",
          "videos": [
            {
              "title": "Estorno dos Mapas de Separação - Rotina 1726",
              "url": "https://www.youtube.com/watch?v=Ric7s5AGIHA&list=PLXa8l0dq5zRn9hMgPmB4AVWKBpGSxXpKN"
            }
          ]
        },
        {
          "id": "wms-p2-t48",
          "group": "EXPEDIÇÃO — SEPARAR POR PEDIDO",
          "routine": "1740",
          "title": "Iniciar Ordem de Serviço",
          "description": "",
          "responsible": "TOTVS / CLIENTE",
          "videos": [
            {
              "title": "Registrar Início e Término de Operação de OS - Rotina 3725",
              "url": "https://www.youtube.com/watch?v=4OrSmW87iow&list=PLXa8l0dq5zRn9hMgPmB4AVWKBpGSxXpKN"
            },
            {
              "title": "Gestão RF WMS - Rotina 1781",
              "url": "https://www.youtube.com/watch?v=OX18yZ97Pbo&list=PLXa8l0dq5zRn9hMgPmB4AVWKBpGSxXpKN"
            }
          ]
        },
        {
          "id": "wms-p2-t49",
          "group": "EXPEDIÇÃO — SEPARAR POR PEDIDO",
          "routine": "3704",
          "title": "Separar por Pedido O.S",
          "description": "",
          "responsible": "TOTVS / CLIENTE",
          "videos": [
            {
              "title": "Separar OS - Rotina 3734 - Parte 1",
              "url": "https://www.youtube.com/watch?v=nAykJGIvaBM&list=PLXa8l0dq5zRn9hMgPmB4AVWKBpGSxXpKN"
            },
            {
              "title": "Separar OS - Rotina 3734 - Parte 2",
              "url": "https://www.youtube.com/watch?v=M6xY-h5zUq8&list=PLXa8l0dq5zRn9hMgPmB4AVWKBpGSxXpKN"
            }
          ]
        },
        {
          "id": "wms-p2-t50",
          "group": "EXPEDIÇÃO — SEPARAR POR PEDIDO",
          "routine": "3723",
          "title": "Separar por Pedido Flow-Rack no RF",
          "description": "",
          "responsible": "TOTVS / CLIENTE",
          "videos": [
            {
              "title": "Separação Flow Rack - Rotina 3723",
              "url": "https://www.youtube.com/watch?v=Qxokes-Mp-s&list=PLXa8l0dq5zRn9hMgPmB4AVWKBpGSxXpKN"
            }
          ]
        },
        {
          "id": "wms-p2-t51",
          "group": "EXPEDIÇÃO — SEPARAR POR PEDIDO",
          "routine": "3722",
          "title": "Separar por Pedido Caixa Fechada no RF",
          "description": "",
          "responsible": "TOTVS / CLIENTE",
          "videos": [
            {
              "title": "Separação Caixa Fechada - Rotina 3722",
              "url": "https://www.youtube.com/watch?v=QUw46LI9EWs&list=PLXa8l0dq5zRn9hMgPmB4AVWKBpGSxXpKN"
            }
          ]
        },
        {
          "id": "wms-p2-t52",
          "group": "EXPEDIÇÃO — SEPARAR POR PEDIDO",
          "routine": "1743",
          "title": "Corte de Produto",
          "description": "",
          "responsible": "TOTVS / CLIENTE",
          "videos": [
            {
              "title": "Corte de Produtos - Rotina 1743",
              "url": "https://www.youtube.com/watch?v=7Vfukl6ZBjU&list=PLXa8l0dq5zRn9hMgPmB4AVWKBpGSxXpKN"
            }
          ]
        },
        {
          "id": "wms-p2-t53",
          "group": "EXPEDIÇÃO — SEPARAR POR PEDIDO",
          "routine": "1759",
          "title": "Conferir Ordem de Serviço por Check-out",
          "description": "",
          "responsible": "TOTVS / CLIENTE",
          "videos": [
            {
              "title": "Conferir Checkout - Rotina 1759",
              "url": "https://www.youtube.com/watch?v=K6NhocefrXU&list=PLXa8l0dq5zRn9hMgPmB4AVWKBpGSxXpKN"
            }
          ]
        },
        {
          "id": "wms-p2-t54",
          "group": "EXPEDIÇÃO — SEPARAR POR PEDIDO",
          "routine": "3705",
          "title": "Conferência de Separação no RF",
          "description": "",
          "responsible": "TOTVS / CLIENTE",
          "videos": [
            {
              "title": "Conferir OS RF - Rotina 3735 - Parte 1",
              "url": "https://www.youtube.com/watch?v=-K8jK6tKJQs&list=PLXa8l0dq5zRn9hMgPmB4AVWKBpGSxXpKN"
            },
            {
              "title": "Conferir OS RF - Rotina 3735 - Parte 2",
              "url": "https://www.youtube.com/watch?v=BT_SK5TAxq8&list=PLXa8l0dq5zRn9hMgPmB4AVWKBpGSxXpKN"
            }
          ]
        },
        {
          "id": "wms-p2-t55",
          "group": "EXPEDIÇÃO — SEPARAR POR PEDIDO",
          "routine": "1755",
          "title": "Finalizar Ordem de Serviço",
          "description": "",
          "responsible": "TOTVS / CLIENTE",
          "videos": [
            {
              "title": "Registrar Término de OS - Rotina 1755",
              "url": "https://www.youtube.com/watch?v=ZVrQOOsT1gU&list=PLXa8l0dq5zRn9hMgPmB4AVWKBpGSxXpKN"
            }
          ]
        },
        {
          "id": "wms-p2-t56",
          "group": "EXPEDIÇÃO — SEPARAR POR PEDIDO",
          "routine": "901",
          "title": "Montar Carga (I)",
          "description": "",
          "responsible": "TOTVS / CLIENTE",
          "videos": [
            {
              "title": "Rotina 901",
              "url": "https://www.youtube.com/watch?v=4Zu9MYcBX2I"
            }
          ]
        },
        {
          "id": "wms-p2-t57",
          "group": "EXPEDIÇÃO — SEPARAR POR PEDIDO",
          "routine": "1402",
          "title": "Faturar Carga",
          "description": "",
          "responsible": "TOTVS / CLIENTE",
          "videos": [
            {
              "title": "1402 - Gerar Faturamento",
              "url": "https://www.youtube.com/watch?v=2jLNC4T7bd8"
            }
          ]
        },
        {
          "id": "wms-p2-t58",
          "group": "DEVOLUÇÃO DE MERCADORIA — REGISTRAR DEVOLUÇÃO DE CLIENTE",
          "routine": "1303",
          "title": "Registrar Devolução de Cliente (I)",
          "description": "",
          "responsible": "TOTVS / CLIENTE",
          "videos": [
            {
              "title": "How to - Como realizar devolução na rotina 1303 com Nota Fiscal própria?",
              "url": "https://www.youtube.com/watch?v=SlYIv1sboCk"
            },
            {
              "title": "How to - Como realizar devolução de venda com nota fiscal de cliente na rotina 1303?",
              "url": "https://www.youtube.com/watch?v=ZHXcwVAtkSY"
            }
          ]
        },
        {
          "id": "wms-p2-t59",
          "group": "DEVOLUÇÃO DE MERCADORIA — REGISTRAR DEVOLUÇÃO DE CLIENTE",
          "routine": "1757",
          "title": "Gerar WMS (I)",
          "description": "",
          "responsible": "TOTVS / CLIENTE",
          "videos": [
            {
              "title": "Gerar WMS - Rotina 1757",
              "url": "https://www.youtube.com/watch?v=Fi3L-aliOO4&list=PLXa8l0dq5zRn9hMgPmB4AVWKBpGSxXpKN"
            }
          ]
        },
        {
          "id": "wms-p2-t60",
          "group": "DEVOLUÇÃO DE MERCADORIA — REGISTRAR DEVOLUÇÃO DE CLIENTE",
          "routine": "1710",
          "title": "Gerar Bônus (I)",
          "description": "",
          "responsible": "TOTVS / CLIENTE",
          "videos": [
            {
              "title": "Montagem e Manutenção da Conferência - Rotina 1710 - Parte 1",
              "url": "https://www.youtube.com/watch?v=0N01enrKFUg&list=PLXa8l0dq5zRn9hMgPmB4AVWKBpGSxXpKN"
            },
            {
              "title": "Montagem e Manutenção da Conferência - Rotina 1710 - Parte 2",
              "url": "https://www.youtube.com/watch?v=zYKHovuGI7M&list=PLXa8l0dq5zRn9hMgPmB4AVWKBpGSxXpKN"
            },
            {
              "title": "Montagem e Manutenção da Conferência - Rotina 1710 - Parte 3",
              "url": "https://www.youtube.com/watch?v=KrJ0KGXvl9U&list=PLXa8l0dq5zRn9hMgPmB4AVWKBpGSxXpKN"
            }
          ]
        },
        {
          "id": "wms-p2-t61",
          "group": "DEVOLUÇÃO DE MERCADORIA — REGISTRAR DEVOLUÇÃO DE CLIENTE",
          "routine": "1711",
          "title": "Digitar Bônus (I)",
          "description": "",
          "responsible": "TOTVS / CLIENTE",
          "videos": [
            {
              "title": "Conferência de Mercadoria - Digitação Manual - Rotina 1711",
              "url": "https://www.youtube.com/watch?v=HKU98bmgqGs&list=PLXa8l0dq5zRn9hMgPmB4AVWKBpGSxXpKN"
            }
          ]
        },
        {
          "id": "wms-p2-t62",
          "group": "DEVOLUÇÃO DE MERCADORIA — REGISTRAR DEVOLUÇÃO DE CLIENTE",
          "routine": "1788",
          "title": "Fazer Check-in de Devolução",
          "description": "",
          "responsible": "TOTVS / CLIENTE",
          "videos": [
            {
              "title": "Checkin Devolução de Cliente - Rotina 1788",
              "url": "https://www.youtube.com/watch?v=Q1kinQ_cQj4&list=PLXa8l0dq5zRn9hMgPmB4AVWKBpGSxXpKN"
            }
          ]
        },
        {
          "id": "wms-p2-t63",
          "group": "DEVOLUÇÃO DE MERCADORIA — REGISTRAR DEVOLUÇÃO DE CLIENTE",
          "routine": "1710",
          "title": "Fechar Bônus de Devolução",
          "description": "",
          "responsible": "TOTVS / CLIENTE",
          "videos": [
            {
              "title": "Montagem e Manutenção da Conferência - Rotina 1710 - Parte 1",
              "url": "https://www.youtube.com/watch?v=0N01enrKFUg&list=PLXa8l0dq5zRn9hMgPmB4AVWKBpGSxXpKN"
            },
            {
              "title": "Montagem e Manutenção da Conferência - Rotina 1710 - Parte 2",
              "url": "https://www.youtube.com/watch?v=zYKHovuGI7M&list=PLXa8l0dq5zRn9hMgPmB4AVWKBpGSxXpKN"
            },
            {
              "title": "Montagem e Manutenção da Conferência - Rotina 1710 - Parte 3",
              "url": "https://www.youtube.com/watch?v=KrJ0KGXvl9U&list=PLXa8l0dq5zRn9hMgPmB4AVWKBpGSxXpKN"
            }
          ]
        },
        {
          "id": "wms-p2-t64",
          "group": "DEVOLUÇÃO DE MERCADORIA — REGISTRAR DEVOLUÇÃO DE CLIENTE",
          "routine": "3712",
          "title": "Conferência Cega de Bônus RF (I)",
          "description": "",
          "responsible": "TOTVS / CLIENTE",
          "videos": [
            {
              "title": "Conferência de Mercadoria - RF - Rotina 3712 - Parte 1",
              "url": "https://www.youtube.com/watch?v=PV7cErTNtbc&list=PLXa8l0dq5zRn9hMgPmB4AVWKBpGSxXpKN"
            },
            {
              "title": "Conferência de Mercadoria - RF - Rotina 3712 - Parte 2",
              "url": "https://www.youtube.com/watch?v=0SX4DagiNxw&list=PLXa8l0dq5zRn9hMgPmB4AVWKBpGSxXpKN"
            },
            {
              "title": "Conferência de Mercadoria - RF - Rotina 3712 - Parte 3",
              "url": "https://www.youtube.com/watch?v=4cd-9PC9Gak&list=PLXa8l0dq5zRn9hMgPmB4AVWKBpGSxXpKN"
            }
          ]
        },
        {
          "id": "wms-p2-t65",
          "group": "DEVOLUÇÃO DE MERCADORIA — REGISTRAR DEVOLUÇÃO DE CLIENTE",
          "routine": "3719",
          "title": "Armazenagem de Devolução de Cliente no RF",
          "description": "",
          "responsible": "TOTVS / CLIENTE",
          "videos": [
            {
              "title": "Armazenagem Mercadoria - Rotina 3713",
              "url": "https://www.youtube.com/watch?v=wEgiPwx88DU&list=PLXa8l0dq5zRn9hMgPmB4AVWKBpGSxXpKN"
            }
          ]
        },
        {
          "id": "wms-p2-t66",
          "group": "DEVOLUÇÃO DE MERCADORIA — REGISTRAR DEVOLUÇÃO DE CLIENTE",
          "routine": "1763",
          "title": "Armazenagem de Devolução",
          "description": "",
          "responsible": "TOTVS / CLIENTE",
          "videos": [
            {
              "title": "Gerar Armazenagem Dev. Cliente - Rotina 1763",
              "url": "https://www.youtube.com/watch?v=C8goWAwAZk8&list=PLXa8l0dq5zRn9hMgPmB4AVWKBpGSxXpKN"
            }
          ]
        },
        {
          "id": "wms-p2-t67",
          "group": "DEVOLUÇÃO DE MERCADORIA — REGISTRAR DEVOLUÇÃO DE CLIENTE",
          "routine": "1706",
          "title": "Emitir Ordem de Serviço",
          "description": "",
          "responsible": "TOTVS / CLIENTE",
          "videos": [
            {
              "title": "Layouts - Mapas e Etiquetas - Rotina 1756",
              "url": "https://www.youtube.com/watch?v=3HJ1uTwsXJI&list=PLXa8l0dq5zRn9hMgPmB4AVWKBpGSxXpKN"
            },
            {
              "title": "Emitir Etiquetas OS - Rotina 1762",
              "url": "https://www.youtube.com/watch?v=0Uo33mwIdOY&list=PLXa8l0dq5zRn9hMgPmB4AVWKBpGSxXpKN"
            }
          ]
        },
        {
          "id": "wms-p2-t68",
          "group": "DEVOLUÇÃO DE MERCADORIA — REGISTRAR DEVOLUÇÃO DE CLIENTE",
          "routine": "1740",
          "title": "Iniciar Ordem de Serviço",
          "description": "",
          "responsible": "TOTVS / CLIENTE",
          "videos": [
            {
              "title": "Registrar Início e Término de Operação de OS - Rotina 3725",
              "url": "https://www.youtube.com/watch?v=4OrSmW87iow&list=PLXa8l0dq5zRn9hMgPmB4AVWKBpGSxXpKN"
            },
            {
              "title": "Gestão RF WMS - Rotina 1781",
              "url": "https://www.youtube.com/watch?v=OX18yZ97Pbo&list=PLXa8l0dq5zRn9hMgPmB4AVWKBpGSxXpKN"
            }
          ]
        },
        {
          "id": "wms-p2-t69",
          "group": "DEVOLUÇÃO DE MERCADORIA — REGISTRAR DEVOLUÇÃO DE CLIENTE",
          "routine": "1755",
          "title": "Finalizar Ordem de Serviço",
          "description": "",
          "responsible": "TOTVS / CLIENTE",
          "videos": [
            {
              "title": "Registrar Término de OS - Rotina 1755",
              "url": "https://www.youtube.com/watch?v=ZVrQOOsT1gU&list=PLXa8l0dq5zRn9hMgPmB4AVWKBpGSxXpKN"
            }
          ]
        },
        {
          "id": "wms-p2-t70",
          "group": "MOVIMENTAÇÃO INTERNA — ABASTECIMENTO CORRETIVO",
          "routine": "1722",
          "title": "Gerar Abastecimento Corretivo",
          "description": "",
          "responsible": "TOTVS / CLIENTE",
          "videos": [
            {
              "title": "Gerar Mapa Separação - Rotina 1752",
              "url": "https://www.youtube.com/watch?v=WqLTY-yxkzU&list=PLXa8l0dq5zRn9hMgPmB4AVWKBpGSxXpKN"
            }
          ]
        },
        {
          "id": "wms-p2-t71",
          "group": "MOVIMENTAÇÃO INTERNA — ABASTECIMENTO CORRETIVO",
          "routine": "1706",
          "title": "Emitir Ordem de Serviço",
          "description": "",
          "responsible": "TOTVS / CLIENTE",
          "videos": [
            {
              "title": "Layouts - Mapas e Etiquetas - Rotina 1756",
              "url": "https://www.youtube.com/watch?v=3HJ1uTwsXJI&list=PLXa8l0dq5zRn9hMgPmB4AVWKBpGSxXpKN"
            },
            {
              "title": "Emitir Etiquetas OS - Rotina 1762",
              "url": "https://www.youtube.com/watch?v=0Uo33mwIdOY&list=PLXa8l0dq5zRn9hMgPmB4AVWKBpGSxXpKN"
            }
          ]
        },
        {
          "id": "wms-p2-t72",
          "group": "MOVIMENTAÇÃO INTERNA — ABASTECIMENTO CORRETIVO",
          "routine": "1740",
          "title": "Iniciar Ordem de Serviço",
          "description": "",
          "responsible": "TOTVS / CLIENTE",
          "videos": [
            {
              "title": "Registrar Início e Término de Operação de OS - Rotina 3725",
              "url": "https://www.youtube.com/watch?v=4OrSmW87iow&list=PLXa8l0dq5zRn9hMgPmB4AVWKBpGSxXpKN"
            },
            {
              "title": "Gestão RF WMS - Rotina 1781",
              "url": "https://www.youtube.com/watch?v=OX18yZ97Pbo&list=PLXa8l0dq5zRn9hMgPmB4AVWKBpGSxXpKN"
            }
          ]
        },
        {
          "id": "wms-p2-t73",
          "group": "MOVIMENTAÇÃO INTERNA — ABASTECIMENTO CORRETIVO",
          "routine": "1755",
          "title": "Finalizar Ordem de Serviço",
          "description": "",
          "responsible": "TOTVS / CLIENTE",
          "videos": [
            {
              "title": "Registrar Término de OS - Rotina 1755",
              "url": "https://www.youtube.com/watch?v=ZVrQOOsT1gU&list=PLXa8l0dq5zRn9hMgPmB4AVWKBpGSxXpKN"
            }
          ]
        },
        {
          "id": "wms-p2-t74",
          "group": "MOVIMENTAÇÃO INTERNA — ABASTECIMENTO PREVENTIVO",
          "routine": "1723",
          "title": "Gerar Abastecimento Preventivo",
          "description": "",
          "responsible": "TOTVS / CLIENTE",
          "videos": [
            {
              "title": "Abastecimento Preventivo - Rotina 1723 - Parte 1",
              "url": "https://www.youtube.com/watch?v=SESLSMpK88g&list=PLXa8l0dq5zRn9hMgPmB4AVWKBpGSxXpKN"
            },
            {
              "title": "Abastecimento Preventivo - Rotina 1723 - Parte 2",
              "url": "https://www.youtube.com/watch?v=krCHKGRvDLY&list=PLXa8l0dq5zRn9hMgPmB4AVWKBpGSxXpKN"
            }
          ]
        },
        {
          "id": "wms-p2-t75",
          "group": "MOVIMENTAÇÃO INTERNA — ABASTECIMENTO PREVENTIVO",
          "routine": "1706",
          "title": "Emitir Ordem de Serviço",
          "description": "",
          "responsible": "TOTVS / CLIENTE",
          "videos": [
            {
              "title": "Layouts - Mapas e Etiquetas - Rotina 1756",
              "url": "https://www.youtube.com/watch?v=3HJ1uTwsXJI&list=PLXa8l0dq5zRn9hMgPmB4AVWKBpGSxXpKN"
            },
            {
              "title": "Emitir Etiquetas OS - Rotina 1762",
              "url": "https://www.youtube.com/watch?v=0Uo33mwIdOY&list=PLXa8l0dq5zRn9hMgPmB4AVWKBpGSxXpKN"
            }
          ]
        },
        {
          "id": "wms-p2-t76",
          "group": "MOVIMENTAÇÃO INTERNA — ABASTECIMENTO PREVENTIVO",
          "routine": "1740",
          "title": "Iniciar Ordem de Serviço",
          "description": "",
          "responsible": "TOTVS / CLIENTE",
          "videos": [
            {
              "title": "Registrar Início e Término de Operação de OS - Rotina 3725",
              "url": "https://www.youtube.com/watch?v=4OrSmW87iow&list=PLXa8l0dq5zRn9hMgPmB4AVWKBpGSxXpKN"
            },
            {
              "title": "Gestão RF WMS - Rotina 1781",
              "url": "https://www.youtube.com/watch?v=OX18yZ97Pbo&list=PLXa8l0dq5zRn9hMgPmB4AVWKBpGSxXpKN"
            }
          ]
        },
        {
          "id": "wms-p2-t77",
          "group": "MOVIMENTAÇÃO INTERNA — ABASTECIMENTO PREVENTIVO",
          "routine": "1755",
          "title": "Finalizar Ordem de Serviço",
          "description": "",
          "responsible": "TOTVS / CLIENTE",
          "videos": [
            {
              "title": "Registrar Término de OS - Rotina 1755",
              "url": "https://www.youtube.com/watch?v=ZVrQOOsT1gU&list=PLXa8l0dq5zRn9hMgPmB4AVWKBpGSxXpKN"
            }
          ]
        },
        {
          "id": "wms-p2-t78",
          "group": "MOVIMENTAÇÃO INTERNA — ABASTECIMENTO PREVENTIVO",
          "routine": "3710",
          "title": "Gerar Abastecimento Preventivo no RF",
          "description": "",
          "responsible": "TOTVS / CLIENTE",
          "videos": [
            {
              "title": "Abastecimento Preventivo RF - Rotina 3714",
              "url": "https://www.youtube.com/watch?v=fPHsjNsv28w&list=PLXa8l0dq5zRn9hMgPmB4AVWKBpGSxXpKN"
            }
          ]
        },
        {
          "id": "wms-p2-t79",
          "group": "MOVIMENTAÇÃO INTERNA — TRANSFERÊNCIA DE ENDEREÇO",
          "routine": "1709",
          "title": "Transferir Produto de Endereço",
          "description": "",
          "responsible": "TOTVS / CLIENTE",
          "videos": [
            {
              "title": "Transferência Manual - Rotina 1709",
              "url": "https://www.youtube.com/watch?v=sMaO35wT2es&list=PLXa8l0dq5zRn9hMgPmB4AVWKBpGSxXpKN"
            }
          ]
        },
        {
          "id": "wms-p2-t80",
          "group": "MOVIMENTAÇÃO INTERNA — TRANSFERÊNCIA DE ENDEREÇO",
          "routine": "1740",
          "title": "Iniciar Ordem de Serviço",
          "description": "",
          "responsible": "TOTVS / CLIENTE",
          "videos": [
            {
              "title": "Registrar Início e Término de Operação de OS - Rotina 3725",
              "url": "https://www.youtube.com/watch?v=4OrSmW87iow&list=PLXa8l0dq5zRn9hMgPmB4AVWKBpGSxXpKN"
            },
            {
              "title": "Gestão RF WMS - Rotina 1781",
              "url": "https://www.youtube.com/watch?v=OX18yZ97Pbo&list=PLXa8l0dq5zRn9hMgPmB4AVWKBpGSxXpKN"
            }
          ]
        },
        {
          "id": "wms-p2-t81",
          "group": "MOVIMENTAÇÃO INTERNA — TRANSFERÊNCIA DE ENDEREÇO",
          "routine": "1755",
          "title": "Finalizar Ordem de Serviço",
          "description": "",
          "responsible": "TOTVS / CLIENTE",
          "videos": [
            {
              "title": "Registrar Término de OS - Rotina 1755",
              "url": "https://www.youtube.com/watch?v=ZVrQOOsT1gU&list=PLXa8l0dq5zRn9hMgPmB4AVWKBpGSxXpKN"
            }
          ]
        },
        {
          "id": "wms-p2-t82",
          "group": "MOVIMENTAÇÃO INTERNA — TRANSFERÊNCIA DE ENDEREÇO",
          "routine": "3709",
          "title": "Transferir Produto de Endereço no RF",
          "description": "",
          "responsible": "TOTVS / CLIENTE",
          "videos": [
            {
              "title": "Transferência RF - Rotina 3709",
              "url": "https://www.youtube.com/watch?v=XpOqxKrUUEU&list=PLXa8l0dq5zRn9hMgPmB4AVWKBpGSxXpKN"
            }
          ]
        },
        {
          "id": "wms-p2-t83",
          "group": "MOVIMENTAÇÃO INTERNA — TRANSFERÊNCIA DE ENDEREÇO",
          "routine": "1721",
          "title": "Transferir Produtos Avariados",
          "description": "",
          "responsible": "TOTVS / CLIENTE",
          "videos": [
            {
              "title": "Informar Avaria Manual - Rotina 1721 - Parte 1",
              "url": "https://www.youtube.com/watch?v=duIWPMaFhC0&list=PLXa8l0dq5zRn9hMgPmB4AVWKBpGSxXpKN"
            },
            {
              "title": "Bloqueios de Estoque - Rotina 1721 - Parte 2",
              "url": "https://www.youtube.com/watch?v=no2Mdtwhesk&list=PLXa8l0dq5zRn9hMgPmB4AVWKBpGSxXpKN"
            },
            {
              "title": "Análise e Baixa de Avaria - Gerencial e WMS",
              "url": "https://www.youtube.com/watch?v=UYHdiiHXuR8&list=PLXa8l0dq5zRn9hMgPmB4AVWKBpGSxXpKN"
            }
          ]
        },
        {
          "id": "wms-p2-t84",
          "group": "MOVIMENTAÇÃO INTERNA — TRANSFERÊNCIA DE ENDEREÇO",
          "routine": "1706",
          "title": "Emitir Ordem de Serviço",
          "description": "",
          "responsible": "TOTVS / CLIENTE",
          "videos": [
            {
              "title": "Layouts - Mapas e Etiquetas - Rotina 1756",
              "url": "https://www.youtube.com/watch?v=3HJ1uTwsXJI&list=PLXa8l0dq5zRn9hMgPmB4AVWKBpGSxXpKN"
            },
            {
              "title": "Emitir Etiquetas OS - Rotina 1762",
              "url": "https://www.youtube.com/watch?v=0Uo33mwIdOY&list=PLXa8l0dq5zRn9hMgPmB4AVWKBpGSxXpKN"
            }
          ]
        },
        {
          "id": "wms-p2-t85",
          "group": "MOVIMENTAÇÃO INTERNA — TRANSFERÊNCIA DE ENDEREÇO",
          "routine": "1740",
          "title": "Iniciar Ordem de Serviço",
          "description": "",
          "responsible": "TOTVS / CLIENTE",
          "videos": [
            {
              "title": "Registrar Início e Término de Operação de OS - Rotina 3725",
              "url": "https://www.youtube.com/watch?v=4OrSmW87iow&list=PLXa8l0dq5zRn9hMgPmB4AVWKBpGSxXpKN"
            },
            {
              "title": "Gestão RF WMS - Rotina 1781",
              "url": "https://www.youtube.com/watch?v=OX18yZ97Pbo&list=PLXa8l0dq5zRn9hMgPmB4AVWKBpGSxXpKN"
            }
          ]
        },
        {
          "id": "wms-p2-t86",
          "group": "MOVIMENTAÇÃO INTERNA — TRANSFERÊNCIA DE ENDEREÇO",
          "routine": "1755",
          "title": "Finalizar Ordem de Serviço",
          "description": "",
          "responsible": "TOTVS / CLIENTE",
          "videos": [
            {
              "title": "Registrar Término de OS - Rotina 1755",
              "url": "https://www.youtube.com/watch?v=ZVrQOOsT1gU&list=PLXa8l0dq5zRn9hMgPmB4AVWKBpGSxXpKN"
            }
          ]
        },
        {
          "id": "wms-p2-t87",
          "group": "INVENTÁRIO — PARAMETRIZAÇÃO",
          "routine": "1730",
          "title": "Criar Parametrização de Inventário",
          "description": "",
          "responsible": "TOTVS / CLIENTE",
          "videos": [
            {
              "title": "Criar Parâmetros - Rotina 1730",
              "url": "https://www.youtube.com/watch?v=ZKB35u3GOhw&list=PLXa8l0dq5zRn9hMgPmB4AVWKBpGSxXpKN"
            }
          ]
        },
        {
          "id": "wms-p2-t88",
          "group": "INVENTÁRIO — INVENTÁRIO ROTATIVO",
          "routine": "1731",
          "title": "Montagem e Manutenção de Inventário",
          "description": "",
          "responsible": "TOTVS / CLIENTE",
          "videos": [
            {
              "title": "Montagem e Manutenção de Inventários - Rotina 1731 - Parte 1",
              "url": "https://www.youtube.com/watch?v=qP1Q7MV4zYE&list=PLXa8l0dq5zRn9hMgPmB4AVWKBpGSxXpKN"
            },
            {
              "title": "Montagem e Manutenção de Inventários - Rotina 1731 - Parte 2",
              "url": "https://www.youtube.com/watch?v=xa2G9m1nBgo&list=PLXa8l0dq5zRn9hMgPmB4AVWKBpGSxXpKN"
            },
            {
              "title": "Montagem e Manutenção de Inventários - Rotina 1731 - Parte 3",
              "url": "https://www.youtube.com/watch?v=OZb_ZqjYgXQ&list=PLXa8l0dq5zRn9hMgPmB4AVWKBpGSxXpKN"
            },
            {
              "title": "Montagem e Manutenção de Inventários - Rotina 1731 - Parte 4",
              "url": "https://www.youtube.com/watch?v=J8yM5s1xcrk&list=PLXa8l0dq5zRn9hMgPmB4AVWKBpGSxXpKN"
            },
            {
              "title": "Montagem e Manutenção de Inventários - Rotina 1731 - Parte 5",
              "url": "https://www.youtube.com/watch?v=Ihyud_0M0BQ&list=PLXa8l0dq5zRn9hMgPmB4AVWKBpGSxXpKN"
            },
            {
              "title": "Montagem e Manutenção de Inventários - Rotina 1731 - Parte 6",
              "url": "https://www.youtube.com/watch?v=QsdpP6sUA-k&list=PLXa8l0dq5zRn9hMgPmB4AVWKBpGSxXpKN"
            }
          ]
        },
        {
          "id": "wms-p2-t89",
          "group": "INVENTÁRIO — INVENTÁRIO ROTATIVO",
          "routine": "1732",
          "title": "Digitar Inventário",
          "description": "",
          "responsible": "TOTVS / CLIENTE",
          "videos": [
            {
              "title": "Digitação de Inventário Manual - Rotina 1732 - Parte 1",
              "url": "https://www.youtube.com/watch?v=G8OsooCtTGw&list=PLXa8l0dq5zRn9hMgPmB4AVWKBpGSxXpKN"
            },
            {
              "title": "Digitação de Inventário Manual - Rotina 1732 - Parte 2",
              "url": "https://www.youtube.com/watch?v=TbSSrkPkyps&list=PLXa8l0dq5zRn9hMgPmB4AVWKBpGSxXpKN"
            }
          ]
        },
        {
          "id": "wms-p2-t90",
          "group": "INVENTÁRIO — INVENTÁRIO ROTATIVO",
          "routine": "1733",
          "title": "Emitir Relatórios de Divergências",
          "description": "",
          "responsible": "TOTVS / CLIENTE",
          "videos": [
            {
              "title": "Gestão do Inventário WMS - Rotina 1733",
              "url": "https://www.youtube.com/watch?v=myQJPucixus&list=PLXa8l0dq5zRn9hMgPmB4AVWKBpGSxXpKN"
            }
          ]
        },
        {
          "id": "wms-p2-t91",
          "group": "INVENTÁRIO — INVENTÁRIO ROTATIVO",
          "routine": "1731",
          "title": "Atualizar e Cancelar Inventário",
          "description": "",
          "responsible": "TOTVS / CLIENTE",
          "videos": [
            {
              "title": "Montagem e Manutenção de Inventários - Rotina 1731 - Parte 1",
              "url": "https://www.youtube.com/watch?v=qP1Q7MV4zYE&list=PLXa8l0dq5zRn9hMgPmB4AVWKBpGSxXpKN"
            },
            {
              "title": "Montagem e Manutenção de Inventários - Rotina 1731 - Parte 2",
              "url": "https://www.youtube.com/watch?v=xa2G9m1nBgo&list=PLXa8l0dq5zRn9hMgPmB4AVWKBpGSxXpKN"
            },
            {
              "title": "Montagem e Manutenção de Inventários - Rotina 1731 - Parte 3",
              "url": "https://www.youtube.com/watch?v=OZb_ZqjYgXQ&list=PLXa8l0dq5zRn9hMgPmB4AVWKBpGSxXpKN"
            },
            {
              "title": "Montagem e Manutenção de Inventários - Rotina 1731 - Parte 4",
              "url": "https://www.youtube.com/watch?v=J8yM5s1xcrk&list=PLXa8l0dq5zRn9hMgPmB4AVWKBpGSxXpKN"
            },
            {
              "title": "Montagem e Manutenção de Inventários - Rotina 1731 - Parte 5",
              "url": "https://www.youtube.com/watch?v=Ihyud_0M0BQ&list=PLXa8l0dq5zRn9hMgPmB4AVWKBpGSxXpKN"
            },
            {
              "title": "Montagem e Manutenção de Inventários - Rotina 1731 - Parte 6",
              "url": "https://www.youtube.com/watch?v=QsdpP6sUA-k&list=PLXa8l0dq5zRn9hMgPmB4AVWKBpGSxXpKN"
            }
          ]
        },
        {
          "id": "wms-p2-t92",
          "group": "INVENTÁRIO — INVENTÁRIO ROTATIVO",
          "routine": "1737",
          "title": "Atualizar Estoque Gerencial",
          "description": "",
          "responsible": "TOTVS / CLIENTE",
          "videos": [
            {
              "title": "Atualização Gerencial do Inventário - Rotina 1737",
              "url": "https://www.youtube.com/watch?v=UC8qmf2ZXpA&list=PLXa8l0dq5zRn9hMgPmB4AVWKBpGSxXpKN"
            }
          ]
        },
        {
          "id": "wms-p2-t93",
          "group": "INVENTÁRIO — INVENTÁRIO GERAL",
          "routine": "1731",
          "title": "Montagem e Manutenção de Inventário",
          "description": "",
          "responsible": "TOTVS / CLIENTE",
          "videos": [
            {
              "title": "Montagem e Manutenção de Inventários - Rotina 1731 - Parte 1",
              "url": "https://www.youtube.com/watch?v=qP1Q7MV4zYE&list=PLXa8l0dq5zRn9hMgPmB4AVWKBpGSxXpKN"
            },
            {
              "title": "Montagem e Manutenção de Inventários - Rotina 1731 - Parte 2",
              "url": "https://www.youtube.com/watch?v=xa2G9m1nBgo&list=PLXa8l0dq5zRn9hMgPmB4AVWKBpGSxXpKN"
            },
            {
              "title": "Montagem e Manutenção de Inventários - Rotina 1731 - Parte 3",
              "url": "https://www.youtube.com/watch?v=OZb_ZqjYgXQ&list=PLXa8l0dq5zRn9hMgPmB4AVWKBpGSxXpKN"
            },
            {
              "title": "Montagem e Manutenção de Inventários - Rotina 1731 - Parte 4",
              "url": "https://www.youtube.com/watch?v=J8yM5s1xcrk&list=PLXa8l0dq5zRn9hMgPmB4AVWKBpGSxXpKN"
            },
            {
              "title": "Montagem e Manutenção de Inventários - Rotina 1731 - Parte 5",
              "url": "https://www.youtube.com/watch?v=Ihyud_0M0BQ&list=PLXa8l0dq5zRn9hMgPmB4AVWKBpGSxXpKN"
            },
            {
              "title": "Montagem e Manutenção de Inventários - Rotina 1731 - Parte 6",
              "url": "https://www.youtube.com/watch?v=QsdpP6sUA-k&list=PLXa8l0dq5zRn9hMgPmB4AVWKBpGSxXpKN"
            }
          ]
        },
        {
          "id": "wms-p2-t94",
          "group": "INVENTÁRIO — INVENTÁRIO GERAL",
          "routine": "1732",
          "title": "Digitar Inventário",
          "description": "",
          "responsible": "TOTVS / CLIENTE",
          "videos": [
            {
              "title": "Digitação de Inventário Manual - Rotina 1732 - Parte 1",
              "url": "https://www.youtube.com/watch?v=G8OsooCtTGw&list=PLXa8l0dq5zRn9hMgPmB4AVWKBpGSxXpKN"
            },
            {
              "title": "Digitação de Inventário Manual - Rotina 1732 - Parte 2",
              "url": "https://www.youtube.com/watch?v=TbSSrkPkyps&list=PLXa8l0dq5zRn9hMgPmB4AVWKBpGSxXpKN"
            }
          ]
        },
        {
          "id": "wms-p2-t95",
          "group": "INVENTÁRIO — INVENTÁRIO GERAL",
          "routine": "3717",
          "title": "Contagem de Inventário pelo RF",
          "description": "",
          "responsible": "TOTVS / CLIENTE",
          "videos": [
            {
              "title": "Digitação de Inventário no RF - Rotina 3717 - Parte 1",
              "url": "https://www.youtube.com/watch?v=nashois_DZE&list=PLXa8l0dq5zRn9hMgPmB4AVWKBpGSxXpKN"
            },
            {
              "title": "Digitação de Inventário no RF - Rotina 3717 - Parte 2",
              "url": "https://www.youtube.com/watch?v=cf2mpwywClU&list=PLXa8l0dq5zRn9hMgPmB4AVWKBpGSxXpKN"
            },
            {
              "title": "Digitação de Inventário no RF - Rotina 3717 - Parte 3",
              "url": "https://www.youtube.com/watch?v=DRqikPeZkXU&list=PLXa8l0dq5zRn9hMgPmB4AVWKBpGSxXpKN"
            },
            {
              "title": "Digitação de Inventário no RF - Rotina 3717 - Parte 4",
              "url": "https://www.youtube.com/watch?v=zDjWtsyKaX0&list=PLXa8l0dq5zRn9hMgPmB4AVWKBpGSxXpKN"
            }
          ]
        },
        {
          "id": "wms-p2-t96",
          "group": "INVENTÁRIO — INVENTÁRIO GERAL",
          "routine": "1733",
          "title": "Emitir Relatórios de Divergência",
          "description": "",
          "responsible": "TOTVS / CLIENTE",
          "videos": [
            {
              "title": "Gestão do Inventário WMS - Rotina 1733",
              "url": "https://www.youtube.com/watch?v=myQJPucixus&list=PLXa8l0dq5zRn9hMgPmB4AVWKBpGSxXpKN"
            }
          ]
        },
        {
          "id": "wms-p2-t97",
          "group": "INVENTÁRIO — INVENTÁRIO GERAL",
          "routine": "1731",
          "title": "Atualizar e Cancelar Inventário",
          "description": "",
          "responsible": "TOTVS / CLIENTE",
          "videos": [
            {
              "title": "Montagem e Manutenção de Inventários - Rotina 1731 - Parte 1",
              "url": "https://www.youtube.com/watch?v=qP1Q7MV4zYE&list=PLXa8l0dq5zRn9hMgPmB4AVWKBpGSxXpKN"
            },
            {
              "title": "Montagem e Manutenção de Inventários - Rotina 1731 - Parte 2",
              "url": "https://www.youtube.com/watch?v=xa2G9m1nBgo&list=PLXa8l0dq5zRn9hMgPmB4AVWKBpGSxXpKN"
            },
            {
              "title": "Montagem e Manutenção de Inventários - Rotina 1731 - Parte 3",
              "url": "https://www.youtube.com/watch?v=OZb_ZqjYgXQ&list=PLXa8l0dq5zRn9hMgPmB4AVWKBpGSxXpKN"
            },
            {
              "title": "Montagem e Manutenção de Inventários - Rotina 1731 - Parte 4",
              "url": "https://www.youtube.com/watch?v=J8yM5s1xcrk&list=PLXa8l0dq5zRn9hMgPmB4AVWKBpGSxXpKN"
            },
            {
              "title": "Montagem e Manutenção de Inventários - Rotina 1731 - Parte 5",
              "url": "https://www.youtube.com/watch?v=Ihyud_0M0BQ&list=PLXa8l0dq5zRn9hMgPmB4AVWKBpGSxXpKN"
            },
            {
              "title": "Montagem e Manutenção de Inventários - Rotina 1731 - Parte 6",
              "url": "https://www.youtube.com/watch?v=QsdpP6sUA-k&list=PLXa8l0dq5zRn9hMgPmB4AVWKBpGSxXpKN"
            }
          ]
        },
        {
          "id": "wms-p2-t98",
          "group": "INVENTÁRIO — INVENTÁRIO GERAL",
          "routine": "1731",
          "title": "Atualizar Estoque Endereçado",
          "description": "",
          "responsible": "TOTVS / CLIENTE",
          "videos": [
            {
              "title": "Montagem e Manutenção de Inventários - Rotina 1731 - Parte 1",
              "url": "https://www.youtube.com/watch?v=qP1Q7MV4zYE&list=PLXa8l0dq5zRn9hMgPmB4AVWKBpGSxXpKN"
            },
            {
              "title": "Montagem e Manutenção de Inventários - Rotina 1731 - Parte 2",
              "url": "https://www.youtube.com/watch?v=xa2G9m1nBgo&list=PLXa8l0dq5zRn9hMgPmB4AVWKBpGSxXpKN"
            },
            {
              "title": "Montagem e Manutenção de Inventários - Rotina 1731 - Parte 3",
              "url": "https://www.youtube.com/watch?v=OZb_ZqjYgXQ&list=PLXa8l0dq5zRn9hMgPmB4AVWKBpGSxXpKN"
            },
            {
              "title": "Montagem e Manutenção de Inventários - Rotina 1731 - Parte 4",
              "url": "https://www.youtube.com/watch?v=J8yM5s1xcrk&list=PLXa8l0dq5zRn9hMgPmB4AVWKBpGSxXpKN"
            },
            {
              "title": "Montagem e Manutenção de Inventários - Rotina 1731 - Parte 5",
              "url": "https://www.youtube.com/watch?v=Ihyud_0M0BQ&list=PLXa8l0dq5zRn9hMgPmB4AVWKBpGSxXpKN"
            },
            {
              "title": "Montagem e Manutenção de Inventários - Rotina 1731 - Parte 6",
              "url": "https://www.youtube.com/watch?v=QsdpP6sUA-k&list=PLXa8l0dq5zRn9hMgPmB4AVWKBpGSxXpKN"
            }
          ]
        },
        {
          "id": "wms-p2-t99",
          "group": "INVENTÁRIO — INVENTÁRIO GERAL",
          "routine": "1737",
          "title": "Atualizar Estoque Gerencial",
          "description": "",
          "responsible": "TOTVS / CLIENTE",
          "videos": [
            {
              "title": "Atualização Gerencial do Inventário - Rotina 1737",
              "url": "https://www.youtube.com/watch?v=UC8qmf2ZXpA&list=PLXa8l0dq5zRn9hMgPmB4AVWKBpGSxXpKN"
            }
          ]
        },
        {
          "id": "wms-p2-t100",
          "group": "RELATÓRIOS — RELATÓRIOS AUXILIARES",
          "routine": "1707",
          "title": "Relatório de Produtos / Endereços e Movimentações",
          "description": "",
          "responsible": "TOTVS / CLIENTE",
          "videos": [
            {
              "title": "Consultas Auxiliares - Rotina 1707 - Parte 1",
              "url": "https://www.youtube.com/watch?v=YDb6Ng64Vuo&list=PLXa8l0dq5zRn9hMgPmB4AVWKBpGSxXpKN"
            },
            {
              "title": "Consultas Auxiliares - Rotina 1707 - Parte 2",
              "url": "https://www.youtube.com/watch?v=y0rPOHa_GlM&list=PLXa8l0dq5zRn9hMgPmB4AVWKBpGSxXpKN"
            },
            {
              "title": "Consultas Auxiliares - Rotina 1707 - Parte 3",
              "url": "https://www.youtube.com/watch?v=SpiD-OJIiyE&list=PLXa8l0dq5zRn9hMgPmB4AVWKBpGSxXpKN"
            },
            {
              "title": "Consultas Auxiliares - Rotina 1707 - Parte 4",
              "url": "https://www.youtube.com/watch?v=_K8JlM9y2S0&list=PLXa8l0dq5zRn9hMgPmB4AVWKBpGSxXpKN"
            },
            {
              "title": "Consultas Auxiliares - Rotina 1707 - Parte 5",
              "url": "https://www.youtube.com/watch?v=9iGZ3zrLKgY&list=PLXa8l0dq5zRn9hMgPmB4AVWKBpGSxXpKN"
            },
            {
              "title": "Consultas Auxiliares - Rotina 1707 - Parte 6",
              "url": "https://www.youtube.com/watch?v=cCJ-5UNuenI&list=PLXa8l0dq5zRn9hMgPmB4AVWKBpGSxXpKN"
            },
            {
              "title": "Consultas Auxiliares - Rotina 1707 - Parte 7",
              "url": "https://www.youtube.com/watch?v=AJTUy6_423k&list=PLXa8l0dq5zRn9hMgPmB4AVWKBpGSxXpKN"
            }
          ]
        },
        {
          "id": "wms-p2-t101",
          "group": "RELATÓRIOS — RELATÓRIOS AUXILIARES",
          "routine": "1772",
          "title": "Checar Layouts de Endereços",
          "description": "",
          "responsible": "TOTVS / CLIENTE",
          "videos": [
            {
              "title": "Posição Física do CD - Rotina 1772",
              "url": "https://www.youtube.com/watch?v=4uJSPXbP3GE&list=PLXa8l0dq5zRn9hMgPmB4AVWKBpGSxXpKN"
            }
          ]
        },
        {
          "id": "wms-p2-t102",
          "group": "RELATÓRIOS — RELATÓRIOS AUXILIARES",
          "routine": "",
          "title": "Arquivamento de OS / Bônus Avaliados pelo Gerente de Logística",
          "description": "",
          "responsible": "TOTVS / CLIENTE",
          "videos": []
        }
      ],
      "startDay": 131,
      "endDay": 136
    },
    {
      "number": 16,
      "id": "replicacao-treinamento-wms",
      "isWms": true,
      "title": "Replicação do Treinamento WMS",
      "responsible": "CLIENTE",
      "durationLabel": "2 meses",
      "durationDays": 60,
      "summary": "Período de replicação e prática interna pelo cliente de todas as operações do WMS WinThor em ambiente de treinamento.",
      "objective": "Garantir que toda a equipe logística do cliente replique e domine os processos WMS aprendidos antes da virada.",
      "tasks": [
        {
          "id": "wms-p3-t1",
          "group": "COMPRAR MERCADORIA — EMITIR PEDIDO DE COMPRA",
          "routine": "220",
          "title": "Digitar Pedido de Compra (I)",
          "description": "",
          "responsible": "CLIENTE",
          "videos": [
            {
              "title": "220 - Digitar Pedido Compra - Parte I",
              "url": "https://www.youtube.com/watch?v=yVSXiY1AShc&list=PLXa8l0dq5zRmer_tpTtBkI7pJD5ZwbFT_"
            },
            {
              "title": "220 - Digitar Pedido Compra - Parte II",
              "url": "https://www.youtube.com/watch?v=s6A1WkAhqEs&list=PLXa8l0dq5zRmer_tpTtBkI7pJD5ZwbFT_"
            },
            {
              "title": "220 - Digitar Pedido Compra - Parte III",
              "url": "https://www.youtube.com/watch?v=6qZasGaEtgw&list=PLXa8l0dq5zRmer_tpTtBkI7pJD5ZwbFT_"
            },
            {
              "title": "220 - Digitar Pedido Compra - Parte IV",
              "url": "https://www.youtube.com/watch?v=o5devt4kgx0&list=PLXa8l0dq5zRmer_tpTtBkI7pJD5ZwbFT_"
            },
            {
              "title": "220 - Digitar Pedido Compra - Parte V",
              "url": "https://www.youtube.com/watch?v=SkYQ8TSGhBQ&list=PLXa8l0dq5zRmer_tpTtBkI7pJD5ZwbFT_"
            },
            {
              "title": "220 - Digitar Pedido Compra - Parte VI",
              "url": "https://www.youtube.com/watch?v=XCHW_CpyGpE&list=PLXa8l0dq5zRmer_tpTtBkI7pJD5ZwbFT_"
            },
            {
              "title": "220 - Digitar Pedido Compra - Parte VII",
              "url": "https://www.youtube.com/watch?v=JNZQVINRKaY&list=PLXa8l0dq5zRmer_tpTtBkI7pJD5ZwbFT_"
            }
          ]
        },
        {
          "id": "wms-p3-t2",
          "group": "COMPRAR MERCADORIA — RECEBER MERCADORIA",
          "routine": "1301",
          "title": "Lançar Nota de Entrada de Mercadoria (I)",
          "description": "",
          "responsible": "CLIENTE",
          "videos": [
            {
              "title": "1301 - Receber Mercadoria - Parte I",
              "url": "https://www.youtube.com/watch?v=quR-MWS2sKk&list=PLXa8l0dq5zRmer_tpTtBkI7pJD5ZwbFT_"
            },
            {
              "title": "1301 - Receber Mercadoria - Parte II",
              "url": "https://www.youtube.com/watch?v=cF0beaLOm-0&list=PLXa8l0dq5zRmer_tpTtBkI7pJD5ZwbFT_"
            },
            {
              "title": "1301 - Receber Mercadoria - Parte III",
              "url": "https://www.youtube.com/watch?v=iHuEN9leQ68&list=PLXa8l0dq5zRmer_tpTtBkI7pJD5ZwbFT_"
            },
            {
              "title": "1301 - Entrada de Mercadoria tipo \"S\"",
              "url": "https://www.youtube.com/watch?v=WQnXLFDVBNU&list=PLXa8l0dq5zRn1y67NWRdKSMCCllm7Dh37"
            },
            {
              "title": "1301 - Entrada de Mercadoria tipo \"R\"",
              "url": "https://www.youtube.com/watch?v=zqXzfAjAPBs&list=PLXa8l0dq5zRn1y67NWRdKSMCCllm7Dh37"
            },
            {
              "title": "1301 - Processo de conta e ordem",
              "url": "https://www.youtube.com/watch?v=2tGTpkUd0gQ&list=PLXa8l0dq5zRmdNRw-zHJO3gzhcRt3km2k"
            }
          ]
        },
        {
          "id": "wms-p3-t3",
          "group": "COMPRAR MERCADORIA — CONFERIR ENTRADA DE MERCADORIA",
          "routine": "1757",
          "title": "Gerar WMS (I)",
          "description": "",
          "responsible": "CLIENTE",
          "videos": [
            {
              "title": "Gerar WMS - Rotina 1757",
              "url": "https://www.youtube.com/watch?v=Fi3L-aliOO4&list=PLXa8l0dq5zRn9hMgPmB4AVWKBpGSxXpKN"
            }
          ]
        },
        {
          "id": "wms-p3-t4",
          "group": "COMPRAR MERCADORIA — CONFERIR ENTRADA DE MERCADORIA",
          "routine": "1710",
          "title": "Gerar Bônus (I)",
          "description": "",
          "responsible": "CLIENTE",
          "videos": [
            {
              "title": "Montagem e Manutenção da Conferência - Rotina 1710 - Parte 1",
              "url": "https://www.youtube.com/watch?v=0N01enrKFUg&list=PLXa8l0dq5zRn9hMgPmB4AVWKBpGSxXpKN"
            },
            {
              "title": "Montagem e Manutenção da Conferência - Rotina 1710 - Parte 2",
              "url": "https://www.youtube.com/watch?v=zYKHovuGI7M&list=PLXa8l0dq5zRn9hMgPmB4AVWKBpGSxXpKN"
            },
            {
              "title": "Montagem e Manutenção da Conferência - Rotina 1710 - Parte 3",
              "url": "https://www.youtube.com/watch?v=KrJ0KGXvl9U&list=PLXa8l0dq5zRn9hMgPmB4AVWKBpGSxXpKN"
            }
          ]
        },
        {
          "id": "wms-p3-t5",
          "group": "COMPRAR MERCADORIA — CONFERIR ENTRADA DE MERCADORIA",
          "routine": "1711",
          "title": "Digitar Bônus (I)",
          "description": "",
          "responsible": "CLIENTE",
          "videos": [
            {
              "title": "Conferência de Mercadoria - Digitação Manual - Rotina 1711",
              "url": "https://www.youtube.com/watch?v=HKU98bmgqGs&list=PLXa8l0dq5zRn9hMgPmB4AVWKBpGSxXpKN"
            }
          ]
        },
        {
          "id": "wms-p3-t6",
          "group": "COMPRAR MERCADORIA — CONFERIR ENTRADA DE MERCADORIA",
          "routine": "3712",
          "title": "Conferência Cega de Bônus RF (I)",
          "description": "",
          "responsible": "CLIENTE",
          "videos": [
            {
              "title": "Conferência de Mercadoria - RF - Rotina 3712 - Parte 1",
              "url": "https://www.youtube.com/watch?v=PV7cErTNtbc&list=PLXa8l0dq5zRn9hMgPmB4AVWKBpGSxXpKN"
            },
            {
              "title": "Conferência de Mercadoria - RF - Rotina 3712 - Parte 2",
              "url": "https://www.youtube.com/watch?v=0SX4DagiNxw&list=PLXa8l0dq5zRn9hMgPmB4AVWKBpGSxXpKN"
            },
            {
              "title": "Conferência de Mercadoria - RF - Rotina 3712 - Parte 3",
              "url": "https://www.youtube.com/watch?v=4cd-9PC9Gak&list=PLXa8l0dq5zRn9hMgPmB4AVWKBpGSxXpKN"
            }
          ]
        },
        {
          "id": "wms-p3-t7",
          "group": "COMPRAR MERCADORIA — CONFERIR ENTRADA DE MERCADORIA",
          "routine": "1710",
          "title": "Emitir Divergências, Cancelamento e Fechamento de Bônus (I)",
          "description": "",
          "responsible": "CLIENTE",
          "videos": [
            {
              "title": "Montagem e Manutenção da Conferência - Rotina 1710 - Parte 1",
              "url": "https://www.youtube.com/watch?v=0N01enrKFUg&list=PLXa8l0dq5zRn9hMgPmB4AVWKBpGSxXpKN"
            },
            {
              "title": "Montagem e Manutenção da Conferência - Rotina 1710 - Parte 2",
              "url": "https://www.youtube.com/watch?v=zYKHovuGI7M&list=PLXa8l0dq5zRn9hMgPmB4AVWKBpGSxXpKN"
            },
            {
              "title": "Montagem e Manutenção da Conferência - Rotina 1710 - Parte 3",
              "url": "https://www.youtube.com/watch?v=KrJ0KGXvl9U&list=PLXa8l0dq5zRn9hMgPmB4AVWKBpGSxXpKN"
            }
          ]
        },
        {
          "id": "wms-p3-t8",
          "group": "COMPRAR MERCADORIA — ENDEREÇAR MERCADORIA",
          "routine": "1704",
          "title": "Gerar Armazenagem Automática",
          "description": "",
          "responsible": "CLIENTE",
          "videos": [
            {
              "title": "Gerar Armazenagem Automática Conf. Fechada - Rotina 1704",
              "url": "https://www.youtube.com/watch?v=SZnPySRxGT4&list=PLXa8l0dq5zRn9hMgPmB4AVWKBpGSxXpKN"
            }
          ]
        },
        {
          "id": "wms-p3-t9",
          "group": "COMPRAR MERCADORIA — ENDEREÇAR MERCADORIA",
          "routine": "1708",
          "title": "Gerar Armazenagem Manualmente",
          "description": "",
          "responsible": "CLIENTE",
          "videos": [
            {
              "title": "Gerar Armazenagem Manual - Rotina 1708",
              "url": "https://www.youtube.com/watch?v=L33lRG--LcI&list=PLXa8l0dq5zRn9hMgPmB4AVWKBpGSxXpKN"
            }
          ]
        },
        {
          "id": "wms-p3-t10",
          "group": "COMPRAR MERCADORIA — ENDEREÇAR MERCADORIA",
          "routine": "3713",
          "title": "Endereçar por U.M.A no RF",
          "description": "",
          "responsible": "CLIENTE",
          "videos": [
            {
              "title": "Armazenagem Mercadoria - Rotina 3713",
              "url": "https://www.youtube.com/watch?v=wEgiPwx88DU&list=PLXa8l0dq5zRn9hMgPmB4AVWKBpGSxXpKN"
            }
          ]
        },
        {
          "id": "wms-p3-t11",
          "group": "COMPRAR MERCADORIA — ENDEREÇAR MERCADORIA",
          "routine": "3719",
          "title": "Endereçar por O.S no RF",
          "description": "",
          "responsible": "CLIENTE",
          "videos": [
            {
              "title": "Armazenagem Mercadoria - Rotina 3713",
              "url": "https://www.youtube.com/watch?v=wEgiPwx88DU&list=PLXa8l0dq5zRn9hMgPmB4AVWKBpGSxXpKN"
            }
          ]
        },
        {
          "id": "wms-p3-t12",
          "group": "COMPRAR MERCADORIA — ENDEREÇAR MERCADORIA",
          "routine": "1705",
          "title": "Estornar Endereçamento",
          "description": "",
          "responsible": "CLIENTE",
          "videos": [
            {
              "title": "Cancelamento de Armazenagem - Rotina 1705",
              "url": "https://www.youtube.com/watch?v=ZDV6I032nDo&list=PLXa8l0dq5zRn9hMgPmB4AVWKBpGSxXpKN"
            }
          ]
        },
        {
          "id": "wms-p3-t13",
          "group": "COMPRAR MERCADORIA — ENDEREÇAR MERCADORIA",
          "routine": "1706",
          "title": "Emitir Ordem de Serviço",
          "description": "",
          "responsible": "CLIENTE",
          "videos": [
            {
              "title": "Layouts - Mapas e Etiquetas - Rotina 1756",
              "url": "https://www.youtube.com/watch?v=3HJ1uTwsXJI&list=PLXa8l0dq5zRn9hMgPmB4AVWKBpGSxXpKN"
            },
            {
              "title": "Emitir Etiquetas OS - Rotina 1762",
              "url": "https://www.youtube.com/watch?v=0Uo33mwIdOY&list=PLXa8l0dq5zRn9hMgPmB4AVWKBpGSxXpKN"
            }
          ]
        },
        {
          "id": "wms-p3-t14",
          "group": "COMPRAR MERCADORIA — ENDEREÇAR MERCADORIA",
          "routine": "1740",
          "title": "Iniciar Ordem de Serviço",
          "description": "",
          "responsible": "CLIENTE",
          "videos": [
            {
              "title": "Registrar Início e Término de Operação de OS - Rotina 3725",
              "url": "https://www.youtube.com/watch?v=4OrSmW87iow&list=PLXa8l0dq5zRn9hMgPmB4AVWKBpGSxXpKN"
            },
            {
              "title": "Gestão RF WMS - Rotina 1781",
              "url": "https://www.youtube.com/watch?v=OX18yZ97Pbo&list=PLXa8l0dq5zRn9hMgPmB4AVWKBpGSxXpKN"
            }
          ]
        },
        {
          "id": "wms-p3-t15",
          "group": "COMPRAR MERCADORIA — ENDEREÇAR MERCADORIA",
          "routine": "1755",
          "title": "Finalizar Ordem de Serviço",
          "description": "",
          "responsible": "CLIENTE",
          "videos": [
            {
              "title": "Registrar Término de OS - Rotina 1755",
              "url": "https://www.youtube.com/watch?v=ZVrQOOsT1gU&list=PLXa8l0dq5zRn9hMgPmB4AVWKBpGSxXpKN"
            }
          ]
        },
        {
          "id": "wms-p3-t16",
          "group": "COMPRAR MERCADORIA — DEVOLVER A FORNECEDOR",
          "routine": "1302",
          "title": "Lançar nota de devolução de fornecedor (I)",
          "description": "",
          "responsible": "CLIENTE",
          "videos": [
            {
              "title": "TOTVS Distribuição e Varejo (Linha WinThor) | Fluxo de Compras | Devolução Fornecedor (Rotina 1302)",
              "url": "https://www.youtube.com/watch?v=TqKBB4_741Y"
            }
          ]
        },
        {
          "id": "wms-p3-t17",
          "group": "COMPRAR MERCADORIA — DEVOLVER A FORNECEDOR",
          "routine": "1757",
          "title": "Gerar WMS (I)",
          "description": "",
          "responsible": "CLIENTE",
          "videos": [
            {
              "title": "Gerar WMS - Rotina 1757",
              "url": "https://www.youtube.com/watch?v=Fi3L-aliOO4&list=PLXa8l0dq5zRn9hMgPmB4AVWKBpGSxXpKN"
            }
          ]
        },
        {
          "id": "wms-p3-t18",
          "group": "COMPRAR MERCADORIA — DEVOLVER A FORNECEDOR",
          "routine": "1725",
          "title": "Gerar Mapa de Separação",
          "description": "",
          "responsible": "CLIENTE",
          "videos": [
            {
              "title": "Gerar Mapa de Devolução de Fornecedor - Rotina 1725",
              "url": "https://www.youtube.com/watch?v=3CJjCi3Z7II&list=PLXa8l0dq5zRn9hMgPmB4AVWKBpGSxXpKN"
            }
          ]
        },
        {
          "id": "wms-p3-t19",
          "group": "COMPRAR MERCADORIA — DEVOLVER A FORNECEDOR",
          "routine": "1706",
          "title": "Emitir Ordem de Serviço",
          "description": "",
          "responsible": "CLIENTE",
          "videos": [
            {
              "title": "Layouts - Mapas e Etiquetas - Rotina 1756",
              "url": "https://www.youtube.com/watch?v=3HJ1uTwsXJI&list=PLXa8l0dq5zRn9hMgPmB4AVWKBpGSxXpKN"
            },
            {
              "title": "Emitir Etiquetas OS - Rotina 1762",
              "url": "https://www.youtube.com/watch?v=0Uo33mwIdOY&list=PLXa8l0dq5zRn9hMgPmB4AVWKBpGSxXpKN"
            }
          ]
        },
        {
          "id": "wms-p3-t20",
          "group": "COMPRAR MERCADORIA — DEVOLVER A FORNECEDOR",
          "routine": "1726",
          "title": "Estornar Mapa de Separação",
          "description": "",
          "responsible": "CLIENTE",
          "videos": [
            {
              "title": "Estorno dos Mapas de Separação - Rotina 1726",
              "url": "https://www.youtube.com/watch?v=Ric7s5AGIHA&list=PLXa8l0dq5zRn9hMgPmB4AVWKBpGSxXpKN"
            }
          ]
        },
        {
          "id": "wms-p3-t21",
          "group": "COMPRAR MERCADORIA — DEVOLVER A FORNECEDOR",
          "routine": "1740",
          "title": "Iniciar Ordem de Serviço",
          "description": "",
          "responsible": "CLIENTE",
          "videos": [
            {
              "title": "Registrar Início e Término de Operação de OS - Rotina 3725",
              "url": "https://www.youtube.com/watch?v=4OrSmW87iow&list=PLXa8l0dq5zRn9hMgPmB4AVWKBpGSxXpKN"
            },
            {
              "title": "Gestão RF WMS - Rotina 1781",
              "url": "https://www.youtube.com/watch?v=OX18yZ97Pbo&list=PLXa8l0dq5zRn9hMgPmB4AVWKBpGSxXpKN"
            }
          ]
        },
        {
          "id": "wms-p3-t22",
          "group": "COMPRAR MERCADORIA — DEVOLVER A FORNECEDOR",
          "routine": "1755",
          "title": "Finalizar Ordem de Serviço",
          "description": "",
          "responsible": "CLIENTE",
          "videos": [
            {
              "title": "Registrar Término de OS - Rotina 1755",
              "url": "https://www.youtube.com/watch?v=ZVrQOOsT1gU&list=PLXa8l0dq5zRn9hMgPmB4AVWKBpGSxXpKN"
            }
          ]
        },
        {
          "id": "wms-p3-t23",
          "group": "COMPRAR MERCADORIA — DEVOLVER A FORNECEDOR",
          "routine": "3704",
          "title": "Separar O.S no RF",
          "description": "",
          "responsible": "CLIENTE",
          "videos": [
            {
              "title": "Separar OS - Rotina 3734 - Parte 1",
              "url": "https://www.youtube.com/watch?v=nAykJGIvaBM&list=PLXa8l0dq5zRn9hMgPmB4AVWKBpGSxXpKN"
            },
            {
              "title": "Separar OS - Rotina 3734 - Parte 2",
              "url": "https://www.youtube.com/watch?v=M6xY-h5zUq8&list=PLXa8l0dq5zRn9hMgPmB4AVWKBpGSxXpKN"
            }
          ]
        },
        {
          "id": "wms-p3-t24",
          "group": "COMPRAR MERCADORIA — DEVOLVER A FORNECEDOR",
          "routine": "3722",
          "title": "Separar Pedido Caixa Fechada",
          "description": "",
          "responsible": "CLIENTE",
          "videos": [
            {
              "title": "Separação Caixa Fechada - Rotina 3722",
              "url": "https://www.youtube.com/watch?v=QUw46LI9EWs&list=PLXa8l0dq5zRn9hMgPmB4AVWKBpGSxXpKN"
            }
          ]
        },
        {
          "id": "wms-p3-t25",
          "group": "COMPRAR MERCADORIA — DEVOLVER A FORNECEDOR",
          "routine": "3723",
          "title": "Separar Flow-Rack",
          "description": "",
          "responsible": "CLIENTE",
          "videos": [
            {
              "title": "Separação Flow Rack - Rotina 3723",
              "url": "https://www.youtube.com/watch?v=Qxokes-Mp-s&list=PLXa8l0dq5zRn9hMgPmB4AVWKBpGSxXpKN"
            }
          ]
        },
        {
          "id": "wms-p3-t26",
          "group": "COMPRAR MERCADORIA — DEVOLVER A FORNECEDOR",
          "routine": "3705",
          "title": "Conferir Separação no RF",
          "description": "",
          "responsible": "CLIENTE",
          "videos": [
            {
              "title": "Conferir OS RF - Rotina 3735 - Parte 1",
              "url": "https://www.youtube.com/watch?v=-K8jK6tKJQs&list=PLXa8l0dq5zRn9hMgPmB4AVWKBpGSxXpKN"
            },
            {
              "title": "Conferir OS RF - Rotina 3735 - Parte 2",
              "url": "https://www.youtube.com/watch?v=BT_SK5TAxq8&list=PLXa8l0dq5zRn9hMgPmB4AVWKBpGSxXpKN"
            }
          ]
        },
        {
          "id": "wms-p3-t27",
          "group": "COMPRAR MERCADORIA — DEVOLVER A FORNECEDOR",
          "routine": "1351",
          "title": "Emitir Nota Fiscal de Devolução a Fornecedor",
          "description": "",
          "responsible": "CLIENTE",
          "videos": []
        },
        {
          "id": "wms-p3-t28",
          "group": "EXPEDIÇÃO — SEPARAR POR CARREGAMENTO",
          "routine": "316",
          "title": "Registrar Pedido de Venda (I)",
          "description": "",
          "responsible": "CLIENTE",
          "videos": [
            {
              "title": "316 - Venda Manifesto",
              "url": "https://www.youtube.com/watch?v=ARfSi-Ump2M&list=PLXa8l0dq5zRmdNRw-zHJO3gzhcRt3km2k"
            }
          ]
        },
        {
          "id": "wms-p3-t29",
          "group": "EXPEDIÇÃO — SEPARAR POR CARREGAMENTO",
          "routine": "901",
          "title": "Montar Carga (I)",
          "description": "",
          "responsible": "CLIENTE",
          "videos": [
            {
              "title": "Rotina 901",
              "url": "https://www.youtube.com/watch?v=4Zu9MYcBX2I"
            }
          ]
        },
        {
          "id": "wms-p3-t30",
          "group": "EXPEDIÇÃO — SEPARAR POR CARREGAMENTO",
          "routine": "1757",
          "title": "Gerar WMS (I)",
          "description": "",
          "responsible": "CLIENTE",
          "videos": [
            {
              "title": "Gerar WMS - Rotina 1757",
              "url": "https://www.youtube.com/watch?v=Fi3L-aliOO4&list=PLXa8l0dq5zRn9hMgPmB4AVWKBpGSxXpKN"
            }
          ]
        },
        {
          "id": "wms-p3-t31",
          "group": "EXPEDIÇÃO — SEPARAR POR CARREGAMENTO",
          "routine": "1722",
          "title": "Gerar Mapa de Separação por Carregamento (I)",
          "description": "",
          "responsible": "CLIENTE",
          "videos": [
            {
              "title": "Gerar Mapa Separação - Rotina 1752",
              "url": "https://www.youtube.com/watch?v=WqLTY-yxkzU&list=PLXa8l0dq5zRn9hMgPmB4AVWKBpGSxXpKN"
            }
          ]
        },
        {
          "id": "wms-p3-t32",
          "group": "EXPEDIÇÃO — SEPARAR POR CARREGAMENTO",
          "routine": "1722",
          "title": "Gerar Mapa de Separação Paletizado",
          "description": "",
          "responsible": "CLIENTE",
          "videos": [
            {
              "title": "Gerar Mapa Separação - Rotina 1752",
              "url": "https://www.youtube.com/watch?v=WqLTY-yxkzU&list=PLXa8l0dq5zRn9hMgPmB4AVWKBpGSxXpKN"
            }
          ]
        },
        {
          "id": "wms-p3-t33",
          "group": "EXPEDIÇÃO — SEPARAR POR CARREGAMENTO",
          "routine": "1722",
          "title": "Gerar Mapa de Separação por Rua (I)",
          "description": "",
          "responsible": "CLIENTE",
          "videos": [
            {
              "title": "Gerar Mapa Separação - Rotina 1752",
              "url": "https://www.youtube.com/watch?v=WqLTY-yxkzU&list=PLXa8l0dq5zRn9hMgPmB4AVWKBpGSxXpKN"
            }
          ]
        },
        {
          "id": "wms-p3-t34",
          "group": "EXPEDIÇÃO — SEPARAR POR CARREGAMENTO",
          "routine": "1722",
          "title": "Gerar Mapa de Separação por Praça (I)",
          "description": "",
          "responsible": "CLIENTE",
          "videos": [
            {
              "title": "Gerar Mapa Separação - Rotina 1752",
              "url": "https://www.youtube.com/watch?v=WqLTY-yxkzU&list=PLXa8l0dq5zRn9hMgPmB4AVWKBpGSxXpKN"
            }
          ]
        },
        {
          "id": "wms-p3-t35",
          "group": "EXPEDIÇÃO — SEPARAR POR CARREGAMENTO",
          "routine": "1722",
          "title": "Gerar Mapa de Separação por Cidade",
          "description": "",
          "responsible": "CLIENTE",
          "videos": [
            {
              "title": "Gerar Mapa Separação - Rotina 1752",
              "url": "https://www.youtube.com/watch?v=WqLTY-yxkzU&list=PLXa8l0dq5zRn9hMgPmB4AVWKBpGSxXpKN"
            }
          ]
        },
        {
          "id": "wms-p3-t36",
          "group": "EXPEDIÇÃO — SEPARAR POR CARREGAMENTO",
          "routine": "1706",
          "title": "Emitir Ordem de Serviço",
          "description": "",
          "responsible": "CLIENTE",
          "videos": [
            {
              "title": "Layouts - Mapas e Etiquetas - Rotina 1756",
              "url": "https://www.youtube.com/watch?v=3HJ1uTwsXJI&list=PLXa8l0dq5zRn9hMgPmB4AVWKBpGSxXpKN"
            },
            {
              "title": "Emitir Etiquetas OS - Rotina 1762",
              "url": "https://www.youtube.com/watch?v=0Uo33mwIdOY&list=PLXa8l0dq5zRn9hMgPmB4AVWKBpGSxXpKN"
            }
          ]
        },
        {
          "id": "wms-p3-t37",
          "group": "EXPEDIÇÃO — SEPARAR POR CARREGAMENTO",
          "routine": "3704",
          "title": "Separar O.S de Carregamento no RF",
          "description": "",
          "responsible": "CLIENTE",
          "videos": [
            {
              "title": "Separar OS - Rotina 3734 - Parte 1",
              "url": "https://www.youtube.com/watch?v=nAykJGIvaBM&list=PLXa8l0dq5zRn9hMgPmB4AVWKBpGSxXpKN"
            },
            {
              "title": "Separar OS - Rotina 3734 - Parte 2",
              "url": "https://www.youtube.com/watch?v=M6xY-h5zUq8&list=PLXa8l0dq5zRn9hMgPmB4AVWKBpGSxXpKN"
            }
          ]
        },
        {
          "id": "wms-p3-t38",
          "group": "EXPEDIÇÃO — SEPARAR POR CARREGAMENTO",
          "routine": "1743",
          "title": "Corte de Produto",
          "description": "",
          "responsible": "CLIENTE",
          "videos": [
            {
              "title": "Corte de Produtos - Rotina 1743",
              "url": "https://www.youtube.com/watch?v=7Vfukl6ZBjU&list=PLXa8l0dq5zRn9hMgPmB4AVWKBpGSxXpKN"
            }
          ]
        },
        {
          "id": "wms-p3-t39",
          "group": "EXPEDIÇÃO — SEPARAR POR CARREGAMENTO",
          "routine": "1740",
          "title": "Iniciar Ordem de Serviço",
          "description": "",
          "responsible": "CLIENTE",
          "videos": [
            {
              "title": "Registrar Início e Término de Operação de OS - Rotina 3725",
              "url": "https://www.youtube.com/watch?v=4OrSmW87iow&list=PLXa8l0dq5zRn9hMgPmB4AVWKBpGSxXpKN"
            },
            {
              "title": "Gestão RF WMS - Rotina 1781",
              "url": "https://www.youtube.com/watch?v=OX18yZ97Pbo&list=PLXa8l0dq5zRn9hMgPmB4AVWKBpGSxXpKN"
            }
          ]
        },
        {
          "id": "wms-p3-t40",
          "group": "EXPEDIÇÃO — SEPARAR POR CARREGAMENTO",
          "routine": "1755",
          "title": "Finalizar Ordem de Serviço",
          "description": "",
          "responsible": "CLIENTE",
          "videos": [
            {
              "title": "Registrar Término de OS - Rotina 1755",
              "url": "https://www.youtube.com/watch?v=ZVrQOOsT1gU&list=PLXa8l0dq5zRn9hMgPmB4AVWKBpGSxXpKN"
            }
          ]
        },
        {
          "id": "wms-p3-t41",
          "group": "EXPEDIÇÃO — SEPARAR POR CARREGAMENTO",
          "routine": "3711",
          "title": "Conferência Carregamento no RF",
          "description": "",
          "responsible": "CLIENTE",
          "videos": [
            {
              "title": "Conferência de Embarque - Rotina 3720",
              "url": "https://www.youtube.com/watch?v=EZfkqSBW86Q&list=PLXa8l0dq5zRn9hMgPmB4AVWKBpGSxXpKN"
            }
          ]
        },
        {
          "id": "wms-p3-t42",
          "group": "EXPEDIÇÃO — SEPARAR POR CARREGAMENTO",
          "routine": "1402",
          "title": "Faturar Carga",
          "description": "",
          "responsible": "CLIENTE",
          "videos": [
            {
              "title": "1402 - Gerar Faturamento",
              "url": "https://www.youtube.com/watch?v=2jLNC4T7bd8"
            }
          ]
        },
        {
          "id": "wms-p3-t43",
          "group": "EXPEDIÇÃO — SEPARAR POR PEDIDO",
          "routine": "316",
          "title": "Registrar Pedido de Venda (I)",
          "description": "",
          "responsible": "CLIENTE",
          "videos": [
            {
              "title": "316 - Venda Manifesto",
              "url": "https://www.youtube.com/watch?v=ARfSi-Ump2M&list=PLXa8l0dq5zRmdNRw-zHJO3gzhcRt3km2k"
            }
          ]
        },
        {
          "id": "wms-p3-t44",
          "group": "EXPEDIÇÃO — SEPARAR POR PEDIDO",
          "routine": "1757",
          "title": "Gerar WMS (I)",
          "description": "",
          "responsible": "CLIENTE",
          "videos": [
            {
              "title": "Gerar WMS - Rotina 1757",
              "url": "https://www.youtube.com/watch?v=Fi3L-aliOO4&list=PLXa8l0dq5zRn9hMgPmB4AVWKBpGSxXpKN"
            }
          ]
        },
        {
          "id": "wms-p3-t45",
          "group": "EXPEDIÇÃO — SEPARAR POR PEDIDO",
          "routine": "1722",
          "title": "Gerar Mapa de Separação por Pedido",
          "description": "",
          "responsible": "CLIENTE",
          "videos": [
            {
              "title": "Gerar Mapa Separação - Rotina 1752",
              "url": "https://www.youtube.com/watch?v=WqLTY-yxkzU&list=PLXa8l0dq5zRn9hMgPmB4AVWKBpGSxXpKN"
            }
          ]
        },
        {
          "id": "wms-p3-t46",
          "group": "EXPEDIÇÃO — SEPARAR POR PEDIDO",
          "routine": "1706",
          "title": "Emitir Ordem de Serviço",
          "description": "",
          "responsible": "CLIENTE",
          "videos": [
            {
              "title": "Layouts - Mapas e Etiquetas - Rotina 1756",
              "url": "https://www.youtube.com/watch?v=3HJ1uTwsXJI&list=PLXa8l0dq5zRn9hMgPmB4AVWKBpGSxXpKN"
            },
            {
              "title": "Emitir Etiquetas OS - Rotina 1762",
              "url": "https://www.youtube.com/watch?v=0Uo33mwIdOY&list=PLXa8l0dq5zRn9hMgPmB4AVWKBpGSxXpKN"
            }
          ]
        },
        {
          "id": "wms-p3-t47",
          "group": "EXPEDIÇÃO — SEPARAR POR PEDIDO",
          "routine": "1726",
          "title": "Estornar Separação",
          "description": "",
          "responsible": "CLIENTE",
          "videos": [
            {
              "title": "Estorno dos Mapas de Separação - Rotina 1726",
              "url": "https://www.youtube.com/watch?v=Ric7s5AGIHA&list=PLXa8l0dq5zRn9hMgPmB4AVWKBpGSxXpKN"
            }
          ]
        },
        {
          "id": "wms-p3-t48",
          "group": "EXPEDIÇÃO — SEPARAR POR PEDIDO",
          "routine": "1740",
          "title": "Iniciar Ordem de Serviço",
          "description": "",
          "responsible": "CLIENTE",
          "videos": [
            {
              "title": "Registrar Início e Término de Operação de OS - Rotina 3725",
              "url": "https://www.youtube.com/watch?v=4OrSmW87iow&list=PLXa8l0dq5zRn9hMgPmB4AVWKBpGSxXpKN"
            },
            {
              "title": "Gestão RF WMS - Rotina 1781",
              "url": "https://www.youtube.com/watch?v=OX18yZ97Pbo&list=PLXa8l0dq5zRn9hMgPmB4AVWKBpGSxXpKN"
            }
          ]
        },
        {
          "id": "wms-p3-t49",
          "group": "EXPEDIÇÃO — SEPARAR POR PEDIDO",
          "routine": "3704",
          "title": "Separar por Pedido O.S",
          "description": "",
          "responsible": "CLIENTE",
          "videos": [
            {
              "title": "Separar OS - Rotina 3734 - Parte 1",
              "url": "https://www.youtube.com/watch?v=nAykJGIvaBM&list=PLXa8l0dq5zRn9hMgPmB4AVWKBpGSxXpKN"
            },
            {
              "title": "Separar OS - Rotina 3734 - Parte 2",
              "url": "https://www.youtube.com/watch?v=M6xY-h5zUq8&list=PLXa8l0dq5zRn9hMgPmB4AVWKBpGSxXpKN"
            }
          ]
        },
        {
          "id": "wms-p3-t50",
          "group": "EXPEDIÇÃO — SEPARAR POR PEDIDO",
          "routine": "3723",
          "title": "Separar por Pedido Flow-Rack no RF",
          "description": "",
          "responsible": "CLIENTE",
          "videos": [
            {
              "title": "Separação Flow Rack - Rotina 3723",
              "url": "https://www.youtube.com/watch?v=Qxokes-Mp-s&list=PLXa8l0dq5zRn9hMgPmB4AVWKBpGSxXpKN"
            }
          ]
        },
        {
          "id": "wms-p3-t51",
          "group": "EXPEDIÇÃO — SEPARAR POR PEDIDO",
          "routine": "3722",
          "title": "Separar por Pedido Caixa Fechada no RF",
          "description": "",
          "responsible": "CLIENTE",
          "videos": [
            {
              "title": "Separação Caixa Fechada - Rotina 3722",
              "url": "https://www.youtube.com/watch?v=QUw46LI9EWs&list=PLXa8l0dq5zRn9hMgPmB4AVWKBpGSxXpKN"
            }
          ]
        },
        {
          "id": "wms-p3-t52",
          "group": "EXPEDIÇÃO — SEPARAR POR PEDIDO",
          "routine": "1743",
          "title": "Corte de Produto",
          "description": "",
          "responsible": "CLIENTE",
          "videos": [
            {
              "title": "Corte de Produtos - Rotina 1743",
              "url": "https://www.youtube.com/watch?v=7Vfukl6ZBjU&list=PLXa8l0dq5zRn9hMgPmB4AVWKBpGSxXpKN"
            }
          ]
        },
        {
          "id": "wms-p3-t53",
          "group": "EXPEDIÇÃO — SEPARAR POR PEDIDO",
          "routine": "1759",
          "title": "Conferir Ordem de Serviço por Check-out",
          "description": "",
          "responsible": "CLIENTE",
          "videos": [
            {
              "title": "Conferir Checkout - Rotina 1759",
              "url": "https://www.youtube.com/watch?v=K6NhocefrXU&list=PLXa8l0dq5zRn9hMgPmB4AVWKBpGSxXpKN"
            }
          ]
        },
        {
          "id": "wms-p3-t54",
          "group": "EXPEDIÇÃO — SEPARAR POR PEDIDO",
          "routine": "3705",
          "title": "Conferência de Separação no RF",
          "description": "",
          "responsible": "CLIENTE",
          "videos": [
            {
              "title": "Conferir OS RF - Rotina 3735 - Parte 1",
              "url": "https://www.youtube.com/watch?v=-K8jK6tKJQs&list=PLXa8l0dq5zRn9hMgPmB4AVWKBpGSxXpKN"
            },
            {
              "title": "Conferir OS RF - Rotina 3735 - Parte 2",
              "url": "https://www.youtube.com/watch?v=BT_SK5TAxq8&list=PLXa8l0dq5zRn9hMgPmB4AVWKBpGSxXpKN"
            }
          ]
        },
        {
          "id": "wms-p3-t55",
          "group": "EXPEDIÇÃO — SEPARAR POR PEDIDO",
          "routine": "1755",
          "title": "Finalizar Ordem de Serviço",
          "description": "",
          "responsible": "CLIENTE",
          "videos": [
            {
              "title": "Registrar Término de OS - Rotina 1755",
              "url": "https://www.youtube.com/watch?v=ZVrQOOsT1gU&list=PLXa8l0dq5zRn9hMgPmB4AVWKBpGSxXpKN"
            }
          ]
        },
        {
          "id": "wms-p3-t56",
          "group": "EXPEDIÇÃO — SEPARAR POR PEDIDO",
          "routine": "901",
          "title": "Montar Carga (I)",
          "description": "",
          "responsible": "CLIENTE",
          "videos": [
            {
              "title": "Rotina 901",
              "url": "https://www.youtube.com/watch?v=4Zu9MYcBX2I"
            }
          ]
        },
        {
          "id": "wms-p3-t57",
          "group": "EXPEDIÇÃO — SEPARAR POR PEDIDO",
          "routine": "1402",
          "title": "Faturar Carga",
          "description": "",
          "responsible": "CLIENTE",
          "videos": [
            {
              "title": "1402 - Gerar Faturamento",
              "url": "https://www.youtube.com/watch?v=2jLNC4T7bd8"
            }
          ]
        },
        {
          "id": "wms-p3-t58",
          "group": "DEVOLUÇÃO DE MERCADORIA — REGISTRAR DEVOLUÇÃO DE CLIENTE",
          "routine": "1303",
          "title": "Registrar Devolução de Cliente (I)",
          "description": "",
          "responsible": "CLIENTE",
          "videos": [
            {
              "title": "How to - Como realizar devolução na rotina 1303 com Nota Fiscal própria?",
              "url": "https://www.youtube.com/watch?v=SlYIv1sboCk"
            },
            {
              "title": "How to - Como realizar devolução de venda com nota fiscal de cliente na rotina 1303?",
              "url": "https://www.youtube.com/watch?v=ZHXcwVAtkSY"
            }
          ]
        },
        {
          "id": "wms-p3-t59",
          "group": "DEVOLUÇÃO DE MERCADORIA — REGISTRAR DEVOLUÇÃO DE CLIENTE",
          "routine": "1757",
          "title": "Gerar WMS (I)",
          "description": "",
          "responsible": "CLIENTE",
          "videos": [
            {
              "title": "Gerar WMS - Rotina 1757",
              "url": "https://www.youtube.com/watch?v=Fi3L-aliOO4&list=PLXa8l0dq5zRn9hMgPmB4AVWKBpGSxXpKN"
            }
          ]
        },
        {
          "id": "wms-p3-t60",
          "group": "DEVOLUÇÃO DE MERCADORIA — REGISTRAR DEVOLUÇÃO DE CLIENTE",
          "routine": "1710",
          "title": "Gerar Bônus (I)",
          "description": "",
          "responsible": "CLIENTE",
          "videos": [
            {
              "title": "Montagem e Manutenção da Conferência - Rotina 1710 - Parte 1",
              "url": "https://www.youtube.com/watch?v=0N01enrKFUg&list=PLXa8l0dq5zRn9hMgPmB4AVWKBpGSxXpKN"
            },
            {
              "title": "Montagem e Manutenção da Conferência - Rotina 1710 - Parte 2",
              "url": "https://www.youtube.com/watch?v=zYKHovuGI7M&list=PLXa8l0dq5zRn9hMgPmB4AVWKBpGSxXpKN"
            },
            {
              "title": "Montagem e Manutenção da Conferência - Rotina 1710 - Parte 3",
              "url": "https://www.youtube.com/watch?v=KrJ0KGXvl9U&list=PLXa8l0dq5zRn9hMgPmB4AVWKBpGSxXpKN"
            }
          ]
        },
        {
          "id": "wms-p3-t61",
          "group": "DEVOLUÇÃO DE MERCADORIA — REGISTRAR DEVOLUÇÃO DE CLIENTE",
          "routine": "1711",
          "title": "Digitar Bônus (I)",
          "description": "",
          "responsible": "CLIENTE",
          "videos": [
            {
              "title": "Conferência de Mercadoria - Digitação Manual - Rotina 1711",
              "url": "https://www.youtube.com/watch?v=HKU98bmgqGs&list=PLXa8l0dq5zRn9hMgPmB4AVWKBpGSxXpKN"
            }
          ]
        },
        {
          "id": "wms-p3-t62",
          "group": "DEVOLUÇÃO DE MERCADORIA — REGISTRAR DEVOLUÇÃO DE CLIENTE",
          "routine": "1788",
          "title": "Fazer Check-in de Devolução",
          "description": "",
          "responsible": "CLIENTE",
          "videos": [
            {
              "title": "Checkin Devolução de Cliente - Rotina 1788",
              "url": "https://www.youtube.com/watch?v=Q1kinQ_cQj4&list=PLXa8l0dq5zRn9hMgPmB4AVWKBpGSxXpKN"
            }
          ]
        },
        {
          "id": "wms-p3-t63",
          "group": "DEVOLUÇÃO DE MERCADORIA — REGISTRAR DEVOLUÇÃO DE CLIENTE",
          "routine": "1710",
          "title": "Fechar Bônus de Devolução",
          "description": "",
          "responsible": "CLIENTE",
          "videos": [
            {
              "title": "Montagem e Manutenção da Conferência - Rotina 1710 - Parte 1",
              "url": "https://www.youtube.com/watch?v=0N01enrKFUg&list=PLXa8l0dq5zRn9hMgPmB4AVWKBpGSxXpKN"
            },
            {
              "title": "Montagem e Manutenção da Conferência - Rotina 1710 - Parte 2",
              "url": "https://www.youtube.com/watch?v=zYKHovuGI7M&list=PLXa8l0dq5zRn9hMgPmB4AVWKBpGSxXpKN"
            },
            {
              "title": "Montagem e Manutenção da Conferência - Rotina 1710 - Parte 3",
              "url": "https://www.youtube.com/watch?v=KrJ0KGXvl9U&list=PLXa8l0dq5zRn9hMgPmB4AVWKBpGSxXpKN"
            }
          ]
        },
        {
          "id": "wms-p3-t64",
          "group": "DEVOLUÇÃO DE MERCADORIA — REGISTRAR DEVOLUÇÃO DE CLIENTE",
          "routine": "3712",
          "title": "Conferência Cega de Bônus RF (I)",
          "description": "",
          "responsible": "CLIENTE",
          "videos": [
            {
              "title": "Conferência de Mercadoria - RF - Rotina 3712 - Parte 1",
              "url": "https://www.youtube.com/watch?v=PV7cErTNtbc&list=PLXa8l0dq5zRn9hMgPmB4AVWKBpGSxXpKN"
            },
            {
              "title": "Conferência de Mercadoria - RF - Rotina 3712 - Parte 2",
              "url": "https://www.youtube.com/watch?v=0SX4DagiNxw&list=PLXa8l0dq5zRn9hMgPmB4AVWKBpGSxXpKN"
            },
            {
              "title": "Conferência de Mercadoria - RF - Rotina 3712 - Parte 3",
              "url": "https://www.youtube.com/watch?v=4cd-9PC9Gak&list=PLXa8l0dq5zRn9hMgPmB4AVWKBpGSxXpKN"
            }
          ]
        },
        {
          "id": "wms-p3-t65",
          "group": "DEVOLUÇÃO DE MERCADORIA — REGISTRAR DEVOLUÇÃO DE CLIENTE",
          "routine": "3719",
          "title": "Armazenagem de Devolução de Cliente no RF",
          "description": "",
          "responsible": "CLIENTE",
          "videos": [
            {
              "title": "Armazenagem Mercadoria - Rotina 3713",
              "url": "https://www.youtube.com/watch?v=wEgiPwx88DU&list=PLXa8l0dq5zRn9hMgPmB4AVWKBpGSxXpKN"
            }
          ]
        },
        {
          "id": "wms-p3-t66",
          "group": "DEVOLUÇÃO DE MERCADORIA — REGISTRAR DEVOLUÇÃO DE CLIENTE",
          "routine": "1763",
          "title": "Armazenagem de Devolução",
          "description": "",
          "responsible": "CLIENTE",
          "videos": [
            {
              "title": "Gerar Armazenagem Dev. Cliente - Rotina 1763",
              "url": "https://www.youtube.com/watch?v=C8goWAwAZk8&list=PLXa8l0dq5zRn9hMgPmB4AVWKBpGSxXpKN"
            }
          ]
        },
        {
          "id": "wms-p3-t67",
          "group": "DEVOLUÇÃO DE MERCADORIA — REGISTRAR DEVOLUÇÃO DE CLIENTE",
          "routine": "1706",
          "title": "Emitir Ordem de Serviço",
          "description": "",
          "responsible": "CLIENTE",
          "videos": [
            {
              "title": "Layouts - Mapas e Etiquetas - Rotina 1756",
              "url": "https://www.youtube.com/watch?v=3HJ1uTwsXJI&list=PLXa8l0dq5zRn9hMgPmB4AVWKBpGSxXpKN"
            },
            {
              "title": "Emitir Etiquetas OS - Rotina 1762",
              "url": "https://www.youtube.com/watch?v=0Uo33mwIdOY&list=PLXa8l0dq5zRn9hMgPmB4AVWKBpGSxXpKN"
            }
          ]
        },
        {
          "id": "wms-p3-t68",
          "group": "DEVOLUÇÃO DE MERCADORIA — REGISTRAR DEVOLUÇÃO DE CLIENTE",
          "routine": "1740",
          "title": "Iniciar Ordem de Serviço",
          "description": "",
          "responsible": "CLIENTE",
          "videos": [
            {
              "title": "Registrar Início e Término de Operação de OS - Rotina 3725",
              "url": "https://www.youtube.com/watch?v=4OrSmW87iow&list=PLXa8l0dq5zRn9hMgPmB4AVWKBpGSxXpKN"
            },
            {
              "title": "Gestão RF WMS - Rotina 1781",
              "url": "https://www.youtube.com/watch?v=OX18yZ97Pbo&list=PLXa8l0dq5zRn9hMgPmB4AVWKBpGSxXpKN"
            }
          ]
        },
        {
          "id": "wms-p3-t69",
          "group": "DEVOLUÇÃO DE MERCADORIA — REGISTRAR DEVOLUÇÃO DE CLIENTE",
          "routine": "1755",
          "title": "Finalizar Ordem de Serviço",
          "description": "",
          "responsible": "CLIENTE",
          "videos": [
            {
              "title": "Registrar Término de OS - Rotina 1755",
              "url": "https://www.youtube.com/watch?v=ZVrQOOsT1gU&list=PLXa8l0dq5zRn9hMgPmB4AVWKBpGSxXpKN"
            }
          ]
        },
        {
          "id": "wms-p3-t70",
          "group": "MOVIMENTAÇÃO INTERNA — ABASTECIMENTO CORRETIVO",
          "routine": "1722",
          "title": "Gerar Abastecimento Corretivo",
          "description": "",
          "responsible": "CLIENTE",
          "videos": [
            {
              "title": "Gerar Mapa Separação - Rotina 1752",
              "url": "https://www.youtube.com/watch?v=WqLTY-yxkzU&list=PLXa8l0dq5zRn9hMgPmB4AVWKBpGSxXpKN"
            }
          ]
        },
        {
          "id": "wms-p3-t71",
          "group": "MOVIMENTAÇÃO INTERNA — ABASTECIMENTO CORRETIVO",
          "routine": "1706",
          "title": "Emitir Ordem de Serviço",
          "description": "",
          "responsible": "CLIENTE",
          "videos": [
            {
              "title": "Layouts - Mapas e Etiquetas - Rotina 1756",
              "url": "https://www.youtube.com/watch?v=3HJ1uTwsXJI&list=PLXa8l0dq5zRn9hMgPmB4AVWKBpGSxXpKN"
            },
            {
              "title": "Emitir Etiquetas OS - Rotina 1762",
              "url": "https://www.youtube.com/watch?v=0Uo33mwIdOY&list=PLXa8l0dq5zRn9hMgPmB4AVWKBpGSxXpKN"
            }
          ]
        },
        {
          "id": "wms-p3-t72",
          "group": "MOVIMENTAÇÃO INTERNA — ABASTECIMENTO CORRETIVO",
          "routine": "1740",
          "title": "Iniciar Ordem de Serviço",
          "description": "",
          "responsible": "CLIENTE",
          "videos": [
            {
              "title": "Registrar Início e Término de Operação de OS - Rotina 3725",
              "url": "https://www.youtube.com/watch?v=4OrSmW87iow&list=PLXa8l0dq5zRn9hMgPmB4AVWKBpGSxXpKN"
            },
            {
              "title": "Gestão RF WMS - Rotina 1781",
              "url": "https://www.youtube.com/watch?v=OX18yZ97Pbo&list=PLXa8l0dq5zRn9hMgPmB4AVWKBpGSxXpKN"
            }
          ]
        },
        {
          "id": "wms-p3-t73",
          "group": "MOVIMENTAÇÃO INTERNA — ABASTECIMENTO CORRETIVO",
          "routine": "1755",
          "title": "Finalizar Ordem de Serviço",
          "description": "",
          "responsible": "CLIENTE",
          "videos": [
            {
              "title": "Registrar Término de OS - Rotina 1755",
              "url": "https://www.youtube.com/watch?v=ZVrQOOsT1gU&list=PLXa8l0dq5zRn9hMgPmB4AVWKBpGSxXpKN"
            }
          ]
        },
        {
          "id": "wms-p3-t74",
          "group": "MOVIMENTAÇÃO INTERNA — ABASTECIMENTO PREVENTIVO",
          "routine": "1723",
          "title": "Gerar Abastecimento Preventivo",
          "description": "",
          "responsible": "CLIENTE",
          "videos": [
            {
              "title": "Abastecimento Preventivo - Rotina 1723 - Parte 1",
              "url": "https://www.youtube.com/watch?v=SESLSMpK88g&list=PLXa8l0dq5zRn9hMgPmB4AVWKBpGSxXpKN"
            },
            {
              "title": "Abastecimento Preventivo - Rotina 1723 - Parte 2",
              "url": "https://www.youtube.com/watch?v=krCHKGRvDLY&list=PLXa8l0dq5zRn9hMgPmB4AVWKBpGSxXpKN"
            }
          ]
        },
        {
          "id": "wms-p3-t75",
          "group": "MOVIMENTAÇÃO INTERNA — ABASTECIMENTO PREVENTIVO",
          "routine": "1706",
          "title": "Emitir Ordem de Serviço",
          "description": "",
          "responsible": "CLIENTE",
          "videos": [
            {
              "title": "Layouts - Mapas e Etiquetas - Rotina 1756",
              "url": "https://www.youtube.com/watch?v=3HJ1uTwsXJI&list=PLXa8l0dq5zRn9hMgPmB4AVWKBpGSxXpKN"
            },
            {
              "title": "Emitir Etiquetas OS - Rotina 1762",
              "url": "https://www.youtube.com/watch?v=0Uo33mwIdOY&list=PLXa8l0dq5zRn9hMgPmB4AVWKBpGSxXpKN"
            }
          ]
        },
        {
          "id": "wms-p3-t76",
          "group": "MOVIMENTAÇÃO INTERNA — ABASTECIMENTO PREVENTIVO",
          "routine": "1740",
          "title": "Iniciar Ordem de Serviço",
          "description": "",
          "responsible": "CLIENTE",
          "videos": [
            {
              "title": "Registrar Início e Término de Operação de OS - Rotina 3725",
              "url": "https://www.youtube.com/watch?v=4OrSmW87iow&list=PLXa8l0dq5zRn9hMgPmB4AVWKBpGSxXpKN"
            },
            {
              "title": "Gestão RF WMS - Rotina 1781",
              "url": "https://www.youtube.com/watch?v=OX18yZ97Pbo&list=PLXa8l0dq5zRn9hMgPmB4AVWKBpGSxXpKN"
            }
          ]
        },
        {
          "id": "wms-p3-t77",
          "group": "MOVIMENTAÇÃO INTERNA — ABASTECIMENTO PREVENTIVO",
          "routine": "1755",
          "title": "Finalizar Ordem de Serviço",
          "description": "",
          "responsible": "CLIENTE",
          "videos": [
            {
              "title": "Registrar Término de OS - Rotina 1755",
              "url": "https://www.youtube.com/watch?v=ZVrQOOsT1gU&list=PLXa8l0dq5zRn9hMgPmB4AVWKBpGSxXpKN"
            }
          ]
        },
        {
          "id": "wms-p3-t78",
          "group": "MOVIMENTAÇÃO INTERNA — ABASTECIMENTO PREVENTIVO",
          "routine": "3710",
          "title": "Gerar Abastecimento Preventivo no RF",
          "description": "",
          "responsible": "CLIENTE",
          "videos": [
            {
              "title": "Abastecimento Preventivo RF - Rotina 3714",
              "url": "https://www.youtube.com/watch?v=fPHsjNsv28w&list=PLXa8l0dq5zRn9hMgPmB4AVWKBpGSxXpKN"
            }
          ]
        },
        {
          "id": "wms-p3-t79",
          "group": "MOVIMENTAÇÃO INTERNA — TRANSFERÊNCIA DE ENDEREÇO",
          "routine": "1709",
          "title": "Transferir Produto de Endereço",
          "description": "",
          "responsible": "CLIENTE",
          "videos": [
            {
              "title": "Transferência Manual - Rotina 1709",
              "url": "https://www.youtube.com/watch?v=sMaO35wT2es&list=PLXa8l0dq5zRn9hMgPmB4AVWKBpGSxXpKN"
            }
          ]
        },
        {
          "id": "wms-p3-t80",
          "group": "MOVIMENTAÇÃO INTERNA — TRANSFERÊNCIA DE ENDEREÇO",
          "routine": "1740",
          "title": "Iniciar Ordem de Serviço",
          "description": "",
          "responsible": "CLIENTE",
          "videos": [
            {
              "title": "Registrar Início e Término de Operação de OS - Rotina 3725",
              "url": "https://www.youtube.com/watch?v=4OrSmW87iow&list=PLXa8l0dq5zRn9hMgPmB4AVWKBpGSxXpKN"
            },
            {
              "title": "Gestão RF WMS - Rotina 1781",
              "url": "https://www.youtube.com/watch?v=OX18yZ97Pbo&list=PLXa8l0dq5zRn9hMgPmB4AVWKBpGSxXpKN"
            }
          ]
        },
        {
          "id": "wms-p3-t81",
          "group": "MOVIMENTAÇÃO INTERNA — TRANSFERÊNCIA DE ENDEREÇO",
          "routine": "1755",
          "title": "Finalizar Ordem de Serviço",
          "description": "",
          "responsible": "CLIENTE",
          "videos": [
            {
              "title": "Registrar Término de OS - Rotina 1755",
              "url": "https://www.youtube.com/watch?v=ZVrQOOsT1gU&list=PLXa8l0dq5zRn9hMgPmB4AVWKBpGSxXpKN"
            }
          ]
        },
        {
          "id": "wms-p3-t82",
          "group": "MOVIMENTAÇÃO INTERNA — TRANSFERÊNCIA DE ENDEREÇO",
          "routine": "3709",
          "title": "Transferir Produto de Endereço no RF",
          "description": "",
          "responsible": "CLIENTE",
          "videos": [
            {
              "title": "Transferência RF - Rotina 3709",
              "url": "https://www.youtube.com/watch?v=XpOqxKrUUEU&list=PLXa8l0dq5zRn9hMgPmB4AVWKBpGSxXpKN"
            }
          ]
        },
        {
          "id": "wms-p3-t83",
          "group": "MOVIMENTAÇÃO INTERNA — TRANSFERÊNCIA DE ENDEREÇO",
          "routine": "1721",
          "title": "Transferir Produtos Avariados",
          "description": "",
          "responsible": "CLIENTE",
          "videos": [
            {
              "title": "Informar Avaria Manual - Rotina 1721 - Parte 1",
              "url": "https://www.youtube.com/watch?v=duIWPMaFhC0&list=PLXa8l0dq5zRn9hMgPmB4AVWKBpGSxXpKN"
            },
            {
              "title": "Bloqueios de Estoque - Rotina 1721 - Parte 2",
              "url": "https://www.youtube.com/watch?v=no2Mdtwhesk&list=PLXa8l0dq5zRn9hMgPmB4AVWKBpGSxXpKN"
            },
            {
              "title": "Análise e Baixa de Avaria - Gerencial e WMS",
              "url": "https://www.youtube.com/watch?v=UYHdiiHXuR8&list=PLXa8l0dq5zRn9hMgPmB4AVWKBpGSxXpKN"
            }
          ]
        },
        {
          "id": "wms-p3-t84",
          "group": "MOVIMENTAÇÃO INTERNA — TRANSFERÊNCIA DE ENDEREÇO",
          "routine": "1706",
          "title": "Emitir Ordem de Serviço",
          "description": "",
          "responsible": "CLIENTE",
          "videos": [
            {
              "title": "Layouts - Mapas e Etiquetas - Rotina 1756",
              "url": "https://www.youtube.com/watch?v=3HJ1uTwsXJI&list=PLXa8l0dq5zRn9hMgPmB4AVWKBpGSxXpKN"
            },
            {
              "title": "Emitir Etiquetas OS - Rotina 1762",
              "url": "https://www.youtube.com/watch?v=0Uo33mwIdOY&list=PLXa8l0dq5zRn9hMgPmB4AVWKBpGSxXpKN"
            }
          ]
        },
        {
          "id": "wms-p3-t85",
          "group": "MOVIMENTAÇÃO INTERNA — TRANSFERÊNCIA DE ENDEREÇO",
          "routine": "1740",
          "title": "Iniciar Ordem de Serviço",
          "description": "",
          "responsible": "CLIENTE",
          "videos": [
            {
              "title": "Registrar Início e Término de Operação de OS - Rotina 3725",
              "url": "https://www.youtube.com/watch?v=4OrSmW87iow&list=PLXa8l0dq5zRn9hMgPmB4AVWKBpGSxXpKN"
            },
            {
              "title": "Gestão RF WMS - Rotina 1781",
              "url": "https://www.youtube.com/watch?v=OX18yZ97Pbo&list=PLXa8l0dq5zRn9hMgPmB4AVWKBpGSxXpKN"
            }
          ]
        },
        {
          "id": "wms-p3-t86",
          "group": "MOVIMENTAÇÃO INTERNA — TRANSFERÊNCIA DE ENDEREÇO",
          "routine": "1755",
          "title": "Finalizar Ordem de Serviço",
          "description": "",
          "responsible": "CLIENTE",
          "videos": [
            {
              "title": "Registrar Término de OS - Rotina 1755",
              "url": "https://www.youtube.com/watch?v=ZVrQOOsT1gU&list=PLXa8l0dq5zRn9hMgPmB4AVWKBpGSxXpKN"
            }
          ]
        },
        {
          "id": "wms-p3-t87",
          "group": "INVENTÁRIO — PARAMETRIZAÇÃO",
          "routine": "1730",
          "title": "Criar Parametrização de Inventário",
          "description": "",
          "responsible": "CLIENTE",
          "videos": [
            {
              "title": "Criar Parâmetros - Rotina 1730",
              "url": "https://www.youtube.com/watch?v=ZKB35u3GOhw&list=PLXa8l0dq5zRn9hMgPmB4AVWKBpGSxXpKN"
            }
          ]
        },
        {
          "id": "wms-p3-t88",
          "group": "INVENTÁRIO — INVENTÁRIO ROTATIVO",
          "routine": "1731",
          "title": "Montagem e Manutenção de Inventário",
          "description": "",
          "responsible": "CLIENTE",
          "videos": [
            {
              "title": "Montagem e Manutenção de Inventários - Rotina 1731 - Parte 1",
              "url": "https://www.youtube.com/watch?v=qP1Q7MV4zYE&list=PLXa8l0dq5zRn9hMgPmB4AVWKBpGSxXpKN"
            },
            {
              "title": "Montagem e Manutenção de Inventários - Rotina 1731 - Parte 2",
              "url": "https://www.youtube.com/watch?v=xa2G9m1nBgo&list=PLXa8l0dq5zRn9hMgPmB4AVWKBpGSxXpKN"
            },
            {
              "title": "Montagem e Manutenção de Inventários - Rotina 1731 - Parte 3",
              "url": "https://www.youtube.com/watch?v=OZb_ZqjYgXQ&list=PLXa8l0dq5zRn9hMgPmB4AVWKBpGSxXpKN"
            },
            {
              "title": "Montagem e Manutenção de Inventários - Rotina 1731 - Parte 4",
              "url": "https://www.youtube.com/watch?v=J8yM5s1xcrk&list=PLXa8l0dq5zRn9hMgPmB4AVWKBpGSxXpKN"
            },
            {
              "title": "Montagem e Manutenção de Inventários - Rotina 1731 - Parte 5",
              "url": "https://www.youtube.com/watch?v=Ihyud_0M0BQ&list=PLXa8l0dq5zRn9hMgPmB4AVWKBpGSxXpKN"
            },
            {
              "title": "Montagem e Manutenção de Inventários - Rotina 1731 - Parte 6",
              "url": "https://www.youtube.com/watch?v=QsdpP6sUA-k&list=PLXa8l0dq5zRn9hMgPmB4AVWKBpGSxXpKN"
            }
          ]
        },
        {
          "id": "wms-p3-t89",
          "group": "INVENTÁRIO — INVENTÁRIO ROTATIVO",
          "routine": "1732",
          "title": "Digitar Inventário",
          "description": "",
          "responsible": "CLIENTE",
          "videos": [
            {
              "title": "Digitação de Inventário Manual - Rotina 1732 - Parte 1",
              "url": "https://www.youtube.com/watch?v=G8OsooCtTGw&list=PLXa8l0dq5zRn9hMgPmB4AVWKBpGSxXpKN"
            },
            {
              "title": "Digitação de Inventário Manual - Rotina 1732 - Parte 2",
              "url": "https://www.youtube.com/watch?v=TbSSrkPkyps&list=PLXa8l0dq5zRn9hMgPmB4AVWKBpGSxXpKN"
            }
          ]
        },
        {
          "id": "wms-p3-t90",
          "group": "INVENTÁRIO — INVENTÁRIO ROTATIVO",
          "routine": "1733",
          "title": "Emitir Relatórios de Divergências",
          "description": "",
          "responsible": "CLIENTE",
          "videos": [
            {
              "title": "Gestão do Inventário WMS - Rotina 1733",
              "url": "https://www.youtube.com/watch?v=myQJPucixus&list=PLXa8l0dq5zRn9hMgPmB4AVWKBpGSxXpKN"
            }
          ]
        },
        {
          "id": "wms-p3-t91",
          "group": "INVENTÁRIO — INVENTÁRIO ROTATIVO",
          "routine": "1731",
          "title": "Atualizar e Cancelar Inventário",
          "description": "",
          "responsible": "CLIENTE",
          "videos": [
            {
              "title": "Montagem e Manutenção de Inventários - Rotina 1731 - Parte 1",
              "url": "https://www.youtube.com/watch?v=qP1Q7MV4zYE&list=PLXa8l0dq5zRn9hMgPmB4AVWKBpGSxXpKN"
            },
            {
              "title": "Montagem e Manutenção de Inventários - Rotina 1731 - Parte 2",
              "url": "https://www.youtube.com/watch?v=xa2G9m1nBgo&list=PLXa8l0dq5zRn9hMgPmB4AVWKBpGSxXpKN"
            },
            {
              "title": "Montagem e Manutenção de Inventários - Rotina 1731 - Parte 3",
              "url": "https://www.youtube.com/watch?v=OZb_ZqjYgXQ&list=PLXa8l0dq5zRn9hMgPmB4AVWKBpGSxXpKN"
            },
            {
              "title": "Montagem e Manutenção de Inventários - Rotina 1731 - Parte 4",
              "url": "https://www.youtube.com/watch?v=J8yM5s1xcrk&list=PLXa8l0dq5zRn9hMgPmB4AVWKBpGSxXpKN"
            },
            {
              "title": "Montagem e Manutenção de Inventários - Rotina 1731 - Parte 5",
              "url": "https://www.youtube.com/watch?v=Ihyud_0M0BQ&list=PLXa8l0dq5zRn9hMgPmB4AVWKBpGSxXpKN"
            },
            {
              "title": "Montagem e Manutenção de Inventários - Rotina 1731 - Parte 6",
              "url": "https://www.youtube.com/watch?v=QsdpP6sUA-k&list=PLXa8l0dq5zRn9hMgPmB4AVWKBpGSxXpKN"
            }
          ]
        },
        {
          "id": "wms-p3-t92",
          "group": "INVENTÁRIO — INVENTÁRIO ROTATIVO",
          "routine": "1737",
          "title": "Atualizar Estoque Gerencial",
          "description": "",
          "responsible": "CLIENTE",
          "videos": [
            {
              "title": "Atualização Gerencial do Inventário - Rotina 1737",
              "url": "https://www.youtube.com/watch?v=UC8qmf2ZXpA&list=PLXa8l0dq5zRn9hMgPmB4AVWKBpGSxXpKN"
            }
          ]
        },
        {
          "id": "wms-p3-t93",
          "group": "INVENTÁRIO — INVENTÁRIO GERAL",
          "routine": "1731",
          "title": "Montagem e Manutenção de Inventário",
          "description": "",
          "responsible": "CLIENTE",
          "videos": [
            {
              "title": "Montagem e Manutenção de Inventários - Rotina 1731 - Parte 1",
              "url": "https://www.youtube.com/watch?v=qP1Q7MV4zYE&list=PLXa8l0dq5zRn9hMgPmB4AVWKBpGSxXpKN"
            },
            {
              "title": "Montagem e Manutenção de Inventários - Rotina 1731 - Parte 2",
              "url": "https://www.youtube.com/watch?v=xa2G9m1nBgo&list=PLXa8l0dq5zRn9hMgPmB4AVWKBpGSxXpKN"
            },
            {
              "title": "Montagem e Manutenção de Inventários - Rotina 1731 - Parte 3",
              "url": "https://www.youtube.com/watch?v=OZb_ZqjYgXQ&list=PLXa8l0dq5zRn9hMgPmB4AVWKBpGSxXpKN"
            },
            {
              "title": "Montagem e Manutenção de Inventários - Rotina 1731 - Parte 4",
              "url": "https://www.youtube.com/watch?v=J8yM5s1xcrk&list=PLXa8l0dq5zRn9hMgPmB4AVWKBpGSxXpKN"
            },
            {
              "title": "Montagem e Manutenção de Inventários - Rotina 1731 - Parte 5",
              "url": "https://www.youtube.com/watch?v=Ihyud_0M0BQ&list=PLXa8l0dq5zRn9hMgPmB4AVWKBpGSxXpKN"
            },
            {
              "title": "Montagem e Manutenção de Inventários - Rotina 1731 - Parte 6",
              "url": "https://www.youtube.com/watch?v=QsdpP6sUA-k&list=PLXa8l0dq5zRn9hMgPmB4AVWKBpGSxXpKN"
            }
          ]
        },
        {
          "id": "wms-p3-t94",
          "group": "INVENTÁRIO — INVENTÁRIO GERAL",
          "routine": "1732",
          "title": "Digitar Inventário",
          "description": "",
          "responsible": "CLIENTE",
          "videos": [
            {
              "title": "Digitação de Inventário Manual - Rotina 1732 - Parte 1",
              "url": "https://www.youtube.com/watch?v=G8OsooCtTGw&list=PLXa8l0dq5zRn9hMgPmB4AVWKBpGSxXpKN"
            },
            {
              "title": "Digitação de Inventário Manual - Rotina 1732 - Parte 2",
              "url": "https://www.youtube.com/watch?v=TbSSrkPkyps&list=PLXa8l0dq5zRn9hMgPmB4AVWKBpGSxXpKN"
            }
          ]
        },
        {
          "id": "wms-p3-t95",
          "group": "INVENTÁRIO — INVENTÁRIO GERAL",
          "routine": "3717",
          "title": "Contagem de Inventário pelo RF",
          "description": "",
          "responsible": "CLIENTE",
          "videos": [
            {
              "title": "Digitação de Inventário no RF - Rotina 3717 - Parte 1",
              "url": "https://www.youtube.com/watch?v=nashois_DZE&list=PLXa8l0dq5zRn9hMgPmB4AVWKBpGSxXpKN"
            },
            {
              "title": "Digitação de Inventário no RF - Rotina 3717 - Parte 2",
              "url": "https://www.youtube.com/watch?v=cf2mpwywClU&list=PLXa8l0dq5zRn9hMgPmB4AVWKBpGSxXpKN"
            },
            {
              "title": "Digitação de Inventário no RF - Rotina 3717 - Parte 3",
              "url": "https://www.youtube.com/watch?v=DRqikPeZkXU&list=PLXa8l0dq5zRn9hMgPmB4AVWKBpGSxXpKN"
            },
            {
              "title": "Digitação de Inventário no RF - Rotina 3717 - Parte 4",
              "url": "https://www.youtube.com/watch?v=zDjWtsyKaX0&list=PLXa8l0dq5zRn9hMgPmB4AVWKBpGSxXpKN"
            }
          ]
        },
        {
          "id": "wms-p3-t96",
          "group": "INVENTÁRIO — INVENTÁRIO GERAL",
          "routine": "1733",
          "title": "Emitir Relatórios de Divergência",
          "description": "",
          "responsible": "CLIENTE",
          "videos": [
            {
              "title": "Gestão do Inventário WMS - Rotina 1733",
              "url": "https://www.youtube.com/watch?v=myQJPucixus&list=PLXa8l0dq5zRn9hMgPmB4AVWKBpGSxXpKN"
            }
          ]
        },
        {
          "id": "wms-p3-t97",
          "group": "INVENTÁRIO — INVENTÁRIO GERAL",
          "routine": "1731",
          "title": "Atualizar e Cancelar Inventário",
          "description": "",
          "responsible": "CLIENTE",
          "videos": [
            {
              "title": "Montagem e Manutenção de Inventários - Rotina 1731 - Parte 1",
              "url": "https://www.youtube.com/watch?v=qP1Q7MV4zYE&list=PLXa8l0dq5zRn9hMgPmB4AVWKBpGSxXpKN"
            },
            {
              "title": "Montagem e Manutenção de Inventários - Rotina 1731 - Parte 2",
              "url": "https://www.youtube.com/watch?v=xa2G9m1nBgo&list=PLXa8l0dq5zRn9hMgPmB4AVWKBpGSxXpKN"
            },
            {
              "title": "Montagem e Manutenção de Inventários - Rotina 1731 - Parte 3",
              "url": "https://www.youtube.com/watch?v=OZb_ZqjYgXQ&list=PLXa8l0dq5zRn9hMgPmB4AVWKBpGSxXpKN"
            },
            {
              "title": "Montagem e Manutenção de Inventários - Rotina 1731 - Parte 4",
              "url": "https://www.youtube.com/watch?v=J8yM5s1xcrk&list=PLXa8l0dq5zRn9hMgPmB4AVWKBpGSxXpKN"
            },
            {
              "title": "Montagem e Manutenção de Inventários - Rotina 1731 - Parte 5",
              "url": "https://www.youtube.com/watch?v=Ihyud_0M0BQ&list=PLXa8l0dq5zRn9hMgPmB4AVWKBpGSxXpKN"
            },
            {
              "title": "Montagem e Manutenção de Inventários - Rotina 1731 - Parte 6",
              "url": "https://www.youtube.com/watch?v=QsdpP6sUA-k&list=PLXa8l0dq5zRn9hMgPmB4AVWKBpGSxXpKN"
            }
          ]
        },
        {
          "id": "wms-p3-t98",
          "group": "INVENTÁRIO — INVENTÁRIO GERAL",
          "routine": "1731",
          "title": "Atualizar Estoque Endereçado",
          "description": "",
          "responsible": "CLIENTE",
          "videos": [
            {
              "title": "Montagem e Manutenção de Inventários - Rotina 1731 - Parte 1",
              "url": "https://www.youtube.com/watch?v=qP1Q7MV4zYE&list=PLXa8l0dq5zRn9hMgPmB4AVWKBpGSxXpKN"
            },
            {
              "title": "Montagem e Manutenção de Inventários - Rotina 1731 - Parte 2",
              "url": "https://www.youtube.com/watch?v=xa2G9m1nBgo&list=PLXa8l0dq5zRn9hMgPmB4AVWKBpGSxXpKN"
            },
            {
              "title": "Montagem e Manutenção de Inventários - Rotina 1731 - Parte 3",
              "url": "https://www.youtube.com/watch?v=OZb_ZqjYgXQ&list=PLXa8l0dq5zRn9hMgPmB4AVWKBpGSxXpKN"
            },
            {
              "title": "Montagem e Manutenção de Inventários - Rotina 1731 - Parte 4",
              "url": "https://www.youtube.com/watch?v=J8yM5s1xcrk&list=PLXa8l0dq5zRn9hMgPmB4AVWKBpGSxXpKN"
            },
            {
              "title": "Montagem e Manutenção de Inventários - Rotina 1731 - Parte 5",
              "url": "https://www.youtube.com/watch?v=Ihyud_0M0BQ&list=PLXa8l0dq5zRn9hMgPmB4AVWKBpGSxXpKN"
            },
            {
              "title": "Montagem e Manutenção de Inventários - Rotina 1731 - Parte 6",
              "url": "https://www.youtube.com/watch?v=QsdpP6sUA-k&list=PLXa8l0dq5zRn9hMgPmB4AVWKBpGSxXpKN"
            }
          ]
        },
        {
          "id": "wms-p3-t99",
          "group": "INVENTÁRIO — INVENTÁRIO GERAL",
          "routine": "1737",
          "title": "Atualizar Estoque Gerencial",
          "description": "",
          "responsible": "CLIENTE",
          "videos": [
            {
              "title": "Atualização Gerencial do Inventário - Rotina 1737",
              "url": "https://www.youtube.com/watch?v=UC8qmf2ZXpA&list=PLXa8l0dq5zRn9hMgPmB4AVWKBpGSxXpKN"
            }
          ]
        },
        {
          "id": "wms-p3-t100",
          "group": "RELATÓRIOS — RELATÓRIOS AUXILIARES",
          "routine": "1707",
          "title": "Relatório de Produtos / Endereços e Movimentações",
          "description": "",
          "responsible": "CLIENTE",
          "videos": [
            {
              "title": "Consultas Auxiliares - Rotina 1707 - Parte 1",
              "url": "https://www.youtube.com/watch?v=YDb6Ng64Vuo&list=PLXa8l0dq5zRn9hMgPmB4AVWKBpGSxXpKN"
            },
            {
              "title": "Consultas Auxiliares - Rotina 1707 - Parte 2",
              "url": "https://www.youtube.com/watch?v=y0rPOHa_GlM&list=PLXa8l0dq5zRn9hMgPmB4AVWKBpGSxXpKN"
            },
            {
              "title": "Consultas Auxiliares - Rotina 1707 - Parte 3",
              "url": "https://www.youtube.com/watch?v=SpiD-OJIiyE&list=PLXa8l0dq5zRn9hMgPmB4AVWKBpGSxXpKN"
            },
            {
              "title": "Consultas Auxiliares - Rotina 1707 - Parte 4",
              "url": "https://www.youtube.com/watch?v=_K8JlM9y2S0&list=PLXa8l0dq5zRn9hMgPmB4AVWKBpGSxXpKN"
            },
            {
              "title": "Consultas Auxiliares - Rotina 1707 - Parte 5",
              "url": "https://www.youtube.com/watch?v=9iGZ3zrLKgY&list=PLXa8l0dq5zRn9hMgPmB4AVWKBpGSxXpKN"
            },
            {
              "title": "Consultas Auxiliares - Rotina 1707 - Parte 6",
              "url": "https://www.youtube.com/watch?v=cCJ-5UNuenI&list=PLXa8l0dq5zRn9hMgPmB4AVWKBpGSxXpKN"
            },
            {
              "title": "Consultas Auxiliares - Rotina 1707 - Parte 7",
              "url": "https://www.youtube.com/watch?v=AJTUy6_423k&list=PLXa8l0dq5zRn9hMgPmB4AVWKBpGSxXpKN"
            }
          ]
        },
        {
          "id": "wms-p3-t101",
          "group": "RELATÓRIOS — RELATÓRIOS AUXILIARES",
          "routine": "1772",
          "title": "Checar Layouts de Endereços",
          "description": "",
          "responsible": "CLIENTE",
          "videos": [
            {
              "title": "Posição Física do CD - Rotina 1772",
              "url": "https://www.youtube.com/watch?v=4uJSPXbP3GE&list=PLXa8l0dq5zRn9hMgPmB4AVWKBpGSxXpKN"
            }
          ]
        },
        {
          "id": "wms-p3-t102",
          "group": "RELATÓRIOS — RELATÓRIOS AUXILIARES",
          "routine": "",
          "title": "Arquivamento de OS / Bônus Avaliados pelo Gerente de Logística",
          "description": "",
          "responsible": "CLIENTE",
          "videos": []
        }
      ],
      "startDay": 136,
      "endDay": 196
    },
    {
      "number": 7,
      "id": "replicacao-treinamento-1",
      "title": "Replicação do Treinamento Essencial 1",
      "responsible": "CLIENTE",
      "durationLabel": "1 mês",
      "durationDays": 30,
      "summary": "Validação da operação da empresa pelo cliente com base nas tarefas executadas no Treinamento Essencial 1, multiplicando o conhecimento aos usuários finais.",
      "objective": "Validar na prática os fluxos reais do dia a dia da empresa (compras, vendas, expedição, faturamento, financeiro e fiscal) com base no Essencial 1, garantindo aderência antes da próxima fase.",
      "tasks": [
        {
          "id": "e7-t1",
          "group": "ESCOPO DE VALIDAÇÃO (ESSENCIAL 1)",
          "routine": "",
          "title": "Compras e Recebimento",
          "description": "Emissão de pedidos de compra (220), entrada de notas fiscais (1301), manifestação (1095), bônus de conferência (1106) e devolução a fornecedor (1302).",
          "responsible": "CLIENTE",
          "videos": []
        },
        {
          "id": "e7-t2",
          "group": "ESCOPO DE VALIDAÇÃO (ESSENCIAL 1)",
          "routine": "",
          "title": "Precificação e Vendas",
          "description": "Precificação de produtos (201), bloqueio/desbloqueio (266), digitação e alteração de pedidos de venda (316/336) e autorização de descontos (301).",
          "responsible": "CLIENTE",
          "videos": []
        },
        {
          "id": "e7-t3",
          "group": "ESCOPO DE VALIDAÇÃO (ESSENCIAL 1)",
          "routine": "",
          "title": "Expedição e Faturamento",
          "description": "Montagem de carga (901), mapas de separação (902/938), cortes (1401/932), conferência (936), faturamento (1432/1402), NF-e (1452), boletos (1504) e romaneio (1407).",
          "responsible": "CLIENTE",
          "videos": []
        },
        {
          "id": "e7-t4",
          "group": "ESCOPO DE VALIDAÇÃO (ESSENCIAL 1)",
          "routine": "",
          "title": "Financeiro (Receber e Pagar)",
          "description": "Acerto de caixa/carga (410), baixa/prorrogação/agrupamento de títulos (1207/1231/1228), CNAB 400 (1501/1502), contas a pagar (749/750/775), conciliação (604) e vales (614).",
          "responsible": "CLIENTE",
          "videos": []
        },
        {
          "id": "e7-t5",
          "group": "ESCOPO DE VALIDAÇÃO (ESSENCIAL 1)",
          "routine": "",
          "title": "Rotinas de Atualização e Fiscal",
          "description": "Atualizações diárias/mensais (820/504/552/506), fechamento de livros fiscais (1000) e conferência básica de SPED (1097).",
          "responsible": "CLIENTE",
          "videos": []
        }
      ],
      "startDay": 101,
      "endDay": 131
    },
    {
      "number": 8,
      "id": "treinamento-essencial-2",
      "title": "Treinamento Essencial 2",
      "responsible": "TOTVS / CLIENTE",
      "durationLabel": "5 dias",
      "durationDays": 5,
      "summary": "Treinamento Essencial II (aproximadamente 32h + 5º dia tira-dúvidas) cobrindo verbas, metas, campanhas, cobrança, comissões, estoque avançado e obrigações fiscais.",
      "objective": "Aprofundar o domínio dos processos comerciais, financeiros, de estoque e obrigações fiscais no WinThor em 4 dias de treinamento + 1 dia de tira-dúvidas.",
      "tasks": [
        {
          "id": "e8-t1",
          "group": "1º DIA",
          "routine": "",
          "title": "Integração",
          "description": "Apresentação dos participantes",
          "responsible": "TOTVS / CLIENTE",
          "videos": []
        },
        {
          "id": "e8-t2",
          "group": "1º DIA",
          "routine": "",
          "title": "Contrato",
          "description": "Estabelecer as regras do treinamento, esclarecendo informações sobre o uso de celular, equipamentos, banheiro, participação, etc.",
          "responsible": "TOTVS / CLIENTE",
          "videos": []
        },
        {
          "id": "e8-t3",
          "group": "1º DIA",
          "routine": "",
          "title": "Agenda",
          "description": "Apresentar a agenda do dia e a programação do treinamento",
          "responsible": "TOTVS / CLIENTE",
          "videos": []
        },
        {
          "id": "e8-t4",
          "group": "1º DIA",
          "routine": "",
          "title": "Compras",
          "description": "Exercícios",
          "responsible": "TOTVS / CLIENTE",
          "videos": []
        },
        {
          "id": "e8-t5",
          "group": "1º DIA",
          "routine": "",
          "title": "Compras",
          "description": "Gerenciar Verbas e Bonificações - Cenários I ao III",
          "responsible": "TOTVS / CLIENTE",
          "videos": []
        },
        {
          "id": "e8-t6",
          "group": "1º DIA",
          "routine": "",
          "title": "Compras",
          "description": "Exercícios",
          "responsible": "TOTVS / CLIENTE",
          "videos": []
        },
        {
          "id": "e8-t7",
          "group": "1º DIA",
          "routine": "",
          "title": "Compras",
          "description": "Gerenciar Verbas e Bonificações - Cenários IV ao VII",
          "responsible": "TOTVS / CLIENTE",
          "videos": []
        },
        {
          "id": "e8-t8",
          "group": "1º DIA",
          "routine": "1824",
          "title": "Compras: Desdobramento de Verbas",
          "description": "1824 - Desdobramento de Verbas",
          "responsible": "TOTVS / CLIENTE",
          "videos": [
            {
              "title": "1824 - Desdobramento de Verbas",
              "url": "https://www.youtube.com/watch?v=_MAhzzC_6Zw&list=PLXa8l0dq5zRn1y67NWRdKSMCCllm7Dh37"
            }
          ]
        },
        {
          "id": "e8-t9",
          "group": "1º DIA",
          "routine": "",
          "title": "Compras",
          "description": "Exercícios",
          "responsible": "TOTVS / CLIENTE",
          "videos": []
        },
        {
          "id": "e8-t10",
          "group": "1º DIA",
          "routine": "1802",
          "title": "Compras: Emitir contrato de fornecimento de Verbas",
          "description": "1802 - Emitir contrato de fornecimento de Verbas",
          "responsible": "TOTVS / CLIENTE",
          "videos": []
        },
        {
          "id": "e8-t11",
          "group": "1º DIA",
          "routine": "1825",
          "title": "Compras: Relatório de Débito e Crédito de Fornecedor",
          "description": "1825 - Relatório de Débito e Crédito de Fornecedor",
          "responsible": "TOTVS / CLIENTE",
          "videos": [
            {
              "title": "1825 Relatório de Débito e Crédito",
              "url": "https://www.youtube.com/watch?v=Qd2B6UCrrh8&list=PLXa8l0dq5zRn1y67NWRdKSMCCllm7Dh37"
            }
          ]
        },
        {
          "id": "e8-t12",
          "group": "1º DIA",
          "routine": "1826",
          "title": "Compras: Extrato de Verbas",
          "description": "1826 - Extrato de Verbas",
          "responsible": "TOTVS / CLIENTE",
          "videos": [
            {
              "title": "1826 - Extrato de Verbas",
              "url": "https://www.youtube.com/watch?v=g1Rjr2_FWoQ&list=PLXa8l0dq5zRn1y67NWRdKSMCCllm7Dh37"
            }
          ]
        },
        {
          "id": "e8-t13",
          "group": "1º DIA",
          "routine": "1823",
          "title": "Compras: Alterar forma de pagamento de verbas",
          "description": "1823 - Alterar forma de pagamento de verbas",
          "responsible": "TOTVS / CLIENTE",
          "videos": [
            {
              "title": "1823 - Alterar forma de pagamento de verbas",
              "url": "https://www.youtube.com/watch?v=di498eWMUzc&list=PLXa8l0dq5zRn1y67NWRdKSMCCllm7Dh37"
            }
          ]
        },
        {
          "id": "e8-t14",
          "group": "1º DIA",
          "routine": "1822",
          "title": "Compras: Estornar baixa de verbas",
          "description": "1822 - Estornar baixa de verbas",
          "responsible": "TOTVS / CLIENTE",
          "videos": [
            {
              "title": "1822 - Estornar baixa de verbas",
              "url": "https://www.youtube.com/watch?v=BFeqOTC1wEY&list=PLXa8l0dq5zRn1y67NWRdKSMCCllm7Dh37"
            }
          ]
        },
        {
          "id": "e8-t15",
          "group": "1º DIA",
          "routine": "1804",
          "title": "Compras: Baixar verbas em desconto financeiro",
          "description": "1804 - Baixar verbas em desconto financeiro",
          "responsible": "TOTVS / CLIENTE",
          "videos": [
            {
              "title": "1804 - Baixar verbas em desconto financeiro",
              "url": "https://www.youtube.com/watch?v=qW1WMVxfLww&list=PLXa8l0dq5zRn1y67NWRdKSMCCllm7Dh37"
            }
          ]
        },
        {
          "id": "e8-t16",
          "group": "1º DIA",
          "routine": "1818",
          "title": "Compras: Estornar baixa de verbas em desconto financeiro",
          "description": "1818 - Estornar baixa de verbas em desconto financeiro",
          "responsible": "TOTVS / CLIENTE",
          "videos": [
            {
              "title": "1818 Estornar baixa de verbas em desconto",
              "url": "https://www.youtube.com/watch?v=EdripciUtUU&list=PLXa8l0dq5zRn1y67NWRdKSMCCllm7Dh37"
            }
          ]
        },
        {
          "id": "e8-t17",
          "group": "1º DIA",
          "routine": "1805",
          "title": "Compras: Conciliar Baixa de Verbas",
          "description": "1805 - Conciliar Baixa de Verbas",
          "responsible": "TOTVS / CLIENTE",
          "videos": [
            {
              "title": "1805 - Conciliar Baixa de Verbas",
              "url": "https://www.youtube.com/watch?v=w4iRfim8rng&list=PLXa8l0dq5zRn1y67NWRdKSMCCllm7Dh37"
            }
          ]
        },
        {
          "id": "e8-t18",
          "group": "1º DIA",
          "routine": "1815",
          "title": "Compras: Transferir Verbas entre Fornecedores",
          "description": "1815 - Transferir Verbas entre Fornecedores",
          "responsible": "TOTVS / CLIENTE",
          "videos": [
            {
              "title": "1815 Transferir Verbas entre Fornecedores",
              "url": "https://www.youtube.com/watch?v=KU1dvYOBnGc&list=PLXa8l0dq5zRn1y67NWRdKSMCCllm7Dh37"
            }
          ]
        },
        {
          "id": "e8-t19",
          "group": "1º DIA",
          "routine": "1812",
          "title": "Compras: Cancelar Verbas",
          "description": "1812 - Cancelar Verbas",
          "responsible": "TOTVS / CLIENTE",
          "videos": [
            {
              "title": "1812 - Cancelar Verbas",
              "url": "https://www.youtube.com/watch?v=ZNz9OfsnwxE&list=PLXa8l0dq5zRn1y67NWRdKSMCCllm7Dh37"
            }
          ]
        },
        {
          "id": "e8-t20",
          "group": "1º DIA",
          "routine": "",
          "title": "Compras",
          "description": "Exercícios",
          "responsible": "TOTVS / CLIENTE",
          "videos": []
        },
        {
          "id": "e8-t21",
          "group": "2º DIA",
          "routine": "",
          "title": "1ª Avaliação",
          "description": "Avaliação Teórica",
          "responsible": "TOTVS / CLIENTE",
          "videos": []
        },
        {
          "id": "e8-t22",
          "group": "2º DIA",
          "routine": "356",
          "title": "Gerar Débito e Crédito de RCA: Gerenciar Débito e Crédito de RCA",
          "description": "356 - Gerenciar Débito e Crédito de RCA",
          "responsible": "TOTVS / CLIENTE",
          "videos": [
            {
              "title": "356  Gerenciar Débito e Crédito de RCA P1",
              "url": "https://www.youtube.com/watch?v=jFO6HC8TS04&list=PLXa8l0dq5zRn1y67NWRdKSMCCllm7Dh37"
            },
            {
              "title": "356 Gerenciar Débito e Crédito de RCA P2",
              "url": "https://www.youtube.com/watch?v=svKyaFte8Z4&list=PLXa8l0dq5zRn1y67NWRdKSMCCllm7Dh37"
            },
            {
              "title": "356  Gerenciar Débito e Crédito de RCA P3",
              "url": "https://www.youtube.com/watch?v=h0rt7oB_IME&list=PLXa8l0dq5zRn1y67NWRdKSMCCllm7Dh37"
            }
          ]
        },
        {
          "id": "e8-t23",
          "group": "2º DIA",
          "routine": "311",
          "title": "Gerar Débito e Crédito de RCA: Emitir Relatório de Débito e Crédito de RCA",
          "description": "311 - Emitir Relatório de Débito e Crédito de RCA",
          "responsible": "TOTVS / CLIENTE",
          "videos": []
        },
        {
          "id": "e8-t24",
          "group": "2º DIA",
          "routine": "",
          "title": "Gerar Débito e Crédito de RCA",
          "description": "Exercícios",
          "responsible": "TOTVS / CLIENTE",
          "videos": []
        },
        {
          "id": "e8-t25",
          "group": "2º DIA",
          "routine": "589",
          "title": "Metas de Vendas: Geração de Dias Úteis",
          "description": "589 - Geração de Dias Úteis",
          "responsible": "TOTVS / CLIENTE",
          "videos": [
            {
              "title": "589 - Geração de Dias Úteis",
              "url": "https://www.youtube.com/watch?v=SIH3zG6lCGw&list=PLXa8l0dq5zRn1y67NWRdKSMCCllm7Dh37"
            }
          ]
        },
        {
          "id": "e8-t26",
          "group": "2º DIA",
          "routine": "353",
          "title": "Metas de Vendas: Lançamento de Metas por RCA/Valor",
          "description": "353 - Lançamento de Metas por RCA/Valor",
          "responsible": "TOTVS / CLIENTE",
          "videos": [
            {
              "title": "353 - Lançamento de Metas por RCA/Valor",
              "url": "https://www.youtube.com/watch?v=la_k6juIL1s&list=PLXa8l0dq5zRn1y67NWRdKSMCCllm7Dh37"
            }
          ]
        },
        {
          "id": "e8-t27",
          "group": "2º DIA",
          "routine": "367",
          "title": "Metas de Vendas: Acompanhar Desempenho de RCA",
          "description": "367 - Acompanhar Desempenho de RCA",
          "responsible": "TOTVS / CLIENTE",
          "videos": [
            {
              "title": "367 - Acompanhar Desempenho de RCA",
              "url": "https://www.youtube.com/watch?v=gHltp3Kb40A&list=PLXa8l0dq5zRn1y67NWRdKSMCCllm7Dh37"
            }
          ]
        },
        {
          "id": "e8-t28",
          "group": "2º DIA",
          "routine": "3305",
          "title": "Metas de Vendas: Cadastrar Metas Mensal/Dept./Séc/Prod./Fornecedor",
          "description": "3305 - Cadastrar Metas Mensal/Dept./Séc/Prod./Fornecedor",
          "responsible": "TOTVS / CLIENTE",
          "videos": [
            {
              "title": "3305 - Cadastrar Metas Mensal/Fornecedor",
              "url": "https://www.youtube.com/watch?v=T_vQFMpOKFE&list=PLXa8l0dq5zRn1y67NWRdKSMCCllm7Dh37"
            }
          ]
        },
        {
          "id": "e8-t29",
          "group": "2º DIA",
          "routine": "3309",
          "title": "Metas de Vendas: Configuração e Apuração da Campanha",
          "description": "3309 - Configuração e Apuração da Campanha",
          "responsible": "TOTVS / CLIENTE",
          "videos": [
            {
              "title": "3309 -Configuração e Apuração da Campanha",
              "url": "https://www.youtube.com/watch?v=KKtxrYyqlU4&list=PLXa8l0dq5zRn1y67NWRdKSMCCllm7Dh37"
            }
          ]
        },
        {
          "id": "e8-t30",
          "group": "2º DIA",
          "routine": "347",
          "title": "Metas de Vendas: Acompanhar metas por RCA",
          "description": "347 - Acompanhar metas por RCA",
          "responsible": "TOTVS / CLIENTE",
          "videos": [
            {
              "title": "347 -Emitir Acompanhamento Desempenho RCA",
              "url": "https://www.youtube.com/watch?v=OXQWplgHF-8&list=PLXa8l0dq5zRn1y67NWRdKSMCCllm7Dh37"
            }
          ]
        },
        {
          "id": "e8-t31",
          "group": "2º DIA",
          "routine": "322",
          "title": "Metas de Vendas: Acompanhar Vendas",
          "description": "322 - Acompanhar Vendas",
          "responsible": "TOTVS / CLIENTE",
          "videos": [
            {
              "title": "322 - Venda Por Departamento",
              "url": "https://www.youtube.com/watch?v=6tczj7SpeOM&list=PLXa8l0dq5zRn1y67NWRdKSMCCllm7Dh37"
            },
            {
              "title": "322 - Acompanhamento de Venda",
              "url": "https://www.youtube.com/watch?v=4PIgmszy7mc&list=PLXa8l0dq5zRn1y67NWRdKSMCCllm7Dh37"
            }
          ]
        },
        {
          "id": "e8-t32",
          "group": "2º DIA",
          "routine": "",
          "title": "Metas de Vendas",
          "description": "Exercícios",
          "responsible": "TOTVS / CLIENTE",
          "videos": []
        },
        {
          "id": "e8-t33",
          "group": "2º DIA",
          "routine": "523",
          "title": "Gerenciar Políticas Comerciais - Descontos: Por Plano de Pagamento",
          "description": "523 - Por Plano de Pagamento",
          "responsible": "TOTVS / CLIENTE",
          "videos": [
            {
              "title": "523 - Cadastrar Planos Pgtos - Parte I",
              "url": "https://www.youtube.com/watch?v=K81bE_q1K88&list=PLXa8l0dq5zRmer_tpTtBkI7pJD5ZwbFT_"
            },
            {
              "title": "523 - Cadastrar Planos Pgtos - Parte II",
              "url": "https://www.youtube.com/watch?v=Qc2BjDJOKwA&list=PLXa8l0dq5zRmer_tpTtBkI7pJD5ZwbFT_"
            },
            {
              "title": "523 - Desconto por Plano de Pagamento",
              "url": "https://www.youtube.com/watch?v=8iSwopmSHuw&list=PLXa8l0dq5zRn1y67NWRdKSMCCllm7Dh37"
            }
          ]
        },
        {
          "id": "e8-t34",
          "group": "2º DIA",
          "routine": "308",
          "title": "Gerenciar Políticas Comerciais - Descontos: Condições Comerciais do Cliente",
          "description": "308 - Condições Comerciais do Cliente",
          "responsible": "TOTVS / CLIENTE",
          "videos": [
            {
              "title": "308 - Cadastrar Cond Comerciais Cliente",
              "url": "https://www.youtube.com/watch?v=hGK-gM2Ztlo&list=PLXa8l0dq5zRmer_tpTtBkI7pJD5ZwbFT_"
            },
            {
              "title": "308 - Condições Comerciais do Cliente",
              "url": "https://www.youtube.com/watch?v=89Qa9S6tk84&list=PLXa8l0dq5zRn1y67NWRdKSMCCllm7Dh37"
            }
          ]
        },
        {
          "id": "e8-t35",
          "group": "2º DIA",
          "routine": "357",
          "title": "Gerenciar Políticas Comerciais - Descontos: Preço Fixo",
          "description": "357 - Preço Fixo",
          "responsible": "TOTVS / CLIENTE",
          "videos": [
            {
              "title": "357 - Cadastrar política de preço fixo",
              "url": "https://www.youtube.com/watch?v=Wa4qH9H16C4&list=PLXa8l0dq5zRn1y67NWRdKSMCCllm7Dh37"
            }
          ]
        },
        {
          "id": "e8-t36",
          "group": "2º DIA",
          "routine": "561",
          "title": "Gerenciar Políticas Comerciais - Descontos: Políticas de Desconto por Critérios",
          "description": "561 - Políticas de Desconto por Critérios",
          "responsible": "TOTVS / CLIENTE",
          "videos": [
            {
              "title": "561 - Cadastrar Política de Desconto - P1",
              "url": "https://www.youtube.com/watch?v=XoU21FEGxl8&list=PLXa8l0dq5zRn1y67NWRdKSMCCllm7Dh37"
            },
            {
              "title": "561 - Cadastrar Política de Desconto - P2",
              "url": "https://www.youtube.com/watch?v=tHUrfeCLdLg&list=PLXa8l0dq5zRn1y67NWRdKSMCCllm7Dh37"
            }
          ]
        },
        {
          "id": "e8-t37",
          "group": "2º DIA",
          "routine": "",
          "title": "Gerenciar Políticas Comerciais - Descontos",
          "description": "Exercícios",
          "responsible": "TOTVS / CLIENTE",
          "videos": []
        },
        {
          "id": "e8-t38",
          "group": "2º DIA",
          "routine": "3320",
          "title": "Gerenciar Campanhas: Cadastrar Campanhas de Brindes",
          "description": "3320 - Cadastrar Campanhas de Brindes",
          "responsible": "TOTVS / CLIENTE",
          "videos": [
            {
              "title": "3320 - Cadastrar Campanhas de Brindes",
              "url": "https://www.youtube.com/watch?v=KZBsDuMjBos&list=PLXa8l0dq5zRn1y67NWRdKSMCCllm7Dh37"
            },
            {
              "title": "3320 - Cadastrar Campanhas de Brindes",
              "url": "https://www.youtube.com/watch?v=xM3UzSMuw9E&list=PLXa8l0dq5zRn1y67NWRdKSMCCllm7Dh37"
            }
          ]
        },
        {
          "id": "e8-t39",
          "group": "2º DIA",
          "routine": "3306",
          "title": "Gerenciar Campanhas: Cadastrar Campanha de Descontos",
          "description": "3306 - Cadastrar Campanha de Descontos",
          "responsible": "TOTVS / CLIENTE",
          "videos": [
            {
              "title": "3306 - Cadastrar Campanha de Descontos",
              "url": "https://www.youtube.com/watch?v=dVsvaI51_s0&list=PLXa8l0dq5zRn1y67NWRdKSMCCllm7Dh37"
            }
          ]
        },
        {
          "id": "e8-t40",
          "group": "2º DIA",
          "routine": "",
          "title": "Gerenciar Campanhas",
          "description": "Exercícios",
          "responsible": "TOTVS / CLIENTE",
          "videos": []
        },
        {
          "id": "e8-t41",
          "group": "3º DIA",
          "routine": "618",
          "title": "Crédito de Cliente: Gerar Manualmente Crédito para Cliente",
          "description": "618 - Gerar Manualmente Crédito para Cliente",
          "responsible": "TOTVS / CLIENTE",
          "videos": [
            {
              "title": "618 Gerar Manualmente Crédito para Cliente",
              "url": "https://www.youtube.com/watch?v=WP7_cidTNx8&list=PLXa8l0dq5zRn1y67NWRdKSMCCllm7Dh37"
            }
          ]
        },
        {
          "id": "e8-t42",
          "group": "3º DIA",
          "routine": "619",
          "title": "Crédito de Cliente: Baixa/Estorno de Crédito Manualmente",
          "description": "619 - Baixa/Estorno de Crédito Manualmente",
          "responsible": "TOTVS / CLIENTE",
          "videos": [
            {
              "title": "619 -Baixa/Estorno de Crédito Manualmente",
              "url": "https://www.youtube.com/watch?v=w5w9p9fpbLU&list=PLXa8l0dq5zRn1y67NWRdKSMCCllm7Dh37"
            }
          ]
        },
        {
          "id": "e8-t43",
          "group": "3º DIA",
          "routine": "1286",
          "title": "Crédito de Cliente: Baixa Título com Crédito de Cliente",
          "description": "1286 - Baixa Título com Crédito de Cliente",
          "responsible": "TOTVS / CLIENTE",
          "videos": [
            {
              "title": "1286 -Baixa Título com Crédito de Cliente",
              "url": "https://www.youtube.com/watch?v=hjnVONs97ys&list=PLXa8l0dq5zRn1y67NWRdKSMCCllm7Dh37"
            }
          ]
        },
        {
          "id": "e8-t44",
          "group": "3º DIA",
          "routine": "1259",
          "title": "Crédito de Cliente: Lançamento de Restituição de Clientes",
          "description": "1259 - Lançamento de Restituição de Clientes",
          "responsible": "TOTVS / CLIENTE",
          "videos": [
            {
              "title": "1259 Lançamento de Restituição de Clientes",
              "url": "https://www.youtube.com/watch?v=8gVgJ7shknI&list=PLXa8l0dq5zRn1y67NWRdKSMCCllm7Dh37"
            }
          ]
        },
        {
          "id": "e8-t45",
          "group": "3º DIA",
          "routine": "628",
          "title": "Crédito de Cliente: Consultar Crédito",
          "description": "628 - Consultar Crédito",
          "responsible": "TOTVS / CLIENTE",
          "videos": [
            {
              "title": "628 - Consultar Crédito",
              "url": "https://www.youtube.com/watch?v=-sAfjoyYWks&list=PLXa8l0dq5zRn1y67NWRdKSMCCllm7Dh37"
            }
          ]
        },
        {
          "id": "e8-t46",
          "group": "3º DIA",
          "routine": "",
          "title": "Crédito de Cliente",
          "description": "Exercícios",
          "responsible": "TOTVS / CLIENTE",
          "videos": []
        },
        {
          "id": "e8-t47",
          "group": "3º DIA",
          "routine": "1219",
          "title": "Gerenciar Cobrança de Títulos a Receber: Conferir Títulos em aberto",
          "description": "1219 - Conferir Títulos em aberto",
          "responsible": "TOTVS / CLIENTE",
          "videos": [
            {
              "title": "1219 - Relatório de Títulos por Vencimento",
              "url": "https://www.youtube.com/watch?v=25rk_vtdNkQ"
            }
          ]
        },
        {
          "id": "e8-t48",
          "group": "3º DIA",
          "routine": "1283",
          "title": "Gerenciar Cobrança de Títulos a Receber: Borderô de Cobrança",
          "description": "1283 - Borderô de Cobrança",
          "responsible": "TOTVS / CLIENTE",
          "videos": [
            {
              "title": "1283 - Borderô de Cobrança",
              "url": "https://www.youtube.com/watch?v=nBy4JYI-gbE&list=PLXa8l0dq5zRn1y67NWRdKSMCCllm7Dh37"
            }
          ]
        },
        {
          "id": "e8-t49",
          "group": "3º DIA",
          "routine": "1213",
          "title": "Gerenciar Cobrança de Títulos a Receber: Carta de Cobrança",
          "description": "1213 - Carta de Cobrança",
          "responsible": "TOTVS / CLIENTE",
          "videos": [
            {
              "title": "1213 - Carta de Cobrança",
              "url": "https://www.youtube.com/watch?v=-j27WLMZX7s&list=PLXa8l0dq5zRn1y67NWRdKSMCCllm7Dh37"
            }
          ]
        },
        {
          "id": "e8-t50",
          "group": "3º DIA",
          "routine": "1214",
          "title": "Gerenciar Cobrança de Títulos a Receber: Registro e Acompanhamento de Histórico de Cobrança",
          "description": "1214 - Registro e Acompanhamento de Histórico de Cobrança",
          "responsible": "TOTVS / CLIENTE",
          "videos": [
            {
              "title": "1214 - Registro e Acompanhamento de Histó",
              "url": "https://www.youtube.com/watch?v=6hi2j5lqERo&list=PLXa8l0dq5zRn1y67NWRdKSMCCllm7Dh37"
            }
          ]
        },
        {
          "id": "e8-t51",
          "group": "3º DIA",
          "routine": "1215",
          "title": "Gerenciar Cobrança de Títulos a Receber: Relatório de Cobrança",
          "description": "1215 - Relatório de Cobrança",
          "responsible": "TOTVS / CLIENTE",
          "videos": [
            {
              "title": "1215 Relatório de Acompanhamento de Cobrança",
              "url": "https://www.youtube.com/watch?v=yvi-aiKWm84&list=PLXa8l0dq5zRn1y67NWRdKSMCCllm7Dh37"
            }
          ]
        },
        {
          "id": "e8-t52",
          "group": "3º DIA",
          "routine": "",
          "title": "Gerenciar Cobrança de Títulos a Receber",
          "description": "Exercícios",
          "responsible": "TOTVS / CLIENTE",
          "videos": []
        },
        {
          "id": "e8-t53",
          "group": "3º DIA",
          "routine": "1248",
          "title": "Acerto de Comissões: Relatório de Comissão por Liquidez",
          "description": "1248 - Relatório de Comissão por Liquidez",
          "responsible": "TOTVS / CLIENTE",
          "videos": [
            {
              "title": "1248 - Relatório de Comissão por Liquidez",
              "url": "https://www.youtube.com/watch?v=DTFpmr-mTrw&list=PLXa8l0dq5zRn1y67NWRdKSMCCllm7Dh37"
            }
          ]
        },
        {
          "id": "e8-t54",
          "group": "3º DIA",
          "routine": "1249",
          "title": "Acerto de Comissões: Relatório de Comissão por Faturamento",
          "description": "1249 - Relatório de Comissão por Faturamento",
          "responsible": "TOTVS / CLIENTE",
          "videos": [
            {
              "title": "1249 Relatório de Comissão por Faturamento",
              "url": "https://www.youtube.com/watch?v=NH_TtFh1Mz0&list=PLXa8l0dq5zRn1y67NWRdKSMCCllm7Dh37"
            }
          ]
        },
        {
          "id": "e8-t55",
          "group": "3º DIA",
          "routine": "1266",
          "title": "Acerto de Comissões: Apuração e Fechamento Automático de Comissão",
          "description": "1266 - Apuração e Fechamento Automático de Comissão",
          "responsible": "TOTVS / CLIENTE",
          "videos": [
            {
              "title": "1266 Apuração e Fechamento Automático Comissão",
              "url": "https://www.youtube.com/watch?v=o5imJ2Rmy7s&list=PLXa8l0dq5zRn1y67NWRdKSMCCllm7Dh37"
            }
          ]
        },
        {
          "id": "e8-t56",
          "group": "3º DIA",
          "routine": "",
          "title": "Acerto de Comissões",
          "description": "Exercícios",
          "responsible": "TOTVS / CLIENTE",
          "videos": []
        },
        {
          "id": "e8-t57",
          "group": "3º DIA",
          "routine": "772",
          "title": "Gerenciar Empréstimos: Empréstimos Bancários",
          "description": "772 - Empréstimos Bancários",
          "responsible": "TOTVS / CLIENTE",
          "videos": [
            {
              "title": "772 - Empréstimos Bancários",
              "url": "https://www.youtube.com/watch?v=iXl-u1NWS7g&list=PLXa8l0dq5zRn1y67NWRdKSMCCllm7Dh37"
            }
          ]
        },
        {
          "id": "e8-t58",
          "group": "3º DIA",
          "routine": "746",
          "title": "Adiantamento ao Fornecedor: Controle de Adiantamento ao Fornecedor",
          "description": "746 - Controle de Adiantamento ao Fornecedor",
          "responsible": "TOTVS / CLIENTE",
          "videos": [
            {
              "title": "Certificação TOTVS Distribuição e Varejo Linha Winthor 746 Controle de Adiantamento ao Fornecedor P1",
              "url": "https://www.youtube.com/watch?v=7gCN7Xeod0M&list=PLXa8l0dq5zRn1y67NWRdKSMCCllm7Dh37"
            },
            {
              "title": "Certificação TOTVS Distribuição e Varejo Linha Winthor 746 Controle de Adiantamento ao Fornecedor P2",
              "url": "https://www.youtube.com/watch?v=HtGNMZLyPZo&list=PLXa8l0dq5zRn1y67NWRdKSMCCllm7Dh37"
            }
          ]
        },
        {
          "id": "e8-t59",
          "group": "3º DIA",
          "routine": "120",
          "title": "Relatórios Gerenciais Financeiros: Resumo de Inadimplência",
          "description": "120 - Resumo de Inadimplência",
          "responsible": "TOTVS / CLIENTE",
          "videos": [
            {
              "title": "120 - Resumo de Inadimplência",
              "url": "https://www.youtube.com/watch?v=xVshogn4dRo&list=PLXa8l0dq5zRn1y67NWRdKSMCCllm7Dh37"
            }
          ]
        },
        {
          "id": "e8-t60",
          "group": "3º DIA",
          "routine": "163",
          "title": "Relatórios Gerenciais Financeiros: Conferência Financeira",
          "description": "163 - Conferência Financeira",
          "responsible": "TOTVS / CLIENTE",
          "videos": []
        },
        {
          "id": "e8-t61",
          "group": "3º DIA",
          "routine": "139",
          "title": "Relatórios Gerenciais Financeiros: Fluxo de Caixa",
          "description": "139 - Fluxo de Caixa",
          "responsible": "TOTVS / CLIENTE",
          "videos": [
            {
              "title": "139 - Fluxo de Caixa Sintético P1",
              "url": "https://www.youtube.com/watch?v=CysxOTK2ASU&list=PLXa8l0dq5zRn1y67NWRdKSMCCllm7Dh37"
            },
            {
              "title": "139 - Fluxo de Caixa Sintético P2",
              "url": "https://www.youtube.com/watch?v=CPVqwgwSM88&list=PLXa8l0dq5zRn1y67NWRdKSMCCllm7Dh37"
            }
          ]
        },
        {
          "id": "e8-t62",
          "group": "3º DIA",
          "routine": "",
          "title": "Relatórios Gerenciais Financeiros",
          "description": "Exercícios",
          "responsible": "TOTVS / CLIENTE",
          "videos": []
        },
        {
          "id": "e8-t63",
          "group": "3º DIA",
          "routine": "",
          "title": "2ª Avaliação",
          "description": "Avaliação Teórica",
          "responsible": "TOTVS / CLIENTE",
          "videos": []
        },
        {
          "id": "e8-t64",
          "group": "4º DIA",
          "routine": "1301",
          "title": "Entradas de Mercadorias: Entrada de Mercadoria tipo \"S\"",
          "description": "1301 - Entrada de Mercadoria tipo \"S\"",
          "responsible": "TOTVS / CLIENTE",
          "videos": [
            {
              "title": "1301 - Receber Mercadoria - Parte I",
              "url": "https://www.youtube.com/watch?v=quR-MWS2sKk&list=PLXa8l0dq5zRmer_tpTtBkI7pJD5ZwbFT_"
            },
            {
              "title": "1301 - Receber Mercadoria - Parte II",
              "url": "https://www.youtube.com/watch?v=cF0beaLOm-0&list=PLXa8l0dq5zRmer_tpTtBkI7pJD5ZwbFT_"
            },
            {
              "title": "1301 - Receber Mercadoria - Parte III",
              "url": "https://www.youtube.com/watch?v=iHuEN9leQ68&list=PLXa8l0dq5zRmer_tpTtBkI7pJD5ZwbFT_"
            },
            {
              "title": "1301 - Entrada de Mercadoria tipo \"S\"",
              "url": "https://www.youtube.com/watch?v=WQnXLFDVBNU&list=PLXa8l0dq5zRn1y67NWRdKSMCCllm7Dh37"
            },
            {
              "title": "1301 - Entrada de Mercadoria tipo \"R\"",
              "url": "https://www.youtube.com/watch?v=zqXzfAjAPBs&list=PLXa8l0dq5zRn1y67NWRdKSMCCllm7Dh37"
            },
            {
              "title": "1301 - Processo de conta e ordem",
              "url": "https://www.youtube.com/watch?v=2tGTpkUd0gQ&list=PLXa8l0dq5zRmdNRw-zHJO3gzhcRt3km2k"
            }
          ]
        },
        {
          "id": "e8-t65",
          "group": "4º DIA",
          "routine": "1301",
          "title": "Entradas de Mercadorias: Entrada de Mercadoria tipo \"R\"",
          "description": "1301 - Entrada de Mercadoria tipo \"R\"",
          "responsible": "TOTVS / CLIENTE",
          "videos": [
            {
              "title": "1301 - Receber Mercadoria - Parte I",
              "url": "https://www.youtube.com/watch?v=quR-MWS2sKk&list=PLXa8l0dq5zRmer_tpTtBkI7pJD5ZwbFT_"
            },
            {
              "title": "1301 - Receber Mercadoria - Parte II",
              "url": "https://www.youtube.com/watch?v=cF0beaLOm-0&list=PLXa8l0dq5zRmer_tpTtBkI7pJD5ZwbFT_"
            },
            {
              "title": "1301 - Receber Mercadoria - Parte III",
              "url": "https://www.youtube.com/watch?v=iHuEN9leQ68&list=PLXa8l0dq5zRmer_tpTtBkI7pJD5ZwbFT_"
            },
            {
              "title": "1301 - Entrada de Mercadoria tipo \"S\"",
              "url": "https://www.youtube.com/watch?v=WQnXLFDVBNU&list=PLXa8l0dq5zRn1y67NWRdKSMCCllm7Dh37"
            },
            {
              "title": "1301 - Entrada de Mercadoria tipo \"R\"",
              "url": "https://www.youtube.com/watch?v=zqXzfAjAPBs&list=PLXa8l0dq5zRn1y67NWRdKSMCCllm7Dh37"
            },
            {
              "title": "1301 - Processo de conta e ordem",
              "url": "https://www.youtube.com/watch?v=2tGTpkUd0gQ&list=PLXa8l0dq5zRmdNRw-zHJO3gzhcRt3km2k"
            }
          ]
        },
        {
          "id": "e8-t66",
          "group": "4º DIA",
          "routine": "1306",
          "title": "Entradas de Mercadorias: Simples remessa sem gerar estoque",
          "description": "1306 - Simples remessa sem gerar estoque",
          "responsible": "TOTVS / CLIENTE",
          "videos": [
            {
              "title": "1306 - Simples remessa sem gerar estoque",
              "url": "https://www.youtube.com/watch?v=VtDYCw-E0es&list=PLXa8l0dq5zRn1y67NWRdKSMCCllm7Dh37"
            }
          ]
        },
        {
          "id": "e8-t67",
          "group": "4º DIA",
          "routine": "1312",
          "title": "Entradas de Mercadorias: Cancelar simples remessa sem gerar estoque",
          "description": "1312 - Cancelar simples remessa sem gerar estoque",
          "responsible": "TOTVS / CLIENTE",
          "videos": [
            {
              "title": "1312 Cancelar simples remessa sem estoque",
              "url": "https://www.youtube.com/watch?v=1D675g7LGyo&list=PLXa8l0dq5zRn1y67NWRdKSMCCllm7Dh37"
            }
          ]
        },
        {
          "id": "e8-t68",
          "group": "4º DIA",
          "routine": "1322",
          "title": "Entradas de Mercadorias: Simples remessa gerando estoque",
          "description": "1322 - Simples remessa gerando estoque",
          "responsible": "TOTVS / CLIENTE",
          "videos": [
            {
              "title": "1322 - Simples Remessa Baixando Estoque",
              "url": "https://www.youtube.com/watch?v=dQ8KFd5QY6Y&list=PLXa8l0dq5zRn1y67NWRdKSMCCllm7Dh37"
            }
          ]
        },
        {
          "id": "e8-t69",
          "group": "4º DIA",
          "routine": "1326",
          "title": "Entradas de Mercadorias: Cancelar simples remessa gerando estoque",
          "description": "1326 - Cancelar simples remessa gerando estoque",
          "responsible": "TOTVS / CLIENTE",
          "videos": [
            {
              "title": "1326 Cancelar S.Remessa Baixando Estoque",
              "url": "https://www.youtube.com/watch?v=6_eu5kFBGUQ&list=PLXa8l0dq5zRn1y67NWRdKSMCCllm7Dh37"
            }
          ]
        },
        {
          "id": "e8-t70",
          "group": "4º DIA",
          "routine": "1347",
          "title": "Entradas de Mercadorias: Relatório de NF de Simples Remessa",
          "description": "1347 - Relatório de NF de Simples Remessa",
          "responsible": "TOTVS / CLIENTE",
          "videos": [
            {
              "title": "1347 - Relatório de NF de Simples Remessa",
              "url": "https://www.youtube.com/watch?v=22seRP_x4nA&list=PLXa8l0dq5zRn1y67NWRdKSMCCllm7Dh37"
            }
          ]
        },
        {
          "id": "e8-t71",
          "group": "4º DIA",
          "routine": "",
          "title": "Entradas de Mercadorias",
          "description": "Exercícios",
          "responsible": "TOTVS / CLIENTE",
          "videos": []
        },
        {
          "id": "e8-t72",
          "group": "4º DIA",
          "routine": "1181",
          "title": "Administrar o Estoque: Ajuste de Estoque de Avaria",
          "description": "1181 - Ajuste de Estoque de Avaria",
          "responsible": "TOTVS / CLIENTE",
          "videos": [
            {
              "title": "1181 - Ajuste de Estoque de Avaria",
              "url": "https://www.youtube.com/watch?v=2V_v9F7UmlM&list=PLXa8l0dq5zRn1y67NWRdKSMCCllm7Dh37"
            }
          ]
        },
        {
          "id": "e8-t73",
          "group": "4º DIA",
          "routine": "1193",
          "title": "Administrar o Estoque: Requisição de Material Consumo",
          "description": "1193 - Requisição de Material Consumo",
          "responsible": "TOTVS / CLIENTE",
          "videos": [
            {
              "title": "1193 - Requisição de Material Consumo",
              "url": "https://www.youtube.com/watch?v=F8xiJKrSYiY&list=PLXa8l0dq5zRn1y67NWRdKSMCCllm7Dh37"
            }
          ]
        },
        {
          "id": "e8-t74",
          "group": "4º DIA",
          "routine": "1181",
          "title": "Administrar o Estoque: Ajuste de Estoque de Avaria",
          "description": "1181 - Ajuste de Estoque de Avaria",
          "responsible": "TOTVS / CLIENTE",
          "videos": [
            {
              "title": "1181 - Ajuste de Estoque de Avaria",
              "url": "https://www.youtube.com/watch?v=2V_v9F7UmlM&list=PLXa8l0dq5zRn1y67NWRdKSMCCllm7Dh37"
            }
          ]
        },
        {
          "id": "e8-t75",
          "group": "4º DIA",
          "routine": "1147",
          "title": "Administrar o Estoque: Inventário Rotativo",
          "description": "1147 - Inventário Rotativo",
          "responsible": "TOTVS / CLIENTE",
          "videos": [
            {
              "title": "1147 - Inventário Rotativo P1",
              "url": "https://www.youtube.com/watch?v=hrQeuETtcX0&list=PLXa8l0dq5zRn1y67NWRdKSMCCllm7Dh37"
            },
            {
              "title": "1147 - Inventário Rotativo P2",
              "url": "https://www.youtube.com/watch?v=1U_PDFwqeoo&list=PLXa8l0dq5zRn1y67NWRdKSMCCllm7Dh37"
            },
            {
              "title": "1147 - Inventário Rotativo P3",
              "url": "https://www.youtube.com/watch?v=BwFlejybtvM&list=PLXa8l0dq5zRn1y67NWRdKSMCCllm7Dh37"
            }
          ]
        },
        {
          "id": "e8-t76",
          "group": "4º DIA",
          "routine": "1188",
          "title": "Administrar o Estoque: Atualização Contábil de Inventários",
          "description": "1188 - Atualização Contábil de Inventários",
          "responsible": "TOTVS / CLIENTE",
          "videos": [
            {
              "title": "1188 - Atualização Contábil de Invetários",
              "url": "https://www.youtube.com/watch?v=8y6vInjagWw&list=PLXa8l0dq5zRn1y67NWRdKSMCCllm7Dh37"
            },
            {
              "title": "Atualização Contábil do Inventario - Rotina 1188",
              "url": "https://www.youtube.com/watch?v=2Iu_mQGi_UI&list=PLXa8l0dq5zRn9hMgPmB4AVWKBpGSxXpKN"
            }
          ]
        },
        {
          "id": "e8-t77",
          "group": "4º DIA",
          "routine": "1118",
          "title": "Administrar o Estoque: Extrato de Produtos",
          "description": "1118 - Extrato de Produtos",
          "responsible": "TOTVS / CLIENTE",
          "videos": [
            {
              "title": "1118 - Extrato de Produtos",
              "url": "https://www.youtube.com/watch?v=ShzKLXNPIdw&list=PLXa8l0dq5zRn1y67NWRdKSMCCllm7Dh37"
            }
          ]
        },
        {
          "id": "e8-t78",
          "group": "4º DIA",
          "routine": "",
          "title": "Administrar o Estoque",
          "description": "Exercícios",
          "responsible": "TOTVS / CLIENTE",
          "videos": []
        },
        {
          "id": "e8-t79",
          "group": "4º DIA",
          "routine": "1000",
          "title": "Obrigações Fiscais: Fechamento / Gerar Livros Fiscais",
          "description": "Revisão - 1000 - Fechamento / Gerar Livros Fiscais",
          "responsible": "TOTVS / CLIENTE",
          "videos": [
            {
              "title": "1000 - Processamentos fiscais",
              "url": "https://www.youtube.com/watch?v=p2s6m_DgDyM&list=PLXa8l0dq5zRmdNRw-zHJO3gzhcRt3km2k"
            }
          ]
        },
        {
          "id": "e8-t80",
          "group": "4º DIA",
          "routine": "1007",
          "title": "Obrigações Fiscais: Manutenção do Livro Fiscal de Entrada",
          "description": "1007 - Manutenção do Livro Fiscal de Entrada",
          "responsible": "TOTVS / CLIENTE",
          "videos": [
            {
              "title": "1007- Manutenção notas fiscais de entrada",
              "url": "https://www.youtube.com/watch?v=uY7GHx8lCRY&list=PLXa8l0dq5zRmdNRw-zHJO3gzhcRt3km2k"
            }
          ]
        },
        {
          "id": "e8-t81",
          "group": "4º DIA",
          "routine": "1008",
          "title": "Obrigações Fiscais: Manutenção do Livro Fiscal de Saída",
          "description": "1008 - Manutenção do Livro Fiscal de Saída",
          "responsible": "TOTVS / CLIENTE",
          "videos": [
            {
              "title": "1008-Manutenção de notas fiscais de saída",
              "url": "https://www.youtube.com/watch?v=BviT9I08_1M&list=PLXa8l0dq5zRmdNRw-zHJO3gzhcRt3km2k"
            }
          ]
        },
        {
          "id": "e8-t82",
          "group": "4º DIA",
          "routine": "1001",
          "title": "Obrigações Fiscais: Emissão do Livro de Registros de Entrada",
          "description": "1001 - Emissão do Livro de Registros de Entrada",
          "responsible": "TOTVS / CLIENTE",
          "videos": [
            {
              "title": "1001 - Livro de registro de entrada",
              "url": "https://www.youtube.com/watch?v=mao_uQeU6Jo&list=PLXa8l0dq5zRmdNRw-zHJO3gzhcRt3km2k"
            }
          ]
        },
        {
          "id": "e8-t83",
          "group": "4º DIA",
          "routine": "1003",
          "title": "Obrigações Fiscais: Emissão do Livro de Registros de Saída",
          "description": "1003 - Emissão do Livro de Registros de Saída",
          "responsible": "TOTVS / CLIENTE",
          "videos": [
            {
              "title": "1003 - Livro de registro de saída",
              "url": "https://www.youtube.com/watch?v=hEaHgT9TDDA&list=PLXa8l0dq5zRmdNRw-zHJO3gzhcRt3km2k"
            }
          ]
        },
        {
          "id": "e8-t84",
          "group": "4º DIA",
          "routine": "1002",
          "title": "Obrigações Fiscais: Resumo do Livro de Registros de Entrada",
          "description": "1002 - Resumo do Livro de Registros de Entrada",
          "responsible": "TOTVS / CLIENTE",
          "videos": []
        },
        {
          "id": "e8-t85",
          "group": "4º DIA",
          "routine": "1004",
          "title": "Obrigações Fiscais: Resumo do Livro de Registros de Saída",
          "description": "1004 - Resumo do Livro de Registros de Saída",
          "responsible": "TOTVS / CLIENTE",
          "videos": []
        },
        {
          "id": "e8-t86",
          "group": "4º DIA",
          "routine": "1024",
          "title": "Obrigações Fiscais: Livro de Apuração do ICMS",
          "description": "1024 - Livro de Apuração do ICMS",
          "responsible": "TOTVS / CLIENTE",
          "videos": [
            {
              "title": "1024-Livro registro informação do ICMS I",
              "url": "https://www.youtube.com/watch?v=xrTSTftO0BM&list=PLXa8l0dq5zRmdNRw-zHJO3gzhcRt3km2k"
            }
          ]
        },
        {
          "id": "e8-t87",
          "group": "4º DIA",
          "routine": "1025",
          "title": "Obrigações Fiscais: Resumo de Apuração do ICMS",
          "description": "1025 - Resumo de Apuração do ICMS",
          "responsible": "TOTVS / CLIENTE",
          "videos": [
            {
              "title": "1025-Livro registro informação do ICMS 2",
              "url": "https://www.youtube.com/watch?v=DR2DyyS_SI8&list=PLXa8l0dq5zRmdNRw-zHJO3gzhcRt3km2k"
            }
          ]
        },
        {
          "id": "e8-t88",
          "group": "4º DIA",
          "routine": "1062",
          "title": "Obrigações Fiscais: Relatório de Entrada PIS/COFINS",
          "description": "1062 - Relatório de Entrada PIS/COFINS",
          "responsible": "TOTVS / CLIENTE",
          "videos": []
        },
        {
          "id": "e8-t89",
          "group": "4º DIA",
          "routine": "1042",
          "title": "Obrigações Fiscais: Relatório de Saída PIS/COFINS",
          "description": "1042 - Relatório de Saída PIS/COFINS",
          "responsible": "TOTVS / CLIENTE",
          "videos": []
        },
        {
          "id": "e8-t90",
          "group": "4º DIA",
          "routine": "1022",
          "title": "Obrigações Fiscais: Relatório de Apuração PIS/COFINS",
          "description": "1022 - Relatório de Apuração PIS/COFINS",
          "responsible": "TOTVS / CLIENTE",
          "videos": [
            {
              "title": "1022 - Relatório de apoio DIFAL",
              "url": "https://www.youtube.com/watch?v=I_uvK-awYwo&list=PLXa8l0dq5zRmdNRw-zHJO3gzhcRt3km2k"
            }
          ]
        },
        {
          "id": "e8-t91",
          "group": "4º DIA",
          "routine": "1052",
          "title": "Obrigações Fiscais: Geração do Arquivo Magnético SINTEGRA",
          "description": "1052 - Geração do Arquivo Magnético SINTEGRA",
          "responsible": "TOTVS / CLIENTE",
          "videos": []
        },
        {
          "id": "e8-t92",
          "group": "4º DIA",
          "routine": "1097",
          "title": "Obrigações Fiscais: Gerar Arquivo SPED/LFPD-DF",
          "description": "Revisão - 1097 - Gerar Arquivo SPED/LFPD-DF",
          "responsible": "TOTVS / CLIENTE",
          "videos": [
            {
              "title": "1097 - Geração do arquivo SPED P1",
              "url": "https://www.youtube.com/watch?v=jH-3Ra1bpVI&list=PLXa8l0dq5zRmdNRw-zHJO3gzhcRt3km2k"
            },
            {
              "title": "1097 - Geração do arquivo SPED P2",
              "url": "https://www.youtube.com/watch?v=qGGi2wBRCTM&list=PLXa8l0dq5zRmdNRw-zHJO3gzhcRt3km2k"
            }
          ]
        },
        {
          "id": "e8-t93",
          "group": "4º DIA",
          "routine": "",
          "title": "Obrigações Fiscais",
          "description": "Exercícios",
          "responsible": "TOTVS / CLIENTE",
          "videos": []
        },
        {
          "id": "e8-t94",
          "group": "4º DIA",
          "routine": "",
          "title": "3ª Avaliação",
          "description": "Avaliação Teórica",
          "responsible": "TOTVS / CLIENTE",
          "videos": []
        },
        {
          "id": "e8-t95",
          "group": "5º DIA",
          "routine": "",
          "title": "Tira-dúvidas",
          "description": "",
          "responsible": "TOTVS / CLIENTE",
          "videos": []
        }
      ],
      "startDay": 131,
      "endDay": 136
    },
    {
      "number": 9,
      "id": "replicacao-treinamento-2",
      "title": "Replicação do Treinamento Essencial 2",
      "responsible": "CLIENTE",
      "durationLabel": "2 meses",
      "durationDays": 60,
      "summary": "Validação da operação avançada da empresa pelo cliente com base nas tarefas executadas no Treinamento Essencial 2.",
      "objective": "Homologar os processos avançados de verbas, metas, políticas comerciais, cobrança, comissões, estoque e obrigações fiscais no ambiente WinThor antes do Simulado Operacional.",
      "tasks": [
        {
          "id": "e9-t1",
          "group": "ESCOPO DE VALIDAÇÃO (ESSENCIAL 2)",
          "routine": "",
          "title": "Verbas e Bonificações",
          "description": "Gerenciamento de verbas, contratos (1802), desdobramento (1824), baixas/estornos (1804/1818/1822) e conciliação de verbas (1805).",
          "responsible": "CLIENTE",
          "videos": []
        },
        {
          "id": "e9-t2",
          "group": "ESCOPO DE VALIDAÇÃO (ESSENCIAL 2)",
          "routine": "",
          "title": "Metas, Políticas e Campanhas",
          "description": "Lançamento e acompanhamento de metas (353/367/3305), políticas de desconto (523/308/357/561), campanhas de brindes/descontos (3320/3306) e débito/crédito de RCA (356/311).",
          "responsible": "CLIENTE",
          "videos": []
        },
        {
          "id": "e9-t3",
          "group": "ESCOPO DE VALIDAÇÃO (ESSENCIAL 2)",
          "routine": "",
          "title": "Crédito, Cobrança e Comissões",
          "description": "Crédito de cliente (618/619/1286), cobrança de títulos (1219/1283/1213), acerto de comissões (1248/1249/1266), empréstimos (772), adiantamentos (746) e relatórios financeiros (120/163/139).",
          "responsible": "CLIENTE",
          "videos": []
        },
        {
          "id": "e9-t4",
          "group": "ESCOPO DE VALIDAÇÃO (ESSENCIAL 2)",
          "routine": "",
          "title": "Entradas Especiais e Estoque",
          "description": "Entradas tipo S/R (1301), simples remessa (1306/1322), ajustes de avaria (1181), requisição de consumo (1193), inventário rotativo (1147/1188) e extrato de produtos (1118).",
          "responsible": "CLIENTE",
          "videos": []
        },
        {
          "id": "e9-t5",
          "group": "ESCOPO DE VALIDAÇÃO (ESSENCIAL 2)",
          "routine": "",
          "title": "Obrigações Fiscais",
          "description": "Manutenção e emissão de livros fiscais (1001–1008), apuração de ICMS (1024/1025), PIS/COFINS (1062/1042/1022), SINTEGRA (1052) e geração de SPED/LFPD-DF (1097).",
          "responsible": "CLIENTE",
          "videos": []
        }
      ],
      "startDay": 136,
      "endDay": 196
    },
    {
      "number": 10,
      "id": "simulado-operacional",
      "title": "Simulado Operacional",
      "responsible": "CLIENTE",
      "durationLabel": "5 dias",
      "durationDays": 5,
      "summary": "Ensaio geral ponta a ponta da operação em ambiente de homologação/testes, integrando todos os setores antes da Visita de Inspeção e do Go-Live.",
      "objective": "Executar um dia completo de operação real sem impactar o ambiente oficial, validando fluxos integrados (end-to-end), layouts de impressão, permissões de acesso e autonomia da equipe.",
      "tasks": [
        {
          "id": "e10-t1",
          "group": "ESCOPO DO SIMULADO OPERACIONAL",
          "routine": "",
          "title": "Compras e Recebimento",
          "description": "Emissão de pedidos de compra (220), entrada de notas fiscais (1301), manifestação (1095), bônus de conferência (1106) e devolução a fornecedor (1302).",
          "responsible": "CLIENTE",
          "videos": []
        },
        {
          "id": "e10-t2",
          "group": "ESCOPO DO SIMULADO OPERACIONAL",
          "routine": "",
          "title": "Precificação e Vendas",
          "description": "Precificação de produtos (201), bloqueio/desbloqueio (266), digitação e alteração de pedidos de venda (316/336) e autorização de descontos (301).",
          "responsible": "CLIENTE",
          "videos": []
        },
        {
          "id": "e10-t3",
          "group": "ESCOPO DO SIMULADO OPERACIONAL",
          "routine": "",
          "title": "Expedição e Faturamento",
          "description": "Montagem de carga (901), mapas de separação (902/938), cortes (1401/932), conferência (936), faturamento (1432/1402), NF-e (1452), boletos (1504) e romaneio (1407).",
          "responsible": "CLIENTE",
          "videos": []
        },
        {
          "id": "e10-t4",
          "group": "ESCOPO DO SIMULADO OPERACIONAL",
          "routine": "",
          "title": "Financeiro (Receber e Pagar)",
          "description": "Acerto de caixa/carga (410), baixa/prorrogação/agrupamento de títulos (1207/1231/1228), CNAB 400 (1501/1502), contas a pagar (749/750/775), conciliação (604) e vales (614).",
          "responsible": "CLIENTE",
          "videos": []
        },
        {
          "id": "e10-t5",
          "group": "ESCOPO DO SIMULADO OPERACIONAL",
          "routine": "",
          "title": "Rotinas de Atualização e Fiscal",
          "description": "Atualizações diárias/mensais (820/504/552/506), fechamento de livros fiscais (1000) e conferência básica de SPED (1097).",
          "responsible": "CLIENTE",
          "videos": []
        },
        {
          "id": "e10-t6",
          "group": "ESCOPO DO SIMULADO OPERACIONAL",
          "routine": "",
          "title": "Verbas e Bonificações",
          "description": "Gerenciamento de verbas, contratos (1802), desdobramento (1824), baixas/estornos (1804/1818/1822) e conciliação de verbas (1805).",
          "responsible": "CLIENTE",
          "videos": []
        },
        {
          "id": "e10-t7",
          "group": "ESCOPO DO SIMULADO OPERACIONAL",
          "routine": "",
          "title": "Metas, Políticas e Campanhas",
          "description": "Lançamento e acompanhamento de metas (353/367/3305), políticas de desconto (523/308/357/561), campanhas de brindes/descontos (3320/3306) e débito/crédito de RCA (356/311).",
          "responsible": "CLIENTE",
          "videos": []
        },
        {
          "id": "e10-t8",
          "group": "ESCOPO DO SIMULADO OPERACIONAL",
          "routine": "",
          "title": "Crédito, Cobrança e Comissões",
          "description": "Crédito de cliente (618/619/1286), cobrança de títulos (1219/1283/1213), acerto de comissões (1248/1249/1266), empréstimos (772), adiantamentos (746) e relatórios financeiros (120/163/139).",
          "responsible": "CLIENTE",
          "videos": []
        },
        {
          "id": "e10-t9",
          "group": "ESCOPO DO SIMULADO OPERACIONAL",
          "routine": "",
          "title": "Entradas Especiais e Estoque",
          "description": "Entradas tipo S/R (1301), simples remessa (1306/1322), ajustes de avaria (1181), requisição de consumo (1193), inventário rotativo (1147/1188) e extrato de produtos (1118).",
          "responsible": "CLIENTE",
          "videos": []
        },
        {
          "id": "e10-t10",
          "group": "ESCOPO DO SIMULADO OPERACIONAL",
          "routine": "",
          "title": "Obrigações Fiscais",
          "description": "Manutenção e emissão de livros fiscais (1001–1008), apuração de ICMS (1024/1025), PIS/COFINS (1062/1042/1022), SINTEGRA (1052) e geração de SPED/LFPD-DF (1097).",
          "responsible": "CLIENTE",
          "videos": []
        }
      ],
      "startDay": 196,
      "endDay": 201
    },
    {
      "number": 11,
      "id": "visita-inspecao",
      "title": "Visita de Inspeção",
      "responsible": "TOTVS / CLIENTE",
      "durationLabel": "5 dias",
      "durationDays": 5,
      "summary": "Auditoria de parametrização, cadastros, dados migrados, aprendizado dos usuários e aderência das rotinas, gerando relatório de aprovação para o Go-Live.",
      "objective": "Certificar que a empresa está apta para a Virada (Go-Live). Ao final, a TOTVS emite o Relatório de Avaliação: APROVADO libera o Go-Live; REPROVADO exige ajustes e nova inspeção.",
      "tasks": [
        {
          "id": "e11-t1",
          "group": "AUDITORIA E CERTIFICAÇÃO",
          "routine": "",
          "title": "Configurar os layouts de impressão",
          "description": "",
          "responsible": "TOTVS",
          "videos": []
        },
        {
          "id": "e11-t2",
          "group": "AUDITORIA E CERTIFICAÇÃO",
          "routine": "",
          "title": "Realizar inspeção nos cadastros básicos registrados na execução da Parametrização",
          "description": "",
          "responsible": "TOTVS",
          "videos": []
        },
        {
          "id": "e11-t3",
          "group": "AUDITORIA E CERTIFICAÇÃO",
          "routine": "",
          "title": "Realizar inspeção nos dados migrados",
          "description": "",
          "responsible": "TOTVS",
          "videos": []
        },
        {
          "id": "e11-t4",
          "group": "AUDITORIA E CERTIFICAÇÃO",
          "routine": "",
          "title": "Avaliar como foram feitas as adaptações dos processos operacionais da empresa para a utilização do sistema WinThor",
          "description": "",
          "responsible": "TOTVS",
          "videos": []
        },
        {
          "id": "e11-t5",
          "group": "AUDITORIA E CERTIFICAÇÃO",
          "routine": "",
          "title": "Avaliar o conhecimento de cada usuário na operação das rotinas do WinThor pelas quais seja responsável",
          "description": "",
          "responsible": "TOTVS",
          "videos": []
        },
        {
          "id": "e11-t7",
          "group": "AUDITORIA E CERTIFICAÇÃO",
          "routine": "",
          "title": "Gerar e enviar à TOTVS relatório de avaliação certificando ou não o cliente a passar para a próxima etapa (Virada ou próximo Treinamento)",
          "description": "",
          "responsible": "TOTVS",
          "videos": []
        },
        {
          "id": "e11-t8",
          "group": "AUDITORIA E CERTIFICAÇÃO",
          "routine": "",
          "title": "Validar os layouts de impressão configurados pelo consultor de implantação",
          "description": "",
          "responsible": "CLIENTE",
          "videos": []
        },
        {
          "id": "e11-t9",
          "group": "AUDITORIA E CERTIFICAÇÃO",
          "routine": "",
          "title": "Apresentar todos os cadastros realizados",
          "description": "",
          "responsible": "CLIENTE",
          "videos": []
        },
        {
          "id": "e11-t10",
          "group": "AUDITORIA E CERTIFICAÇÃO",
          "routine": "",
          "title": "Gerar novos arquivos texto com dados para migração",
          "description": "",
          "responsible": "CLIENTE",
          "videos": []
        },
        {
          "id": "e11-t11",
          "group": "AUDITORIA E CERTIFICAÇÃO",
          "routine": "",
          "title": "Agendar os horários para realização das avaliações do treinamento com as equipes de cada departamento",
          "description": "",
          "responsible": "CLIENTE",
          "videos": []
        },
        {
          "id": "e11-t12",
          "group": "AUDITORIA E CERTIFICAÇÃO",
          "routine": "",
          "title": "Caso seja necessário, apresentar as customizações identificadas como necessárias para a Virada do sistema WinThor",
          "description": "",
          "responsible": "CLIENTE",
          "videos": []
        },
        {
          "id": "e11-t13",
          "group": "AUDITORIA E CERTIFICAÇÃO",
          "routine": "",
          "title": "Realizar os ajustes necessários identificados pelo consultor da TOTVS durante a inspeção",
          "description": "",
          "responsible": "CLIENTE",
          "videos": []
        }
      ],
      "startDay": 201,
      "endDay": 206
    },
    {
      "number": 17,
      "id": "visita-inspecao-wms",
      "isWms": true,
      "title": "Visita de Inspeção do WMS",
      "responsible": "TOTVS / CLIENTE",
      "durationLabel": "5 dias",
      "durationDays": 5,
      "summary": "Auditoria de parametrização logística, endereçamento, coletores RF, layouts de etiquetas/O.S. e avaliação da equipe do armazém, emitindo o Termo de Liberação da Virada — WMS.",
      "objective": "Certificar que toda a estrutura, parametrização (1795/1751/1756) e operação logística do WMS WinThor estão aptas para a Virada (Go-Live).",
      "tasks": [
        {
          "id": "wms-p4-t1",
          "group": "AUDITORIA E CERTIFICAÇÃO WMS",
          "routine": "",
          "title": "Inspecionar configurações gerais, parâmetros da rotina 1795 e monitor de finalização de O.S. (1754)",
          "description": "",
          "responsible": "TOTVS",
          "videos": []
        },
        {
          "id": "wms-p4-t2",
          "group": "AUDITORIA E CERTIFICAÇÃO WMS",
          "routine": "",
          "title": "Inspecionar cadastros de endereços, características, dados logísticos (1701/1702) e auditoria (1773)",
          "description": "",
          "responsible": "TOTVS",
          "videos": []
        },
        {
          "id": "wms-p4-t3",
          "group": "AUDITORIA E CERTIFICAÇÃO WMS",
          "routine": "",
          "title": "Validar configuração de operação, quebra/ordenação de O.S. e layouts de mapas e etiquetas (1751/1756)",
          "description": "",
          "responsible": "TOTVS / CLIENTE",
          "videos": []
        },
        {
          "id": "wms-p4-t4",
          "group": "AUDITORIA E CERTIFICAÇÃO WMS",
          "routine": "",
          "title": "Avaliar funcionamento dos coletores de radiofrequência (RF) e domínio operacional da equipe logística",
          "description": "",
          "responsible": "TOTVS",
          "videos": []
        },
        {
          "id": "wms-p4-t5",
          "group": "AUDITORIA E CERTIFICAÇÃO WMS",
          "routine": "",
          "title": "Validar processos de entrada, armazenagem, expedição, devoluções, movimentações internas e inventário WMS",
          "description": "",
          "responsible": "TOTVS / CLIENTE",
          "videos": []
        },
        {
          "id": "wms-p4-t6",
          "group": "AUDITORIA E CERTIFICAÇÃO WMS",
          "routine": "",
          "title": "Apresentar todos os cadastros logísticos, perfis de operação e endereçamento concluídos",
          "description": "",
          "responsible": "CLIENTE",
          "videos": []
        },
        {
          "id": "wms-p4-t7",
          "group": "AUDITORIA E CERTIFICAÇÃO WMS",
          "routine": "",
          "title": "Realizar ajustes identificados pelo consultor TOTVS durante a inspeção do WMS",
          "description": "",
          "responsible": "CLIENTE",
          "videos": []
        },
        {
          "id": "wms-p4-t8",
          "group": "AUDITORIA E CERTIFICAÇÃO WMS",
          "routine": "",
          "title": "Preencher e emitir o Termo de Liberação da Virada — WMS certificando a aptidão para o Go-Live",
          "description": "",
          "responsible": "TOTVS / CLIENTE",
          "videos": []
        }
      ],
      "startDay": 206,
      "endDay": 211
    },
    {
      "number": 12,
      "id": "go-live",
      "title": "Go-Live",
      "responsible": "TOTVS / CLIENTE",
      "durationLabel": "2 dias",
      "durationDays": 2,
      "summary": "Virada definitiva do sistema: carga final de dados, conferência cruzada de relatórios (legado x WinThor), lançamentos iniciais e liberação para produção.",
      "objective": "Entrada definitiva do sistema WinThor em produção (normalmente no sábado, sem operação comercial, com todos os usuários em seus postos conferindo os saldos migrados para operar na segunda-feira).",
      "tasks": [
        {
          "id": "e12-t1",
          "group": "VIRADA PARA PRODUÇÃO",
          "routine": "",
          "title": "Efetuar a carga dos dados do sistema antigo para o banco de dados do WinThor, usando os arquivos fornecidos pelo cliente",
          "description": "",
          "responsible": "TOTVS",
          "videos": []
        },
        {
          "id": "e12-t2",
          "group": "VIRADA PARA PRODUÇÃO",
          "routine": "",
          "title": "Fornecer os relatórios do WinThor para realização da conferência",
          "description": "",
          "responsible": "TOTVS",
          "videos": []
        },
        {
          "id": "e12-t3",
          "group": "VIRADA PARA PRODUÇÃO",
          "routine": "",
          "title": "Apoiar os usuários na operação diária do WinThor, orientando quanto ao uso das rotinas e manutenção do sistema",
          "description": "",
          "responsible": "TOTVS",
          "videos": []
        },
        {
          "id": "e12-t4",
          "group": "VIRADA PARA PRODUÇÃO",
          "routine": "",
          "title": "Apresentar à diretoria da empresa (ou pessoas indicadas) os conceitos dos principais relatórios gerenciais do WinThor para acompanhamento das operações",
          "description": "",
          "responsible": "TOTVS",
          "videos": []
        },
        {
          "id": "e12-t5",
          "group": "VIRADA PARA PRODUÇÃO",
          "routine": "",
          "title": "Gerar arquivos texto para migração definitiva de dados do sistema antigo para o WinThor",
          "description": "",
          "responsible": "CLIENTE",
          "videos": []
        },
        {
          "id": "e12-t6",
          "group": "VIRADA PARA PRODUÇÃO",
          "routine": "",
          "title": "Conferir todos os dados migrados através de cruzamento de relatórios do sistema antigo com o WinThor",
          "description": "",
          "responsible": "CLIENTE",
          "videos": []
        },
        {
          "id": "e12-t7",
          "group": "VIRADA PARA PRODUÇÃO",
          "routine": "",
          "title": "Efetuar lançamentos de vales, saldos bancários, pedidos de compra e venda, e de verbas",
          "description": "",
          "responsible": "CLIENTE",
          "videos": []
        },
        {
          "id": "e12-t8",
          "group": "VIRADA PARA PRODUÇÃO",
          "routine": "",
          "title": "Assumir a operação das rotinas do WinThor para apoiar os processos operacionais da empresa",
          "description": "",
          "responsible": "CLIENTE",
          "videos": []
        },
        {
          "id": "e12-t9",
          "group": "VIRADA PARA PRODUÇÃO",
          "routine": "",
          "title": "Emitir relatórios do sistema e validar suas informações",
          "description": "",
          "responsible": "CLIENTE",
          "videos": []
        },
        {
          "id": "e12-t10",
          "group": "VIRADA PARA PRODUÇÃO",
          "routine": "",
          "title": "Agendar período para participação ativa da diretoria (ou pessoas indicadas) na apresentação dos conceitos dos principais relatórios gerenciais do WinThor",
          "description": "",
          "responsible": "CLIENTE",
          "videos": []
        }
      ],
      "startDay": 206,
      "endDay": 208
    },
    {
      "number": 13,
      "id": "acompanhamento",
      "title": "Acompanhamento",
      "responsible": "TOTVS / CLIENTE",
      "durationLabel": "5 dias",
      "durationDays": 5,
      "summary": "Operação assistida pós-virada (5 dias úteis in loco de segunda a sexta + 3 dias remotos ao final do mês para fechamento do SPED).",
      "objective": "Assegurar a estabilidade e continuidade da operação em produção com suporte presencial do consultor de implantação (foco operacional, vendas e financeiro) e fechamento fiscal/SPED remoto ao final do mês.",
      "tasks": [
        {
          "id": "e13-t1",
          "group": "Presencial (in loco) — 5 dias consecutivos (segunda a sexta)",
          "routine": "5 dias (in loco)",
          "title": "Operação Assistida Pós-Virada",
          "description": "Acompanhamento presencial do consultor de implantação garantindo a operação em produção nos processos operacionais, de vendas e financeiros.",
          "responsible": "TOTVS / CLIENTE",
          "noVideo": true,
          "videos": []
        },
        {
          "id": "e13-f1",
          "group": "Fechamento Fiscal — 1. Geração das Movimentações Fiscais",
          "routine": "1000",
          "title": "Processamento Fiscal (Geração e Recálculo)",
          "description": "Gerar e recalcular toda a movimentação fiscal do período (geração de histórico, atualização de PIS/COFINS obrigatória antes do SPED, natureza de receita e atualização de conta contábil). Reexecutar sempre após correções.",
          "responsible": "TOTVS / CLIENTE",
          "videos": [
            {
              "title": "1000 - Processamentos fiscais",
              "url": "https://www.youtube.com/watch?v=p2s6m_DgDyM&list=PLXa8l0dq5zRmdNRw-zHJO3gzhcRt3km2k"
            }
          ]
        },
        {
          "id": "e13-f2",
          "group": "Fechamento Fiscal — 2. Manutenção e Verificação de Lançamentos",
          "routine": "1007",
          "title": "Manutenção / Consulta NF de Entrada",
          "description": "Consultar e ajustar lançamentos de notas fiscais de entrada antes do encerramento do período na rotina 1000.",
          "responsible": "TOTVS / CLIENTE",
          "videos": [
            {
              "title": "1007- Manutenção notas fiscais de entrada",
              "url": "https://www.youtube.com/watch?v=uY7GHx8lCRY&list=PLXa8l0dq5zRmdNRw-zHJO3gzhcRt3km2k"
            }
          ]
        },
        {
          "id": "e13-f3",
          "group": "Fechamento Fiscal — 2. Manutenção e Verificação de Lançamentos",
          "routine": "1008",
          "title": "Manutenção / Consulta NF de Saída",
          "description": "Consultar e ajustar lançamentos de notas fiscais de saída antes do encerramento do período na rotina 1000.",
          "responsible": "TOTVS / CLIENTE",
          "videos": [
            {
              "title": "1008-Manutenção de notas fiscais de saída",
              "url": "https://www.youtube.com/watch?v=BviT9I08_1M&list=PLXa8l0dq5zRmdNRw-zHJO3gzhcRt3km2k"
            }
          ]
        },
        {
          "id": "e13-f4",
          "group": "Fechamento Fiscal — 2. Manutenção e Verificação de Lançamentos",
          "routine": "1009",
          "title": "Verificação Geral dos Lançamentos Fiscais",
          "description": "Conferência consolidada de todos os lançamentos fiscais de entrada e saída para identificar pendências ou divergências.",
          "responsible": "TOTVS / CLIENTE",
          "videos": []
        },
        {
          "id": "e13-f5",
          "group": "Fechamento Fiscal — 3. Emissão dos Livros Fiscais",
          "routine": "1001",
          "title": "Livro Oficial de Entradas (ICMS, ST e IPI)",
          "description": "Emissão e conferência do livro fiscal oficial de entradas. Atenção: na rotina 212 a opção 'Gera ICMS Livro Fiscal' deve estar marcada (apenas espécie NF entra no livro).",
          "responsible": "TOTVS / CLIENTE",
          "videos": [
            {
              "title": "1001 - Livro de registro de entrada",
              "url": "https://www.youtube.com/watch?v=mao_uQeU6Jo&list=PLXa8l0dq5zRmdNRw-zHJO3gzhcRt3km2k"
            }
          ]
        },
        {
          "id": "e13-f6",
          "group": "Fechamento Fiscal — 3. Emissão dos Livros Fiscais",
          "routine": "1002",
          "title": "Resumo de Entradas por CFOP, Alíquota e UF",
          "description": "Emissão do resumo gerencial de entradas agrupado por CFOP, alíquota e unidade federativa.",
          "responsible": "TOTVS / CLIENTE",
          "videos": []
        },
        {
          "id": "e13-f7",
          "group": "Fechamento Fiscal — 3. Emissão dos Livros Fiscais",
          "routine": "1003",
          "title": "Livro Oficial de Saídas (NF, CT-e e Cupons)",
          "description": "Emissão e conferência do livro fiscal oficial de saídas contemplando notas fiscais, CT-e e cupons fiscais.",
          "responsible": "TOTVS / CLIENTE",
          "videos": [
            {
              "title": "1003 - Livro de registro de saída",
              "url": "https://www.youtube.com/watch?v=hEaHgT9TDDA&list=PLXa8l0dq5zRmdNRw-zHJO3gzhcRt3km2k"
            }
          ]
        },
        {
          "id": "e13-f8",
          "group": "Fechamento Fiscal — 3. Emissão dos Livros Fiscais",
          "routine": "1004",
          "title": "Resumo de Saídas por CFOP, Alíquota e UF",
          "description": "Emissão do resumo de saídas agrupado por CFOP, alíquota e UF (notas espécie NS não geram livro fiscal, apenas SPED Contribuições).",
          "responsible": "TOTVS / CLIENTE",
          "videos": []
        },
        {
          "id": "e13-f9",
          "group": "Fechamento Fiscal — 4. Relatórios por Imposto (ICMS, ST, IPI e PIS/COFINS)",
          "routine": "1024",
          "title": "ICMS — Livro de Apuração do ICMS",
          "description": "Base oficial de conferência da apuração de ICMS para comparação com o registro E110 do SPED Fiscal.",
          "responsible": "TOTVS / CLIENTE",
          "videos": [
            {
              "title": "1024-Livro registro informação do ICMS I",
              "url": "https://www.youtube.com/watch?v=xrTSTftO0BM&list=PLXa8l0dq5zRmdNRw-zHJO3gzhcRt3km2k"
            }
          ]
        },
        {
          "id": "e13-f10",
          "group": "Fechamento Fiscal — 4. Relatórios por Imposto (ICMS, ST, IPI e PIS/COFINS)",
          "routine": "1025",
          "title": "ICMS — Registro da Apuração (Valor a Pagar)",
          "description": "Registro e consolidação da apuração de ICMS com saldo devedor/credor e valor a recolher.",
          "responsible": "TOTVS / CLIENTE",
          "videos": [
            {
              "title": "1025-Livro registro informação do ICMS 2",
              "url": "https://www.youtube.com/watch?v=DR2DyyS_SI8&list=PLXa8l0dq5zRmdNRw-zHJO3gzhcRt3km2k"
            }
          ]
        },
        {
          "id": "e13-f11",
          "group": "Fechamento Fiscal — 4. Relatórios por Imposto (ICMS, ST, IPI e PIS/COFINS)",
          "routine": "1022",
          "title": "ICMS — Relatório de Apoio ao DIFAL",
          "description": "Conferência de valores de Diferencial de Alíquota (DIFAL) para validação com o registro E310 do SPED.",
          "responsible": "TOTVS / CLIENTE",
          "videos": [
            {
              "title": "1022 - Relatório de apoio DIFAL",
              "url": "https://www.youtube.com/watch?v=I_uvK-awYwo&list=PLXa8l0dq5zRmdNRw-zHJO3gzhcRt3km2k"
            }
          ]
        },
        {
          "id": "e13-f12",
          "group": "Fechamento Fiscal — 4. Relatórios por Imposto (ICMS, ST, IPI e PIS/COFINS)",
          "routine": "1072",
          "title": "ICMS — Conferência de ICMS e FCP",
          "description": "Relatório de conferência de ICMS e Fundo de Combate à Pobreza (FCP) das operações do período.",
          "responsible": "TOTVS / CLIENTE",
          "videos": []
        },
        {
          "id": "e13-f13",
          "group": "Fechamento Fiscal — 4. Relatórios por Imposto (ICMS, ST, IPI e PIS/COFINS)",
          "routine": "1076",
          "title": "Substituição Tributária — Entradas com ST",
          "description": "Relatório de conferência das notas fiscais de entrada com ICMS Substituição Tributária.",
          "responsible": "TOTVS / CLIENTE",
          "videos": [
            {
              "title": "Certificação TOTVS Distribuição e Varejo - Linha Winthor | 1076 - Relatório de entradas com ST",
              "url": "https://www.youtube.com/watch?v=fWyj-V9qu1M&list=PLXa8l0dq5zRmdNRw-zHJO3gzhcRt3km2k"
            }
          ]
        },
        {
          "id": "e13-f14",
          "group": "Fechamento Fiscal — 4. Relatórios por Imposto (ICMS, ST, IPI e PIS/COFINS)",
          "routine": "1026",
          "title": "Substituição Tributária — Saídas com ST",
          "description": "Relatório de conferência das notas fiscais de saída com ICMS Substituição Tributária.",
          "responsible": "TOTVS / CLIENTE",
          "videos": [
            {
              "title": "Certificação TOTVS Distribuição e Varejo - Linha Winthor | 1026 - Relatório de saídas com ST",
              "url": "https://www.youtube.com/watch?v=SNQYAfm3l4Y&list=PLXa8l0dq5zRmdNRw-zHJO3gzhcRt3km2k"
            }
          ]
        },
        {
          "id": "e13-f15",
          "group": "Fechamento Fiscal — 4. Relatórios por Imposto (ICMS, ST, IPI e PIS/COFINS)",
          "routine": "1027",
          "title": "Substituição Tributária — Devoluções com ST",
          "description": "Relatório de conferência de devoluções de mercadorias com Substituição Tributária.",
          "responsible": "TOTVS / CLIENTE",
          "videos": []
        },
        {
          "id": "e13-f16",
          "group": "Fechamento Fiscal — 4. Relatórios por Imposto (ICMS, ST, IPI e PIS/COFINS)",
          "routine": "1031",
          "title": "Substituição Tributária — Apuração de ST por Estado",
          "description": "Consolidação e apuração de ICMS-ST por UF para conferência com o registro E210 do SPED Fiscal.",
          "responsible": "TOTVS / CLIENTE",
          "videos": []
        },
        {
          "id": "e13-f17",
          "group": "Fechamento Fiscal — 4. Relatórios por Imposto (ICMS, ST, IPI e PIS/COFINS)",
          "routine": "1013",
          "title": "IPI — Livros Fiscais de IPI (Entrada e Saída)",
          "description": "Emissão dos livros de apuração de IPI de entrada e saída para conferência com o registro E500.",
          "responsible": "TOTVS / CLIENTE",
          "videos": [
            {
              "title": "Certificação TOTVS Distribuição e Varejo - Linha Winthor | 1013 - Livros Fiscais de IPI",
              "url": "https://www.youtube.com/watch?v=F9SIN3W9H5A&list=PLXa8l0dq5zRmdNRw-zHJO3gzhcRt3km2k"
            }
          ]
        },
        {
          "id": "e13-f18",
          "group": "Fechamento Fiscal — 4. Relatórios por Imposto (ICMS, ST, IPI e PIS/COFINS)",
          "routine": "1096",
          "title": "PIS e COFINS — Relatório de Apoio e Conferência",
          "description": "Principal relatório de apoio e conferência da apuração de PIS/COFINS antes da geração do SPED Contribuições.",
          "responsible": "TOTVS / CLIENTE",
          "videos": [
            {
              "title": "Certificação TOTVS Distribuição e Varejo - Linha Winthor | 1096 - Relatório Apoio Conferência",
              "url": "https://www.youtube.com/watch?v=0afy7Eq_LX4&list=PLXa8l0dq5zRmdNRw-zHJO3gzhcRt3km2k"
            }
          ]
        },
        {
          "id": "e13-f19",
          "group": "Fechamento Fiscal — 5. Conferências Essenciais",
          "routine": "1057",
          "title": "Relatório de Auditoria Fiscal",
          "description": "Auditoria fiscal automatizada para detecção de inconsistências antes da geração das obrigações acessórias.",
          "responsible": "TOTVS / CLIENTE",
          "videos": [
            {
              "title": "Certificação TOTVS Distribuição e Varejo - Linha Winthor | 1057 - Relatório de auditoria",
              "url": "https://www.youtube.com/watch?v=VAH6OQINyH4&list=PLXa8l0dq5zRmdNRw-zHJO3gzhcRt3km2k"
            }
          ]
        },
        {
          "id": "e13-f20",
          "group": "Fechamento Fiscal — 5. Conferências Essenciais",
          "routine": "1047",
          "title": "Conferência de Dados Fiscais",
          "description": "Validação de integridade dos dados fiscais, CSTs, CFOPs e cadastros vinculados às notas fiscais.",
          "responsible": "TOTVS / CLIENTE",
          "videos": [
            {
              "title": "Certificação TOTVS Distribuição e Varejo - Linha Winthor | 1047 - Conferência de dados fiscais",
              "url": "https://www.youtube.com/watch?v=S-MpZ78WRNI&list=PLXa8l0dq5zRmdNRw-zHJO3gzhcRt3km2k"
            }
          ]
        },
        {
          "id": "e13-f21",
          "group": "Fechamento Fiscal — 5. Conferências Essenciais",
          "routine": "1014",
          "title": "Saídas por Tributação",
          "description": "Conferência das saídas segmentadas por figura tributária e alíquota aplicada.",
          "responsible": "TOTVS / CLIENTE",
          "videos": []
        },
        {
          "id": "e13-f22",
          "group": "Fechamento Fiscal — 5. Conferências Essenciais",
          "routine": "1017",
          "title": "Relatórios de Ressarcimento de ICMS/ST",
          "description": "Emissão dos relatórios de apoio para controle e pedidos de ressarcimento de ICMS/ST.",
          "responsible": "TOTVS / CLIENTE",
          "videos": []
        },
        {
          "id": "e13-f23",
          "group": "Fechamento Fiscal — 5. Conferências Essenciais",
          "routine": "1092",
          "title": "Detalhamento de Entradas e Saídas por Dia/CFOP",
          "description": "Visão analítica diária das movimentações de entrada e saída agrupadas por CFOP.",
          "responsible": "TOTVS / CLIENTE",
          "videos": []
        },
        {
          "id": "e13-f24",
          "group": "Fechamento Fiscal — 6. SPED Fiscal e SPED Contribuições",
          "routine": "1097",
          "title": "Geração do SPED Fiscal e SPED Contribuições",
          "description": "Gerar filial por filial informando período, dados do contador e ajustes (E110/1024, E500, E210, E310, E111, E115, C197 e registro 0015 obrigatório mesmo zerado). Também gera o SPED Contribuições (PIS/COFINS).",
          "responsible": "TOTVS / CLIENTE",
          "videos": [
            {
              "title": "1097 - Geração do arquivo SPED P1",
              "url": "https://www.youtube.com/watch?v=jH-3Ra1bpVI&list=PLXa8l0dq5zRmdNRw-zHJO3gzhcRt3km2k"
            },
            {
              "title": "1097 - Geração do arquivo SPED P2",
              "url": "https://www.youtube.com/watch?v=qGGi2wBRCTM&list=PLXa8l0dq5zRmdNRw-zHJO3gzhcRt3km2k"
            }
          ]
        },
        {
          "id": "e13-f25",
          "group": "Fechamento Fiscal — 6. SPED Fiscal e SPED Contribuições",
          "routine": "4010",
          "title": "Contas Contábeis para SPED Contribuições (PIS/COFINS)",
          "description": "Configuração e validação de contas por CFOP e por apuração (Blocos M, F, C100, D100 e A100), por filial ou filial 99. Após qualquer alteração, rodar novamente a rotina 1000.",
          "responsible": "TOTVS / CLIENTE",
          "videos": []
        },
        {
          "id": "e13-f26",
          "group": "Fechamento Fiscal — 7. Outras Obrigações Acessórias (REINF, DIME-SC e CIAP)",
          "routine": "1084",
          "title": "EFD-Reinf — Geração do Arquivo",
          "description": "Geração dos eventos da EFD-Reinf no WinThor (a entrega da DCTFWeb ocorre diretamente no portal e-CAC).",
          "responsible": "TOTVS / CLIENTE",
          "videos": []
        },
        {
          "id": "e13-f27",
          "group": "Fechamento Fiscal — 7. Outras Obrigações Acessórias (REINF, DIME-SC e CIAP)",
          "routine": "1081",
          "title": "DIME – SC — Geração do Arquivo",
          "description": "Geração do arquivo DIME para Santa Catarina com configuração por quadro conforme operações da filial.",
          "responsible": "TOTVS / CLIENTE",
          "videos": []
        },
        {
          "id": "e13-f28",
          "group": "Fechamento Fiscal — 7. Outras Obrigações Acessórias (REINF, DIME-SC e CIAP)",
          "routine": "3403",
          "title": "CIAP — Apuração do Livro CIAP",
          "description": "Apuração de créditos de ICMS do ativo permanente (CIAP) com conferência por CFOP e CST.",
          "responsible": "TOTVS / CLIENTE",
          "videos": [
            {
              "title": "Rotina 3403 — Apuração do Livro CIAP (WinThor)",
              "url": "https://www.youtube.com/watch?v=77jO-WWKjX8"
            }
          ]
        },
        {
          "id": "e13-f29",
          "group": "Fechamento Fiscal — 8. Estoque x Contábil e Blocos Especiais do SPED",
          "routine": "1010 / 1070",
          "title": "Conferência Estoque x Contábil e Bloco H (Inventário)",
          "description": "Comparar rotinas 1010 x 1070 (divergência indica erro de estoque) e utilizar a 1010 para validar o Bloco H (H001, H005, H010, H020) gerado na rotina 1097.",
          "responsible": "TOTVS / CLIENTE",
          "videos": []
        },
        {
          "id": "e13-f30",
          "group": "Fechamento Fiscal — 8. Estoque x Contábil e Blocos Especiais do SPED",
          "routine": "2116 / 2115",
          "title": "Conferência Contábil (Débito/Crédito) e Notas Inconsistentes",
          "description": "Confrontar 1010 x 2116 (Entrada = débito / Saída = crédito) e analisar eventuais notas inconsistentes na rotina 2115.",
          "responsible": "TOTVS / CLIENTE",
          "videos": []
        },
        {
          "id": "e13-f31",
          "group": "Fechamento Fiscal — 8. Estoque x Contábil e Blocos Especiais do SPED",
          "routine": "Bloco K",
          "title": "Bloco K — Controle de Produção e Estoque",
          "description": "Validação dos registros K001, K200, K220, K230/K235 e K250/K255 quando obrigatório conforme CNAE e faturamento.",
          "responsible": "TOTVS / CLIENTE",
          "videos": []
        },
        {
          "id": "e13-f32",
          "group": "Fechamento Fiscal — 9. Figura Tributária, Cadastros e Boas Práticas",
          "routine": "4000",
          "title": "Ordem de Prioridade da Figura Tributária",
          "description": "Identificação da tributação por Local de Consumo (Município > Estado > BR) e Filtros (CFOP > Produto > NCM).",
          "responsible": "TOTVS / CLIENTE",
          "videos": [
            {
              "title": "Reforma Tributária | 01.01.01 - Rotina 4000 - Identificação de Tributos #TOTVS_Distribuição_Winthor",
              "url": "https://www.youtube.com/watch?v=15DwyQ7ykHw&list=PLXa8l0dq5zRmjIZnrVZMSInMu8W6tIhH5"
            },
            {
              "title": "Reforma Tributária | 01.01.02 - Rotina 4000 - Tributos #TOTVS_Distribuição_Winthor",
              "url": "https://www.youtube.com/watch?v=2h7XEg4kGeg&list=PLXa8l0dq5zRmjIZnrVZMSInMu8W6tIhH5"
            },
            {
              "title": "Reforma Tributária | 01.01.03 - Rotina 4000 - Configurações Adicionais #TOTVS_Distribuição_Winthor",
              "url": "https://www.youtube.com/watch?v=YERLWZ8D8r4&list=PLXa8l0dq5zRmjIZnrVZMSInMu8W6tIhH5"
            },
            {
              "title": "How To | Rotina 4000 - Orientações de uso de Filtros e Outros #totvs_distribuição_linha_winthor",
              "url": "https://www.youtube.com/watch?v=3dXxgFbiGBQ&list=PLXa8l0dq5zRmjIZnrVZMSInMu8W6tIhH5"
            },
            {
              "title": "How To | Rotina 4000 - Comece por aqui. #TOTVS_Distribuição_Linha_Winthor",
              "url": "https://www.youtube.com/watch?v=tZpHOz5VR3U&list=PLXa8l0dq5zRmjIZnrVZMSInMu8W6tIhH5"
            },
            {
              "title": "How To | Rotina 4000 - Como cadastrar Cesta Básica #totvs_distribuição_linha_winthor",
              "url": "https://www.youtube.com/watch?v=UyeuUzxnmgo&list=PLXa8l0dq5zRmjIZnrVZMSInMu8W6tIhH5"
            },
            {
              "title": "How To | Rotina 4000 - Cadastrando figura tributária para transferência #totvs_distribuição_winthor",
              "url": "https://www.youtube.com/watch?v=0R_xYnMGNjg&list=PLXa8l0dq5zRmjIZnrVZMSInMu8W6tIhH5"
            },
            {
              "title": "How To | Rotina 4000 - Como cadastrar um tributo integralmente #totvs_distribuição_linha_winthor",
              "url": "https://www.youtube.com/watch?v=XjvhrKo1j_w&list=PLXa8l0dq5zRmjIZnrVZMSInMu8W6tIhH5"
            }
          ]
        },
        {
          "id": "e13-f33",
          "group": "Fechamento Fiscal — 9. Figura Tributária, Cadastros e Boas Práticas",
          "routine": "514",
          "title": "Cadastro de Figura ICMS/ST/Isenção de Saída",
          "description": "Revisão e manutenção das figuras tributárias de saída utilizadas no faturamento.",
          "responsible": "TOTVS / CLIENTE",
          "videos": [
            {
              "title": "514 - Cadastrar Tipo  de Trib - Parte I",
              "url": "https://www.youtube.com/watch?v=HbdpDmAjEIA&list=PLXa8l0dq5zRmer_tpTtBkI7pJD5ZwbFT_"
            },
            {
              "title": "514 - Cadastrar Tipo  de Trib - Parte II",
              "url": "https://www.youtube.com/watch?v=gPxrAj_pPjU&list=PLXa8l0dq5zRmer_tpTtBkI7pJD5ZwbFT_"
            },
            {
              "title": "514 - Cadastrar Tipo  de Trib - Parte III",
              "url": "https://www.youtube.com/watch?v=v50SKrdheiE&list=PLXa8l0dq5zRmer_tpTtBkI7pJD5ZwbFT_"
            }
          ]
        },
        {
          "id": "e13-f34",
          "group": "Fechamento Fiscal — 9. Figura Tributária, Cadastros e Boas Práticas",
          "routine": "574",
          "title": "Ligação de Figura ICMS/PIS/COFINS ao Produto",
          "description": "Conferência da vinculação das figuras tributárias de ICMS, PIS e COFINS aos produtos.",
          "responsible": "TOTVS / CLIENTE",
          "videos": [
            {
              "title": "574 - Cadastrar Tributação nos Produtos",
              "url": "https://www.youtube.com/watch?v=EkNCm6aHzpA&list=PLXa8l0dq5zRmer_tpTtBkI7pJD5ZwbFT_"
            }
          ]
        },
        {
          "id": "e13-f35",
          "group": "Fechamento Fiscal — 9. Figura Tributária, Cadastros e Boas Práticas",
          "routine": "212",
          "title": "Cadastro de Figuras Tributárias de Entrada",
          "description": "Validação das figuras tributárias de entrada e marcação da opção 'Gera ICMS Livro Fiscal'.",
          "responsible": "TOTVS / CLIENTE",
          "videos": [
            {
              "title": "212 - Cadastrar Trib. Entrada - Parte I",
              "url": "https://www.youtube.com/watch?v=kE-JJxEeapU&list=PLXa8l0dq5zRmer_tpTtBkI7pJD5ZwbFT_"
            },
            {
              "title": "212 - Cadastrar Trib. Entrada - Parte II",
              "url": "https://www.youtube.com/watch?v=lMhwGCFWgxY&list=PLXa8l0dq5zRmer_tpTtBkI7pJD5ZwbFT_"
            },
            {
              "title": "212 - Cadastrar Trib. Entrada - Parte III",
              "url": "https://www.youtube.com/watch?v=P1TGxDg1-0s&list=PLXa8l0dq5zRmer_tpTtBkI7pJD5ZwbFT_"
            },
            {
              "title": "212 - Cadastrar Trib. Entrada - Parte IV",
              "url": "https://www.youtube.com/watch?v=HvBsIQJMYQo&list=PLXa8l0dq5zRmer_tpTtBkI7pJD5ZwbFT_"
            },
            {
              "title": "212 - Cadastrar Trib. Entrada - Parte V",
              "url": "https://www.youtube.com/watch?v=xsHKN-Ya9jE&list=PLXa8l0dq5zRmer_tpTtBkI7pJD5ZwbFT_"
            },
            {
              "title": "212 - Cadastrar Trib. Entrada - Parte VI",
              "url": "https://www.youtube.com/watch?v=225yxrKYTQo&list=PLXa8l0dq5zRmer_tpTtBkI7pJD5ZwbFT_"
            },
            {
              "title": "212 - Cadastrar Trib. Entrada - Parte VII",
              "url": "https://www.youtube.com/watch?v=1tbXCwsSLiA&list=PLXa8l0dq5zRmer_tpTtBkI7pJD5ZwbFT_"
            }
          ]
        },
        {
          "id": "e13-f36",
          "group": "Fechamento Fiscal — 9. Figura Tributária, Cadastros e Boas Práticas",
          "routine": "202",
          "title": "Cadastro de Fornecedor",
          "description": "Conferência de dados fiscais, CNPJ, IE e regime tributário dos fornecedores.",
          "responsible": "TOTVS / CLIENTE",
          "videos": [
            {
              "title": "202 - Cadastrar Fornec/Transp  - Parte I",
              "url": "https://www.youtube.com/watch?v=bEMv0AovOEI&list=PLXa8l0dq5zRmer_tpTtBkI7pJD5ZwbFT_"
            },
            {
              "title": "202 - Cadastrar Fornec/Transp  - Parte II",
              "url": "https://www.youtube.com/watch?v=b-OBXZyGBcM&list=PLXa8l0dq5zRmer_tpTtBkI7pJD5ZwbFT_"
            }
          ]
        },
        {
          "id": "e13-f37",
          "group": "Fechamento Fiscal — 9. Figura Tributária, Cadastros e Boas Práticas",
          "routine": "302",
          "title": "Cadastro de Cliente",
          "description": "Conferência de dados fiscais, inscrição estadual e regime tributário dos clientes.",
          "responsible": "TOTVS / CLIENTE",
          "videos": [
            {
              "title": "302 - Cadastrar Clientes - Parte I",
              "url": "https://www.youtube.com/watch?v=3tl9q0ue7Q4&list=PLXa8l0dq5zRmer_tpTtBkI7pJD5ZwbFT_"
            },
            {
              "title": "302 - Cadastrar Clientes - Parte II",
              "url": "https://www.youtube.com/watch?v=yU3XNvuJgWs&list=PLXa8l0dq5zRmer_tpTtBkI7pJD5ZwbFT_"
            }
          ]
        },
        {
          "id": "e13-f38",
          "group": "Fechamento Fiscal — 9. Figura Tributária, Cadastros e Boas Práticas",
          "routine": "552",
          "title": "Boas Práticas: Rodar Rotina 552 no 1º Dia Útil",
          "description": "Execução da atualização diária/mensal de tabela de preços e estoque no primeiro dia útil antes do fechamento.",
          "responsible": "TOTVS / CLIENTE",
          "videos": [
            {
              "title": "Rotina 552 — Atualizar Tabela de Preços e Estoque (WinThor)",
              "url": "https://www.youtube.com/watch?v=Sc_V0IEkvA0"
            }
          ]
        },
        {
          "id": "e13-f39",
          "group": "Fechamento Fiscal — 9. Figura Tributária, Cadastros e Boas Práticas",
          "routine": "506",
          "title": "Boas Práticas: Rodar Rotina 506 no 1º Dia Útil",
          "description": "Execução da atualização mensal no primeiro dia útil do mês e conferência dos relatórios antes da geração do SPED.",
          "responsible": "TOTVS / CLIENTE",
          "videos": [
            {
              "title": "Rotina 506 — Executar Atualização Mensal (WinThor)",
              "url": "https://www.youtube.com/watch?v=9ounnde1HGY"
            }
          ]
        }
      ],
      "startDay": 208,
      "endDay": 213
    }
  ]
};
