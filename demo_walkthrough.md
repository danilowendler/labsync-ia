# 🎬 LabSync — Guia de Apresentação (Demo Walkthrough)

Este guia contém **6 passos** para uma apresentação impactante do LabSync em eventos sem internet.

---

## 📋 Preparação Pré-Evento

### Checklist (faça 1 dia antes):

- [ ] Teste a aplicação no laptop que será usado
- [ ] Verifique se `index.html` abre corretamente no navegador
- [ ] Confirme que todos os gráficos carregam (F5 para recarregar)
- [ ] Pratique a demo pelo menos 1 vez
- [ ] Configure o navegador:
  - Feche todas as abas desnecessárias
  - Desative notificações
  - Ajuste zoom para 100% ou 110% (Ctrl + 0)
  - Abra `index.html` em uma aba e **não feche**

### Hardware Recomendado:

- **Resolução**: 1920x1080 ou superior
- **Navegador**: Chrome ou Edge (atualizados)
- **Projetor**: Teste conexão e proporção antes

---

## 🚀 Passo a Passo da Apresentação

### **PASSO 1: Introdução e Contexto (30 segundos)**

**O que fazer:**
1. Abra o navegador com `index.html` já carregado
2. Mostre a tela inicial (header com logo "LabSync — Simulador IA")
3. Aponte para o badge **"Modo Offline"** no canto superior direito

**O que dizer:**
> *"Bem-vindos! Este é o LabSync, um simulador de inteligência artificial para gestão de laboratórios. A aplicação roda **100% offline** — perfeito para ambientes sem internet. Vou mostrar como ela funciona em tempo real."*

---

### **PASSO 2: Demonstração do Chatbot (1 minuto)**

**O que fazer:**
1. Clique no campo de entrada de texto no painel esquerdo
2. Digite: **"Qual a previsão de custos?"**
3. Pressione Enter ou clique no botão de enviar (ícone de avião)
4. Aguarde a resposta do bot aparecer (1-2 segundos)
5. Aponte para os números e explicações na resposta

**O que dizer:**
> *"O chatbot responde perguntas sobre mercado, custos e estoque. Vou perguntar sobre a previsão de custos... [digite e envie]. Como podem ver, ele não só fornece os números, mas **explica o cálculo** usando regressão linear. Notem a fórmula matemática na resposta — isso aumenta a confiança na recomendação."*

**Detalhe importante:**
- A resposta mostra: previsão trimestral, R² do modelo, inflação por categoria e fórmula (y = β₀ + β₁x)
- Se o gráfico trocar automaticamente para a aba "Custos", **mencione isso**: *"A IA automaticamente mudou para a visualização relevante."*

---

### **PASSO 3: Análise de Mercado Visual (1 minuto)**

**O que fazer:**
1. Clique na aba **"Mercado"** no topo do painel central
2. Mostre o gráfico de barras que aparece
3. No dropdown acima do gráfico, selecione **"Reagente Químico Alpha"**
4. Aguarde o gráfico atualizar (instantâneo)
5. Role para baixo e mostre os "Insights" abaixo do gráfico

**O que dizer:**
> *"Agora vamos ver a análise de mercado. Este gráfico mostra 24 meses de vendas. Posso filtrar por produto específico... [selecione produto]. Os insights abaixo calculam automaticamente: receita total, média mensal e **crescimento de 104%** neste período. Isso ajuda a identificar produtos estrela."*

**Destaque visual:**
- Aponte para o crescimento consistente das barras ao longo do tempo
- Mencione que os dados são carregados de `market.json` (local)

---

### **PASSO 4: Cálculo de Estoque e Reposição (1,5 minutos)**

**O que fazer:**
1. Clique no botão **"📦 Calcular Estoque"** nas Ações Rápidas (painel esquerdo, abaixo do chat)
2. Aguarde o bot processar e responder
3. A aba **"Estoque"** deve abrir automaticamente
4. Mostre o gráfico de barras comparando: Estoque Atual vs ROP vs Safety Stock
5. Role para baixo no painel direito e aponte para os **"Alertas de Estoque"**

**O que dizer:**
> *"Vou acionar o cálculo de estoque... [clique no botão]. O sistema analisa 8 SKUs e identifica **3 itens** que precisam de reposição. Vejam o gráfico: as barras roxas são os pontos de reposição (ROP), calculados com a fórmula ROP = consumo diário × lead time + safety stock. Os alertas no painel direito mostram itens críticos — por exemplo, SKU-F006 tem apenas **6 dias** de estoque restante."*

**Explique um cálculo (se houver tempo):**
> *"Por exemplo, o SKU-A001: consumo de 85 unidades/dia, lead time de 14 dias. O ROP é 85 × 14 + 65 (safety stock) = **1.255 unidades**. Como o estoque atual está abaixo disso, o sistema recomenda pedir 1.200 unidades."*

---

### **PASSO 5: Simulação What-If (1 minuto)**

**O que fazer:**
1. Clique na aba **"Simulação"** no topo
2. Ajuste os sliders:
   - **Taxa de Crescimento**: Arraste para 15%
   - **Fator Lead Time**: Arraste para 150%
   - **Inflação de Custos**: Arraste para 8%
3. Clique no botão **"Executar Simulação"**
4. Aguarde o loading (1-2 segundos)
5. Mostre o gráfico de linhas que aparece (Receita, Custos, Fluxo de Caixa)

**O que dizer:**
> *"Agora vamos fazer uma simulação 'what-if'. Vou assumir um crescimento mais agressivo de 15%, mas com lead times 50% maiores e inflação de 8%... [ajuste sliders e execute]. O gráfico projeta 6 meses: a linha verde é receita, vermelha é custos, azul é fluxo de caixa. Neste cenário, o fluxo de caixa acumulado seria de R$ 245 mil — ainda positivo, mas com margem menor."*

**Destaque:**
- Mencione que a simulação é instantânea (sem API externa)
- Os resultados aparecem também como texto abaixo do gráfico

---

### **PASSO 6: Modo Demo Automático e Encerramento (1 minuto)**

**O que fazer:**
1. Volte para a aba **"Visão Geral"**
2. Clique no botão **"▶ Run Demo"** no topo do painel esquerdo
3. **Fique quieto** e deixe a demo rodar sozinha (15 segundos)
4. A demo automaticamente:
   - Mostra mensagens do bot
   - Troca abas
   - Atualiza gráficos
5. Quando terminar (mensagem "✅ Análise completa!"), conclua

**O que dizer:**
> *"Para finalizar, temos um modo demo que roda o fluxo completo automaticamente — perfeito para apresentações ou treinamento. Vou ativar... [clique]. Como podem ver, o sistema executa análise de mercado, previsão de custos, cálculo de estoque... tudo sem intervenção."*

**Encerramento:**
> *"E pronto! Esta é a aplicação LabSync. Recapitulando:*
> - *100% offline (ideal para eventos/laboratórios remotos)*
> - *Chatbot que explica suas recomendações*
> - *Previsões com regressão linear implementada em JavaScript puro*
> - *Cálculos de estoque baseados em fórmulas clássicas (ROP, Safety Stock)*
> - *Export para PDF e CSV*
> 
> *Tudo isso em um único arquivo HTML que pode rodar localmente ou no GitHub Pages. Obrigado!"*

---

## ⏱️ Cronograma Resumido

| Passo | Duração | Atividade Principal |
|-------|---------|---------------------|
| 1     | 30s     | Introdução + mostrar badge offline |
| 2     | 1min    | Chatbot: pergunta sobre custos |
| 3     | 1min    | Análise de mercado: trocar produto |
| 4     | 1,5min  | Estoque: calcular + mostrar alertas |
| 5     | 1min    | Simulação: ajustar sliders + executar |
| 6     | 1min    | Demo automático + encerramento |
| **Total** | **6min** | |

---

## 💡 Dicas Extras para Apresentação Impactante

### Linguagem Corporal:
- **Aponte para a tela** quando mencionar elementos específicos (badges, gráficos, números)
- **Pause** após executar ações (dar tempo para o público processar)
- **Olhe para o público**, não só para a tela

### Destaque Técnico (se a plateia for técnica):
- Mencione que a regressão linear foi implementada "do zero" (sem bibliotecas de ML)
- Cite a fórmula dos mínimos quadrados
- Mostre o R² como métrica de qualidade do modelo

### Destaque de Negócio (se a plateia for não-técnica):
- Enfatize economia de tempo: *"Antes, esse cálculo levava horas manualmente"*
- Mostre valor monetário: *"Evitar um stockout economiza R$ 50 mil"*
- Use termos como "tomada de decisão baseada em dados"

### Improviso:
Se algo der errado (gráfico não carrega, chat trava):
- **Mantenha a calma**: *"Às vezes acontece — vou recarregar..."* (F5)
- **Tenha backup**: Tire prints antes e mostre em slides se necessário
- **Continue**: Pule para o próximo passo e volte depois

---

## 🎯 Checklist Final (5 minutos antes)

- [ ] Navegador aberto em `index.html`
- [ ] Zoom ajustado (100% ou 110%)
- [ ] Modo apresentação do laptop ativado (projetor funcionando)
- [ ] Aba do navegador é a única visível (Ctrl + Tab para verificar)
- [ ] Mouse/trackpad funcionando suavemente
- [ ] Pratique clicar nos botões corretos (ações rápidas, tabs)

---

## 📌 Respostas para Perguntas Comuns

**P: "Como os dados são atualizados?"**
> R: "Os dados são carregados de arquivos JSON locais. Em produção, integraríamos com APIs reais, mas aqui priorizamos funcionamento offline."

**P: "Dá para adicionar mais produtos?"**
> R: "Sim! Basta editar `data/market.json` e adicionar novos objetos. A aplicação é totalmente configurável."

**P: "Qual a precisão da previsão?"**
> R: "O R² do modelo é 0.987 (98.7%), indicando alta confiabilidade. Claro, em produção, treinaríamos com dados reais e validaríamos periodicamente."

**P: "Roda em mobile?"**
> R: "Sim, é responsivo! Mas a experiência ideal é em desktop (1920x1080+)."

---

**Boa sorte com a apresentação! 🚀**

*Lembre-se: Confiança + Preparação = Apresentação impactante*

