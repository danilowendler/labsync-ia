# LabSync — Simulador IA

Sistema de simulação de inteligência artificial para análise de mercado, previsão de custos e gestão de estoque. **Funciona 100% offline** e pode ser hospedado no GitHub Pages.

![Status](https://img.shields.io/badge/status-offline--ready-success)
![Version](https://img.shields.io/badge/version-1.0.0-blue)

---

## 🎯 Visão Geral

LabSync é uma aplicação web estática que simula um assistente de IA para laboratórios e centros de pesquisa, oferecendo:

- **Chatbot Inteligente**: Responde perguntas sobre mercado, custos e estoque usando regras e templates
- **Análise de Mercado**: Visualizações interativas de demanda e crescimento
- **Previsão de Custos**: Regressão linear implementada em JavaScript puro
- **Gestão de Estoque**: Cálculos de ROP (Reorder Point), Safety Stock e EOQ
- **Simulações What-If**: Teste cenários alterando parâmetros de negócio
- **Modo Demo**: Apresentação automática para eventos

---

## 📁 Estrutura de Arquivos

```
labsync/
├── index.html              # Página principal (ponto de entrada único)
├── styles.css              # Estilos completos (modo claro/escuro)
├── app.js                  # Lógica da aplicação (todos os módulos)
├── data/                   # Dados de exemplo (JSON)
│   ├── market.json         # Histórico de vendas (36 meses)
│   ├── costs.json          # Histórico de custos (24 meses)
│   └── inventory.json      # Inventário atual com SKUs
├── libs/                   # Bibliotecas locais
│   └── chart.min.js        # Chart.js 4.4.0 (gráficos)
├── README.md               # Este arquivo
└── demo_walkthrough.md     # Guia para apresentação

Total: ~15 arquivos | 100% offline | Zero dependências externas
```

---

## 🚀 Como Usar

### Opção 1: Execução Local (Recomendado para Demo Offline)

1. **Baixe ou clone este repositório**
   ```bash
   git clone https://github.com/seu-usuario/labsync.git
   cd labsync
   ```

2. **Abra o arquivo `index.html` no navegador**
   - **Windows**: Clique duas vezes em `index.html` ou arraste para o navegador
   - **Mac/Linux**: `open index.html` ou `xdg-open index.html`
   - **Recomendado**: Use Chrome, Edge ou Firefox atualizado

3. **Pronto!** A aplicação carrega instantaneamente sem internet

> ⚠️ **Importante**: Por limitações de segurança, alguns navegadores podem bloquear requisições `fetch()` para arquivos locais. Se isso ocorrer, use um servidor HTTP local:
> 
> ```bash
> # Python 3
> python -m http.server 8000
> 
> # Acesse: http://localhost:8000
> ```

### Opção 2: Deploy no GitHub Pages

1. **Crie um repositório no GitHub**

2. **Faça upload de todos os arquivos** (mantenha a estrutura de pastas)

3. **Ative o GitHub Pages**:
   - Vá em `Settings` > `Pages`
   - Em **Source**, selecione `main` branch e `/root`
   - Clique em `Save`

4. **Acesse sua aplicação**:
   ```
   https://seu-usuario.github.io/labsync/
   ```

---

## 💡 Funcionalidades Principais

### 1. Chatbot "Simulacro IA"
- Responde perguntas em linguagem natural sobre:
  - Análise de mercado e tendências
  - Previsão de custos e despesas
  - Cálculo de estoque e reposição
  - Consultas sobre SKUs específicos
- Implementação: Regras baseadas em regex + templates de resposta

### 2. Análise de Mercado
- **Gráficos interativos**: Demanda ao longo do tempo, participação por categoria
- **Dados**: 36 meses de histórico de vendas
- **Insights automáticos**: Crescimento, produto destaque, sazonalidade

### 3. Previsão de Custos
- **Algoritmo**: Regressão Linear Simples (Mínimos Quadrados)
- **Fórmula**: `y = β₀ + β₁x`
  - β₁ (slope) = Σ[(xi - x̄)(yi - ȳ)] / Σ[(xi - x̄)²]
  - β₀ (intercept) = ȳ - β₁ * x̄
- **Output**: Previsão para próximo trimestre com intervalo de confiança (95%)
- **Métricas**: R² (coeficiente de determinação)

### 4. Cálculo de Estoque
- **Safety Stock**: `SS = z × σ × √LT`
  - z = 1.65 (95% nível de serviço)
  - σ = desvio padrão da demanda diária
  - LT = lead time em dias
- **Reorder Point (ROP)**: `ROP = consumo_diário × lead_time + safety_stock`
- **Recomendações**: Quantidade e custo de pedidos sugeridos
- **Heatmap de Risco**: Score 0-100 para cada SKU

### 5. Simulação What-If
- Altere parâmetros:
  - Taxa de crescimento de demanda (-10% a +30%)
  - Fator de lead time (50% a 200%)
  - Inflação de custos (0% a 20%)
- Veja impacto imediato no fluxo de caixa projetado (6 meses)

### 6. Modo Demo Automático
- Clique em **"Run Demo"** para executar fluxo completo
- Ideal para apresentações ao vivo
- Duração: ~15 segundos

### 7. Export & Print
- **PDF**: `window.print()` com layout otimizado
- **CSV**: Download de relatório de estoque completo

---

## 🧮 Módulos Técnicos

### DataLoader
Carrega dados JSON locais de forma assíncrona.

### ForecastEngine
Implementa algoritmos de previsão:
- Regressão Linear Simples
- Suavização Exponencial (opcional)
- Cálculo de intervalos de confiança

### InventoryEngine
Cálculos de gestão de estoque:
- Safety Stock
- Reorder Point (ROP)
- Economic Order Quantity (EOQ)
- Score de risco

### ChatBot
Processamento de linguagem natural baseado em regras:
- Detecção de intenção via regex
- Respostas contextualizadas
- Integração com módulos de análise

### UIController
Orquestra toda a interface:
- Gerenciamento de gráficos (Chart.js)
- Navegação por tabs
- Atualização de KPIs
- Modo claro/escuro

---

## 🎨 UX & Design

- **Layout**: Grid responsivo de 3 colunas (esquerda: chat, centro: visualizações, direita: KPIs)
- **Cores**: Gradientes roxo/azul profissionais
- **Animações**: Transições suaves, microinterações
- **Acessibilidade**: Contraste adequado, navegação por teclado
- **Tema escuro**: Toggle persistente em localStorage

---

## 📊 Dados de Exemplo

### market.json
- 3 produtos (Reagente Alpha, Vidraria Beta, Solvente Gamma)
- 24 meses de histórico de vendas
- Preços médios e unidades vendidas

### costs.json
- 24 meses de custos mensais
- Categorias: matéria-prima, frete, overhead, mão de obra
- Taxas de inflação por categoria

### inventory.json
- 8 SKUs com dados completos
- Estoque atual, lead time, consumo médio diário
- Desvio padrão para cálculos estatísticos

---

## 🔧 Requisitos Técnicos

- **Navegador**: Chrome 90+, Firefox 88+, Edge 90+
- **JavaScript**: ES6+ (classes, async/await, arrow functions)
- **Dependências**: Chart.js 4.4.0 (incluído em `libs/`)
- **Internet**: Não necessário após download inicial

---

## 🐛 Troubleshooting

### Problema: Gráficos não aparecem
**Solução**: Verifique se `libs/chart.min.js` existe. Se estiver usando `file://`, tente servidor HTTP local.

### Problema: Dados não carregam
**Solução**: Certifique-se de que `data/*.json` estão na pasta correta. Use servidor HTTP local.

### Problema: Chat não responde
**Solução**: Abra o console do navegador (F12) e verifique erros JavaScript.

---

## 📝 Licença

Este projeto é fornecido "como está" para fins de demonstração e educação.

---

## 👥 Créditos

- **Design**: Inspirado em dashboards modernos (Tailwind, Material Design)
- **Gráficos**: Chart.js (https://www.chartjs.org/)
- **Algoritmos**: Fórmulas clássicas de gestão de operações

---

## 📞 Suporte

Para dúvidas ou problemas:
1. Verifique o arquivo `demo_walkthrough.md` para guia de apresentação
2. Consulte os comentários no código (`app.js` tem explicações detalhadas)
3. Abra uma issue no GitHub

---

**Desenvolvido com ❤️ para apresentações offline sem stress!**

