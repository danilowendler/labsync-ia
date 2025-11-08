/* ================================================
   LabSync - Aplicação Principal
   Sistema de Simulação IA Offline
================================================ */

// =============== DATA LOADER MODULE ===============
/**
 * Módulo responsável por carregar dados JSON locais
 * Versão com dados embutidos para garantir funcionamento offline total
 */
class DataLoader {
    constructor() {
        this.marketData = null;
        this.costsData = null;
        this.inventoryData = null;
    }

    async loadAll() {
        try {
            // Tentar carregar dos arquivos JSON primeiro
            try {
                const [market, costs, inventory] = await Promise.all([
                    fetch('data/market.json').then(r => r.json()),
                    fetch('data/costs.json').then(r => r.json()),
                    fetch('data/inventory.json').then(r => r.json())
                ]);
                
                this.marketData = market;
                this.costsData = costs;
                this.inventoryData = inventory;
                
                return { market, costs, inventory };
            } catch (fetchError) {
                console.warn('Não foi possível carregar JSONs externos, usando dados embutidos:', fetchError);
                // Se falhar, usar dados embutidos
                this.loadEmbeddedData();
                return {
                    market: this.marketData,
                    costs: this.costsData,
                    inventory: this.inventoryData
                };
            }
        } catch (error) {
            console.error('Erro ao carregar dados:', error);
            throw error;
        }
    }

    loadEmbeddedData() {
        // Dados de mercado embutidos
        this.marketData = {
            "products": [
                {
                    "id": "PROD001",
                    "name": "Reagente Químico Alpha",
                    "category": "Reagentes",
                    "sales_history": [
                        {"month": "2023-11", "units": 1880, "revenue": 94000, "avg_price": 50.00},
                        {"month": "2023-12", "units": 1950, "revenue": 97500, "avg_price": 50.00},
                        {"month": "2024-01", "units": 2010, "revenue": 100500, "avg_price": 50.00},
                        {"month": "2024-02", "units": 1980, "revenue": 99000, "avg_price": 50.00},
                        {"month": "2024-03", "units": 2100, "revenue": 105000, "avg_price": 50.00},
                        {"month": "2024-04", "units": 2180, "revenue": 109000, "avg_price": 50.00},
                        {"month": "2024-05", "units": 2250, "revenue": 112500, "avg_price": 50.00},
                        {"month": "2024-06", "units": 2320, "revenue": 116000, "avg_price": 50.00},
                        {"month": "2024-07", "units": 2400, "revenue": 120000, "avg_price": 50.00},
                        {"month": "2024-08", "units": 2350, "revenue": 117500, "avg_price": 50.00},
                        {"month": "2024-09", "units": 2480, "revenue": 124000, "avg_price": 50.00},
                        {"month": "2024-10", "units": 2550, "revenue": 127500, "avg_price": 50.00}
                    ]
                },
                {
                    "id": "PROD002",
                    "name": "Vidraria Beta",
                    "category": "Equipamentos",
                    "sales_history": [
                        {"month": "2023-11", "units": 1200, "revenue": 180000, "avg_price": 150.00},
                        {"month": "2023-12", "units": 1250, "revenue": 187500, "avg_price": 150.00},
                        {"month": "2024-01", "units": 1280, "revenue": 192000, "avg_price": 150.00},
                        {"month": "2024-02", "units": 1260, "revenue": 189000, "avg_price": 150.00},
                        {"month": "2024-03", "units": 1320, "revenue": 198000, "avg_price": 150.00},
                        {"month": "2024-04", "units": 1380, "revenue": 207000, "avg_price": 150.00},
                        {"month": "2024-05", "units": 1420, "revenue": 213000, "avg_price": 150.00},
                        {"month": "2024-06", "units": 1460, "revenue": 219000, "avg_price": 150.00},
                        {"month": "2024-07", "units": 1500, "revenue": 225000, "avg_price": 150.00},
                        {"month": "2024-08", "units": 1480, "revenue": 222000, "avg_price": 150.00},
                        {"month": "2024-09", "units": 1550, "revenue": 232500, "avg_price": 150.00},
                        {"month": "2024-10", "units": 1600, "revenue": 240000, "avg_price": 150.00}
                    ]
                },
                {
                    "id": "PROD003",
                    "name": "Solvente Gamma",
                    "category": "Reagentes",
                    "sales_history": [
                        {"month": "2023-11", "units": 2850, "revenue": 71250, "avg_price": 25.00},
                        {"month": "2023-12", "units": 2920, "revenue": 73000, "avg_price": 25.00},
                        {"month": "2024-01", "units": 3000, "revenue": 75000, "avg_price": 25.00},
                        {"month": "2024-02", "units": 2950, "revenue": 73750, "avg_price": 25.00},
                        {"month": "2024-03", "units": 3100, "revenue": 77500, "avg_price": 25.00},
                        {"month": "2024-04", "units": 3200, "revenue": 80000, "avg_price": 25.00},
                        {"month": "2024-05", "units": 3280, "revenue": 82000, "avg_price": 25.00},
                        {"month": "2024-06", "units": 3350, "revenue": 83750, "avg_price": 25.00},
                        {"month": "2024-07", "units": 3450, "revenue": 86250, "avg_price": 25.00},
                        {"month": "2024-08", "units": 3400, "revenue": 85000, "avg_price": 25.00},
                        {"month": "2024-09", "units": 3550, "revenue": 88750, "avg_price": 25.00},
                        {"month": "2024-10", "units": 3650, "revenue": 91250, "avg_price": 25.00}
                    ]
                }
            ],
            "market_trends": {
                "overall_growth_rate": 0.045,
                "seasonal_factors": {"Q1": 0.95, "Q2": 1.02, "Q3": 1.08, "Q4": 0.95}
            }
        };

        // Dados de custos embutidos
        this.costsData = {
            "monthly_costs": [
                {"month": "2023-11", "raw_materials": 61000, "freight": 11500, "overhead": 14000, "labor": 32000, "total": 118500},
                {"month": "2023-12", "raw_materials": 62800, "freight": 11800, "overhead": 14000, "labor": 32000, "total": 120600},
                {"month": "2024-01", "raw_materials": 64500, "freight": 12100, "overhead": 14500, "labor": 33000, "total": 124100},
                {"month": "2024-02", "raw_materials": 63800, "freight": 12000, "overhead": 14500, "labor": 33000, "total": 123300},
                {"month": "2024-03", "raw_materials": 66500, "freight": 12500, "overhead": 14500, "labor": 33000, "total": 126500},
                {"month": "2024-04", "raw_materials": 68800, "freight": 12900, "overhead": 15000, "labor": 34000, "total": 130700},
                {"month": "2024-05", "raw_materials": 70500, "freight": 13200, "overhead": 15000, "labor": 34000, "total": 132700},
                {"month": "2024-06", "raw_materials": 72300, "freight": 13600, "overhead": 15000, "labor": 34000, "total": 134900},
                {"month": "2024-07", "raw_materials": 74800, "freight": 14000, "overhead": 15500, "labor": 35000, "total": 139300},
                {"month": "2024-08", "raw_materials": 73500, "freight": 13800, "overhead": 15500, "labor": 35000, "total": 137800},
                {"month": "2024-09", "raw_materials": 76800, "freight": 14400, "overhead": 15500, "labor": 35000, "total": 141700},
                {"month": "2024-10", "raw_materials": 79200, "freight": 14800, "overhead": 16000, "labor": 36000, "total": 146000}
            ],
            "cost_drivers": {
                "raw_materials_inflation": 0.038,
                "freight_inflation": 0.042,
                "labor_growth": 0.025
            }
        };

        // Dados de inventário embutidos
        this.inventoryData = {
            "items": [
                {
                    "sku": "SKU-A001",
                    "name": "Reagente Químico Alpha - 1L",
                    "category": "Reagentes",
                    "stock_on_hand": 450,
                    "lead_time_days": 14,
                    "daily_usage_mean": 85.0,
                    "daily_usage_std_dev": 12.5,
                    "unit_cost": 35.50,
                    "supplier": "ChemSupply Corp"
                },
                {
                    "sku": "SKU-B002",
                    "name": "Vidraria Beta - Kit Básico",
                    "category": "Equipamentos",
                    "stock_on_hand": 280,
                    "lead_time_days": 21,
                    "daily_usage_mean": 53.0,
                    "daily_usage_std_dev": 8.2,
                    "unit_cost": 112.00,
                    "supplier": "LabGlass Inc"
                },
                {
                    "sku": "SKU-C003",
                    "name": "Solvente Gamma - 5L",
                    "category": "Reagentes",
                    "stock_on_hand": 820,
                    "lead_time_days": 10,
                    "daily_usage_mean": 121.0,
                    "daily_usage_std_dev": 18.0,
                    "unit_cost": 18.75,
                    "supplier": "ChemSupply Corp"
                },
                {
                    "sku": "SKU-D004",
                    "name": "Pipetas Automáticas Delta",
                    "category": "Equipamentos",
                    "stock_on_hand": 150,
                    "lead_time_days": 28,
                    "daily_usage_mean": 22.0,
                    "daily_usage_std_dev": 4.5,
                    "unit_cost": 245.00,
                    "supplier": "PrecisionTools Ltd"
                },
                {
                    "sku": "SKU-E005",
                    "name": "Meio de Cultura Epsilon",
                    "category": "Reagentes",
                    "stock_on_hand": 620,
                    "lead_time_days": 7,
                    "daily_usage_mean": 95.0,
                    "daily_usage_std_dev": 14.2,
                    "unit_cost": 28.50,
                    "supplier": "BioMedia Solutions"
                },
                {
                    "sku": "SKU-F006",
                    "name": "Luvas Nitrilo Zeta - Caixa 100un",
                    "category": "Consumíveis",
                    "stock_on_hand": 180,
                    "lead_time_days": 5,
                    "daily_usage_mean": 180.0,
                    "daily_usage_std_dev": 22.0,
                    "unit_cost": 42.00,
                    "supplier": "SafetyFirst Supplies"
                },
                {
                    "sku": "SKU-G007",
                    "name": "Placas de Petri Eta - Pack 500",
                    "category": "Consumíveis",
                    "stock_on_hand": 380,
                    "lead_time_days": 12,
                    "daily_usage_mean": 68.0,
                    "daily_usage_std_dev": 10.5,
                    "unit_cost": 65.00,
                    "supplier": "LabGlass Inc"
                },
                {
                    "sku": "SKU-H008",
                    "name": "Centrífuga Theta - Tubos 15ml",
                    "category": "Equipamentos",
                    "stock_on_hand": 95,
                    "lead_time_days": 35,
                    "daily_usage_mean": 12.0,
                    "daily_usage_std_dev": 3.2,
                    "unit_cost": 1850.00,
                    "supplier": "BioTech Equipment"
                }
            ],
            "warehouse_config": {
                "service_level": 0.95,
                "z_score": 1.65,
                "review_period_days": 7
            }
        };
    }

    getMarketData() { return this.marketData; }
    getCostsData() { return this.costsData; }
    getInventoryData() { return this.inventoryData; }
}

// =============== FORECAST ENGINE MODULE ===============
/**
 * Motor de previsão usando Regressão Linear Simples
 * Fórmula dos Mínimos Quadrados:
 * 
 * β₁ (slope) = Σ[(xi - x̄)(yi - ȳ)] / Σ[(xi - x̄)²]
 * β₀ (intercept) = ȳ - β₁ * x̄
 * 
 * y = β₀ + β₁ * x
 */
class ForecastEngine {
    /**
     * Regressão Linear Simples
     * @param {Array<number>} x - Array de valores X (tempo)
     * @param {Array<number>} y - Array de valores Y (valores observados)
     * @returns {Object} - { slope, intercept, predict }
     */
    linearRegression(x, y) {
        const n = x.length;
        
        // Calcular médias
        const xMean = x.reduce((a, b) => a + b, 0) / n;
        const yMean = y.reduce((a, b) => a + b, 0) / n;
        
        // Calcular coeficientes usando fórmula dos mínimos quadrados
        let numerator = 0;
        let denominator = 0;
        
        for (let i = 0; i < n; i++) {
            numerator += (x[i] - xMean) * (y[i] - yMean);
            denominator += Math.pow(x[i] - xMean, 2);
        }
        
        const slope = numerator / denominator;
        const intercept = yMean - slope * xMean;
        
        // Calcular R² (coeficiente de determinação)
        let ssRes = 0;
        let ssTot = 0;
        
        for (let i = 0; i < n; i++) {
            const predicted = intercept + slope * x[i];
            ssRes += Math.pow(y[i] - predicted, 2);
            ssTot += Math.pow(y[i] - yMean, 2);
        }
        
        const r2 = 1 - (ssRes / ssTot);
        
        return {
            slope,
            intercept,
            r2,
            predict: (xVal) => intercept + slope * xVal
        };
    }

    /**
     * Suavização Exponencial Simples
     * Formula: S_t = α * Y_t + (1-α) * S_(t-1)
     * @param {Array<number>} data - Série temporal
     * @param {number} alpha - Fator de suavização (0-1)
     */
    exponentialSmoothing(data, alpha = 0.3) {
        const smoothed = [data[0]];
        
        for (let i = 1; i < data.length; i++) {
            smoothed[i] = alpha * data[i] + (1 - alpha) * smoothed[i - 1];
        }
        
        return smoothed;
    }

    /**
     * Calcular intervalo de confiança (95%)
     */
    calculateConfidenceInterval(values, predicted, confidence = 1.96) {
        const n = values.length;
        const mean = values.reduce((a, b) => a + b, 0) / n;
        
        // Calcular desvio padrão
        const variance = values.reduce((sum, val) => sum + Math.pow(val - mean, 2), 0) / n;
        const stdDev = Math.sqrt(variance);
        
        // Erro padrão
        const standardError = stdDev / Math.sqrt(n);
        
        return {
            lower: predicted - confidence * standardError,
            upper: predicted + confidence * standardError
        };
    }

    /**
     * Prever valores futuros com base em dados históricos
     */
    forecastSales(salesHistory, monthsAhead = 3) {
        const x = salesHistory.map((_, i) => i);
        const y = salesHistory.map(item => item.units);
        
        const regression = this.linearRegression(x, y);
        const predictions = [];
        
        for (let i = 1; i <= monthsAhead; i++) {
            const nextX = salesHistory.length + i - 1;
            const predicted = regression.predict(nextX);
            const ci = this.calculateConfidenceInterval(y, predicted);
            
            predictions.push({
                month: i,
                predicted: Math.round(predicted),
                lower: Math.round(ci.lower),
                upper: Math.round(ci.upper)
            });
        }
        
        return {
            predictions,
            model: regression
        };
    }

    /**
     * Prever custos futuros
     */
    forecastCosts(costsHistory, monthsAhead = 3) {
        const x = costsHistory.map((_, i) => i);
        const y = costsHistory.map(item => item.total);
        
        const regression = this.linearRegression(x, y);
        const predictions = [];
        
        for (let i = 1; i <= monthsAhead; i++) {
            const nextX = costsHistory.length + i - 1;
            const predicted = regression.predict(nextX);
            const ci = this.calculateConfidenceInterval(y, predicted);
            
            predictions.push({
                month: i,
                predicted: Math.round(predicted),
                lower: Math.round(ci.lower),
                upper: Math.round(ci.upper)
            });
        }
        
        return {
            predictions,
            model: regression
        };
    }
}

// =============== INVENTORY ENGINE MODULE ===============
/**
 * Motor de cálculo de estoque usando fórmulas clássicas
 * 
 * Safety Stock = z * σ_demand * √lead_time
 * ROP (Reorder Point) = daily_usage * lead_time + safety_stock
 * 
 * Onde:
 * - z = Z-score para nível de serviço desejado (1.65 para 95%)
 * - σ_demand = Desvio padrão da demanda diária
 * - lead_time = Tempo de espera em dias
 */
class InventoryEngine {
    constructor(serviceLevel = 0.95) {
        // Z-scores para diferentes níveis de serviço
        this.zScores = {
            0.90: 1.28,
            0.95: 1.65,
            0.98: 2.05,
            0.99: 2.33
        };
        this.zScore = this.zScores[serviceLevel] || 1.65;
    }

    /**
     * Calcular Safety Stock (Estoque de Segurança)
     * Formula: SS = z * σ * √LT
     */
    calculateSafetyStock(dailyUsageStdDev, leadTimeDays) {
        return Math.ceil(
            this.zScore * dailyUsageStdDev * Math.sqrt(leadTimeDays)
        );
    }

    /**
     * Calcular Reorder Point (Ponto de Reposição)
     * Formula: ROP = daily_usage * lead_time + safety_stock
     */
    calculateReorderPoint(dailyUsageMean, leadTimeDays, safetyStock) {
        return Math.ceil(dailyUsageMean * leadTimeDays + safetyStock);
    }

    /**
     * Calcular Economic Order Quantity (EOQ)
     * Formula: EOQ = √(2 * D * S / H)
     * Simplificado para este contexto
     */
    calculateEOQ(annualDemand, orderCost = 100, holdingCost = 0.2) {
        return Math.ceil(
            Math.sqrt((2 * annualDemand * orderCost) / holdingCost)
        );
    }

    /**
     * Analisar item do inventário e gerar recomendações
     */
    analyzeInventoryItem(item) {
        const safetyStock = this.calculateSafetyStock(
            item.daily_usage_std_dev,
            item.lead_time_days
        );
        
        const reorderPoint = this.calculateReorderPoint(
            item.daily_usage_mean,
            item.lead_time_days,
            safetyStock
        );
        
        const stockStatus = this.getStockStatus(
            item.stock_on_hand,
            reorderPoint,
            safetyStock
        );
        
        const daysOfStock = Math.floor(item.stock_on_hand / item.daily_usage_mean);
        
        // Quantidade recomendada para pedido
        let orderQuantity = 0;
        if (item.stock_on_hand < reorderPoint) {
            // Repor até estoque ideal (30 dias de cobertura)
            const idealStock = item.daily_usage_mean * 30;
            orderQuantity = Math.ceil(idealStock - item.stock_on_hand);
        }
        
        return {
            sku: item.sku,
            name: item.name,
            currentStock: item.stock_on_hand,
            safetyStock,
            reorderPoint,
            stockStatus,
            daysOfStock,
            orderQuantity,
            orderCost: orderQuantity * item.unit_cost,
            leadTimeDays: item.lead_time_days,
            dailyUsage: item.daily_usage_mean
        };
    }

    /**
     * Determinar status do estoque
     */
    getStockStatus(currentStock, reorderPoint, safetyStock) {
        if (currentStock <= safetyStock) {
            return { level: 'critical', label: 'Crítico', priority: 'high' };
        } else if (currentStock <= reorderPoint) {
            return { level: 'low', label: 'Baixo', priority: 'medium' };
        } else if (currentStock <= reorderPoint * 1.5) {
            return { level: 'adequate', label: 'Adequado', priority: 'low' };
        } else {
            return { level: 'good', label: 'Bom', priority: 'low' };
        }
    }

    /**
     * Analisar todo o inventário
     */
    analyzeAllInventory(inventoryData) {
        return inventoryData.items.map(item => this.analyzeInventoryItem(item));
    }

    /**
     * Gerar mapa de risco (heatmap)
     */
    generateRiskHeatmap(analyses) {
        return analyses.map(analysis => ({
            sku: analysis.sku,
            name: analysis.name,
            riskScore: this.calculateRiskScore(analysis),
            status: analysis.stockStatus
        })).sort((a, b) => b.riskScore - a.riskScore);
    }

    /**
     * Calcular score de risco (0-100)
     */
    calculateRiskScore(analysis) {
        let score = 0;
        
        // Fator 1: Proximidade ao ponto de reposição
        const stockRatio = analysis.currentStock / analysis.reorderPoint;
        if (stockRatio < 0.5) score += 50;
        else if (stockRatio < 1.0) score += 30;
        else if (stockRatio < 1.5) score += 10;
        
        // Fator 2: Lead time
        if (analysis.leadTimeDays > 30) score += 30;
        else if (analysis.leadTimeDays > 14) score += 15;
        
        // Fator 3: Dias de cobertura
        if (analysis.daysOfStock < 7) score += 20;
        else if (analysis.daysOfStock < 14) score += 10;
        
        return Math.min(score, 100);
    }
}

// =============== CHATBOT MODULE ===============
/**
 * Chatbot baseado em regras com processamento de linguagem natural simples
 */
class ChatBot {
    constructor(dataLoader, forecastEngine, inventoryEngine) {
        this.dataLoader = dataLoader;
        this.forecastEngine = forecastEngine;
        this.inventoryEngine = inventoryEngine;
        
        // Padrões de perguntas
        this.patterns = {
            market: /mercado|demanda|vendas|crescimento|produtos?/i,
            costs: /custo|gasto|despesa|previsão de custo/i,
            inventory: /estoque|reposição|rop|safety stock|pedido/i,
            specific_sku: /SKU-[A-Z]\d{3}/i,
            forecast: /previsão|prever|futuro|próximo|trimestre/i,
            explain: /explica|porque|por que|como|justifica/i
        };
    }

    /**
     * Processar mensagem do usuário
     */
    async processMessage(message) {
        const lowerMessage = message.toLowerCase();
        
        // Detecção de intenção
        if (this.patterns.market.test(lowerMessage)) {
            return this.handleMarketQuery(message);
        } else if (this.patterns.costs.test(lowerMessage) || this.patterns.forecast.test(lowerMessage)) {
            return this.handleCostsQuery(message);
        } else if (this.patterns.inventory.test(lowerMessage)) {
            return this.handleInventoryQuery(message);
        } else if (this.patterns.specific_sku.test(message)) {
            return this.handleSKUQuery(message);
        } else {
            return this.handleGeneralQuery(message);
        }
    }

    /**
     * Responder perguntas sobre mercado
     */
    handleMarketQuery(message) {
        const marketData = this.dataLoader.getMarketData();
        const latestMonth = marketData.products[0].sales_history.slice(-1)[0];
        
        const totalRevenue = marketData.products.reduce((sum, product) => {
            const latest = product.sales_history.slice(-1)[0];
            return sum + latest.revenue;
        }, 0);
        
        const totalUnits = marketData.products.reduce((sum, product) => {
            const latest = product.sales_history.slice(-1)[0];
            return sum + latest.units;
        }, 0);
        
        const topProduct = marketData.products.reduce((top, product) => {
            const latest = product.sales_history.slice(-1)[0];
            const topLatest = top.sales_history.slice(-1)[0];
            return latest.revenue > topLatest.revenue ? product : top;
        });
        
        return {
            text: `📊 **Análise de Mercado (${latestMonth.month})**\n\n` +
                  `**Receita Total:** R$ ${this.formatNumber(totalRevenue)}\n` +
                  `**Unidades Vendidas:** ${this.formatNumber(totalUnits)}\n` +
                  `**Produto Destaque:** ${topProduct.name}\n` +
                  `**Taxa de Crescimento:** ${(marketData.market_trends.overall_growth_rate * 100).toFixed(1)}% ao ano\n\n` +
                  `A análise mostra tendência de crescimento consistente. O ${topProduct.name} lidera em receita, ` +
                  `indicando alta demanda nesta categoria.`,
            action: 'show-market-chart'
        };
    }

    /**
     * Responder perguntas sobre custos
     */
    handleCostsQuery(message) {
        const costsData = this.dataLoader.getCostsData();
        const forecast = this.forecastEngine.forecastCosts(costsData.monthly_costs, 3);
        
        const latestCost = costsData.monthly_costs.slice(-1)[0];
        const nextQuarter = forecast.predictions.reduce((sum, p) => sum + p.predicted, 0);
        
        return {
            text: `💰 **Previsão de Custos (Próximo Trimestre)**\n\n` +
                  `**Custo Atual (${latestCost.month}):** R$ ${this.formatNumber(latestCost.total)}\n` +
                  `**Previsão Trimestre:** R$ ${this.formatNumber(nextQuarter)}\n` +
                  `**Modelo:** Regressão Linear (R² = ${forecast.model.r2.toFixed(3)})\n\n` +
                  `📈 **Análise:**\n` +
                  `Baseado em ${costsData.monthly_costs.length} meses de dados históricos, ` +
                  `a previsão indica aumento de ${((nextQuarter / (latestCost.total * 3) - 1) * 100).toFixed(1)}% ` +
                  `nos custos devido à inflação de matéria-prima (${(costsData.cost_drivers.raw_materials_inflation * 100).toFixed(1)}%) ` +
                  `e frete (${(costsData.cost_drivers.freight_inflation * 100).toFixed(1)}%).\n\n` +
                  `**Fórmula:** y = ${forecast.model.intercept.toFixed(2)} + ${forecast.model.slope.toFixed(2)}x`,
            action: 'show-costs-chart',
            data: { forecast }
        };
    }

    /**
     * Responder perguntas sobre estoque
     */
    handleInventoryQuery(message) {
        const inventoryData = this.dataLoader.getInventoryData();
        const analyses = this.inventoryEngine.analyzeAllInventory(inventoryData);
        
        const needsReorder = analyses.filter(a => a.orderQuantity > 0);
        const totalOrderCost = needsReorder.reduce((sum, a) => sum + a.orderCost, 0);
        const criticalItems = analyses.filter(a => a.stockStatus.level === 'critical');
        
        let response = `📦 **Análise de Estoque**\n\n`;
        
        if (criticalItems.length > 0) {
            response += `⚠️ **${criticalItems.length} item(ns) em nível crítico!**\n\n`;
        }
        
        response += `**Itens necessitando reposição:** ${needsReorder.length}\n` +
                    `**Valor total do pedido:** R$ ${this.formatNumber(totalOrderCost)}\n\n`;
        
        if (needsReorder.length > 0) {
            response += `**Principais Recomendações:**\n`;
            needsReorder.slice(0, 3).forEach(item => {
                response += `\n• **${item.name}**\n` +
                           `  - Estoque atual: ${item.currentStock} unidades\n` +
                           `  - ROP: ${item.reorderPoint} unidades\n` +
                           `  - Pedir: ${item.orderQuantity} unidades (R$ ${this.formatNumber(item.orderCost)})\n` +
                           `  - Justificativa: Estoque abaixo do ponto de reposição. ` +
                           `Com consumo diário de ${item.dailyUsage.toFixed(1)} unidades e lead time de ${item.leadTimeDays} dias, ` +
                           `o ROP foi calculado como ${item.dailyUsage.toFixed(1)} × ${item.leadTimeDays} + ${item.safetyStock} = ${item.reorderPoint}.`;
            });
        } else {
            response += `✅ Todos os itens estão com estoque adequado!`;
        }
        
        return {
            text: response,
            action: 'show-inventory-chart',
            data: { analyses, needsReorder }
        };
    }

    /**
     * Responder perguntas sobre SKU específico
     */
    handleSKUQuery(message) {
        const match = message.match(this.patterns.specific_sku);
        if (!match) return this.handleGeneralQuery(message);
        
        const sku = match[0];
        const inventoryData = this.dataLoader.getInventoryData();
        const item = inventoryData.items.find(i => i.sku === sku);
        
        if (!item) {
            return {
                text: `Desculpe, não encontrei informações sobre o SKU "${sku}".`
            };
        }
        
        const analysis = this.inventoryEngine.analyzeInventoryItem(item);
        
        return {
            text: `📦 **Análise Detalhada: ${item.name}**\n\n` +
                  `**SKU:** ${item.sku}\n` +
                  `**Categoria:** ${item.category}\n` +
                  `**Fornecedor:** ${item.supplier}\n\n` +
                  `📊 **Métricas de Estoque:**\n` +
                  `• Estoque Atual: ${analysis.currentStock} unidades\n` +
                  `• Safety Stock: ${analysis.safetyStock} unidades\n` +
                  `• Ponto de Reposição (ROP): ${analysis.reorderPoint} unidades\n` +
                  `• Dias de Cobertura: ${analysis.daysOfStock} dias\n` +
                  `• Status: ${analysis.stockStatus.label}\n\n` +
                  `📈 **Consumo:**\n` +
                  `• Consumo Médio Diário: ${item.daily_usage_mean} unidades\n` +
                  `• Desvio Padrão: ${item.daily_usage_std_dev} unidades\n` +
                  `• Lead Time: ${item.lead_time_days} dias\n\n` +
                  `💡 **Cálculo do ROP:**\n` +
                  `ROP = consumo_diário × lead_time + safety_stock\n` +
                  `ROP = ${item.daily_usage_mean} × ${item.lead_time_days} + ${analysis.safetyStock}\n` +
                  `ROP = ${analysis.reorderPoint} unidades\n\n` +
                  (analysis.orderQuantity > 0 
                    ? `⚠️ **Recomendação:** Pedir ${analysis.orderQuantity} unidades (R$ ${this.formatNumber(analysis.orderCost)})`
                    : `✅ **Status:** Estoque adequado, não há necessidade de pedido no momento.`),
            action: 'show-sku-details',
            data: { item, analysis }
        };
    }

    /**
     * Responder perguntas gerais
     */
    handleGeneralQuery(message) {
        const responses = [
            {
                trigger: /olá|oi|hey/i,
                response: 'Olá! Como posso ajudá-lo hoje? Posso fornecer análises sobre mercado, custos, estoque ou produtos específicos.'
            },
            {
                trigger: /ajuda|help|o que você faz/i,
                response: 'Sou o assistente LabSync! Posso ajudá-lo com:\n\n' +
                         '• 📊 Análise de mercado e tendências\n' +
                         '• 💰 Previsão de custos (regressão linear)\n' +
                         '• 📦 Cálculo de estoque e reposição (ROP, Safety Stock)\n' +
                         '• 🔍 Consultas sobre SKUs específicos\n' +
                         '• 📈 Simulações "what-if"\n\n' +
                         'Tente perguntar algo como: "Qual a previsão de custos?" ou "Mostre o estoque de SKU-A001"'
            },
            {
                trigger: /obrigad/i,
                response: 'De nada! Estou aqui para ajudar. Se precisar de mais análises, é só perguntar!'
            }
        ];
        
        for (const { trigger, response } of responses) {
            if (trigger.test(message)) {
                return { text: response };
            }
        }
        
        return {
            text: 'Desculpe, não entendi sua pergunta. Posso ajudá-lo com:\n\n' +
                  '• Análise de mercado\n' +
                  '• Previsão de custos\n' +
                  '• Cálculo de estoque e reposição\n' +
                  '• Consultas sobre SKUs específicos\n\n' +
                  'Tente reformular sua pergunta ou clique em uma das ações rápidas.'
        };
    }

    /**
     * Formatar números
     */
    formatNumber(num) {
        return new Intl.NumberFormat('pt-BR', {
            minimumFractionDigits: 2,
            maximumFractionDigits: 2
        }).format(num);
    }
}

// =============== UI CONTROLLER MODULE ===============
/**
 * Controlador da interface do usuário
 */
class UIController {
    constructor(dataLoader, forecastEngine, inventoryEngine, chatBot) {
        // Prevenir múltiplas instâncias
        if (window._uiControllerInstance) {
            console.warn('⚠️ UIController já existe, retornando instância existente');
            return window._uiControllerInstance;
        }
        
        this.dataLoader = dataLoader;
        this.forecastEngine = forecastEngine;
        this.inventoryEngine = inventoryEngine;
        this.chatBot = chatBot;
        this.charts = {};
        this.currentTheme = 'light';
        this.chartsInitialized = false;
        this.isInitializing = false;
        
        window._uiControllerInstance = this;
        this.init();
    }

    async init() {
        // Prevenir inicialização múltipla
        if (this.isInitializing) {
            console.warn('⚠️ Inicialização já em andamento, ignorando...');
            return;
        }
        
        this.isInitializing = true;
        
        // Mostrar loading
        this.showLoading('Carregando dados...');
        
        try {
            // Carregar dados
            await this.dataLoader.loadAll();
            
            // Inicializar componentes
            this.setupEventListeners();
            this.initializeCharts();
            this.updateKPIs();
            this.updateStockAlerts();
            this.updateNextActions();
            
            // Carregar tema salvo
            const savedTheme = localStorage.getItem('labsync-theme');
            if (savedTheme === 'dark') {
                this.toggleTheme();
            }
            
            this.hideLoading();
            console.log('✅ LabSync inicializado com sucesso!');
        } catch (error) {
            console.error('❌ Erro na inicialização:', error);
            this.hideLoading();
            this.showError('Erro ao carregar aplicação: ' + error.message);
            this.isInitializing = false; // Permitir nova tentativa
        }
    }

    setupEventListeners() {
        // Chat
        document.getElementById('sendBtn').addEventListener('click', () => this.sendMessage());
        document.getElementById('chatInput').addEventListener('keypress', (e) => {
            if (e.key === 'Enter') this.sendMessage();
        });
        
        // Tabs
        document.querySelectorAll('.tab-btn').forEach(btn => {
            btn.addEventListener('click', (e) => this.switchTab(e.target.dataset.tab));
        });
        
        // Quick Actions
        document.querySelectorAll('.action-btn').forEach(btn => {
            btn.addEventListener('click', (e) => this.handleQuickAction(e.target.dataset.action));
        });
        
        // Demo Button
        document.getElementById('runDemoBtn').addEventListener('click', () => this.runDemo());
        
        // Theme Toggle
        document.getElementById('themeToggle').addEventListener('click', () => this.toggleTheme());
        
        // Mobile Menu
        const mobileMenuToggle = document.getElementById('mobileMenuToggle');
        const closeMobileSidebar = document.getElementById('closeMobileSidebar');
        const mobileSidebar = document.getElementById('mobileSidebar');
        
        if (mobileMenuToggle) {
            mobileMenuToggle.addEventListener('click', () => this.toggleMobileSidebar());
        }
        
        if (closeMobileSidebar) {
            closeMobileSidebar.addEventListener('click', () => this.toggleMobileSidebar());
        }
        
        // Fechar sidebar ao clicar fora
        if (mobileSidebar) {
            mobileSidebar.addEventListener('click', (e) => {
                if (e.target === mobileSidebar) {
                    this.toggleMobileSidebar();
                }
            });
        }
        
        // Simulation Controls
        const controls = ['growthRate', 'leadTimeFactor', 'costInflation'];
        controls.forEach(id => {
            const input = document.getElementById(id);
            input.addEventListener('input', (e) => {
                document.getElementById(id + 'Value').textContent = e.target.value + '%';
            });
        });
        
        document.getElementById('runSimulation').addEventListener('click', () => this.runSimulation());
        
        // Export Buttons
        document.getElementById('exportPDF').addEventListener('click', () => this.exportPDF());
        document.getElementById('exportCSV').addEventListener('click', () => this.exportCSV());
        
        // Modal
        document.querySelector('.close-modal').addEventListener('click', () => {
            document.getElementById('explanationModal').classList.add('hidden');
        });
        
        // Product Selector
        const selector = document.getElementById('productSelector');
        const products = this.dataLoader.getMarketData().products;
        products.forEach(product => {
            const option = document.createElement('option');
            option.value = product.id;
            option.textContent = product.name;
            selector.appendChild(option);
        });
        selector.addEventListener('change', () => this.updateMarketDetailChart());
    }

    /**
     * Enviar mensagem no chat
     */
    async sendMessage() {
        const input = document.getElementById('chatInput');
        const message = input.value.trim();
        
        if (!message) return;
        
        // Adicionar mensagem do usuário
        this.addChatMessage(message, 'user');
        input.value = '';
        
        // Processar resposta
        try {
            const response = await this.chatBot.processMessage(message);
            
            // Adicionar resposta do bot
            setTimeout(() => {
                this.addChatMessage(response.text, 'bot');
                
                // Executar ação se necessário
                if (response.action) {
                    this.executeAction(response.action, response.data);
                }
            }, 500);
        } catch (error) {
            this.addChatMessage('Desculpe, ocorreu um erro ao processar sua mensagem.', 'bot');
        }
    }

    /**
     * Adicionar mensagem no chat
     */
    addChatMessage(text, sender) {
        const messagesContainer = document.getElementById('chatMessages');
        const messageDiv = document.createElement('div');
        messageDiv.className = `message ${sender}-message`;
        
        const avatar = document.createElement('div');
        avatar.className = 'message-avatar';
        avatar.textContent = sender === 'bot' ? '🤖' : '👤';
        
        const content = document.createElement('div');
        content.className = 'message-content';
        
        // Converter markdown simples
        const formattedText = text
            .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
            .replace(/\n/g, '<br>');
        
        content.innerHTML = formattedText;
        
        messageDiv.appendChild(avatar);
        messageDiv.appendChild(content);
        messagesContainer.appendChild(messageDiv);
        
        // Scroll para baixo
        messagesContainer.scrollTop = messagesContainer.scrollHeight;
    }

    /**
     * Executar ação baseada na resposta do bot
     */
    executeAction(action, data) {
        switch (action) {
            case 'show-market-chart':
                this.switchTab('market');
                break;
            case 'show-costs-chart':
                this.switchTab('costs');
                this.updateCostsChart(data.forecast);
                break;
            case 'show-inventory-chart':
                this.switchTab('inventory');
                this.updateInventoryTab(data.analyses);
                break;
        }
    }

    /**
     * Trocar aba
     */
    switchTab(tabName) {
        // Atualizar botões
        document.querySelectorAll('.tab-btn').forEach(btn => {
            btn.classList.toggle('active', btn.dataset.tab === tabName);
        });
        
        // Atualizar conteúdo
        document.querySelectorAll('.tab-content').forEach(content => {
            content.classList.toggle('active', content.dataset.tabContent === tabName);
        });
        
        // Atualizar gráfico específico se necessário
        if (tabName === 'market') {
            this.updateMarketDetailChart();
        } else if (tabName === 'costs') {
            this.updateCostsChart();
        } else if (tabName === 'inventory') {
            this.updateInventoryChart();
        }
    }

    /**
     * Inicializar gráficos
     */
    initializeCharts() {
        // Garantir que só cria uma vez
        if (this.chartsInitialized) {
            return;
        }
        
        this.createDemandChart();
        this.createCategoryChart();
        this.createForecastChart();
        
        this.chartsInitialized = true;
    }

    /**
     * Criar gráfico de demanda
     */
    createDemandChart() {
        // Destruir gráfico anterior se existir
        if (this.charts.demand) {
            this.charts.demand.destroy();
        }
        
        const ctx = document.getElementById('demandChart').getContext('2d');
        const marketData = this.dataLoader.getMarketData();
        
        const datasets = marketData.products.map((product, index) => {
            const colors = ['#5AC3E5', '#E6925E', '#0D274D'];
            return {
                label: product.name,
                data: product.sales_history.slice(-12).map(h => h.units),
                borderColor: colors[index % colors.length],
                backgroundColor: colors[index % colors.length] + '40',
                tension: 0.4
            };
        });
        
        this.charts.demand = new Chart(ctx, {
            type: 'line',
            data: {
                labels: marketData.products[0].sales_history.slice(-12).map(h => h.month),
                datasets
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                aspectRatio: 2,
                plugins: {
                    legend: {
                        position: 'bottom',
                        labels: {
                            color: '#FFFFFF',
                            font: {
                                size: 12,
                                family: 'Inter'
                            }
                        }
                    },
                    tooltip: {
                        mode: 'index',
                        intersect: false
                    }
                },
                scales: {
                    y: {
                        beginAtZero: true,
                        ticks: {
                            color: '#FFFFFF'
                        },
                        grid: {
                            color: 'rgba(255, 255, 255, 0.1)'
                        }
                    },
                    x: {
                        ticks: {
                            color: '#FFFFFF'
                        },
                        grid: {
                            color: 'rgba(255, 255, 255, 0.1)'
                        }
                    }
                },
                animation: {
                    duration: 0
                }
            }
        });
    }

    /**
     * Criar gráfico de categoria (pizza)
     */
    createCategoryChart() {
        // Destruir gráfico anterior se existir
        if (this.charts.category) {
            this.charts.category.destroy();
        }
        
        const ctx = document.getElementById('categoryChart').getContext('2d');
        const marketData = this.dataLoader.getMarketData();
        
        const categoryTotals = {};
        marketData.products.forEach(product => {
            const latest = product.sales_history.slice(-1)[0];
            categoryTotals[product.category] = (categoryTotals[product.category] || 0) + latest.revenue;
        });
        
        this.charts.category = new Chart(ctx, {
            type: 'doughnut',
            data: {
                labels: Object.keys(categoryTotals),
                datasets: [{
                    data: Object.values(categoryTotals),
                    backgroundColor: ['#5AC3E5', '#E6925E', '#0f728c', '#259bbb']
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                aspectRatio: 1,
                plugins: {
                    legend: {
                        position: 'bottom',
                        labels: {
                            color: '#FFFFFF',
                            font: {
                                size: 12,
                                family: 'Inter'
                            }
                        }
                    }
                },
                animation: {
                    duration: 0
                }
            }
        });
    }

    /**
     * Criar gráfico de previsão
     */
    createForecastChart() {
        // Destruir gráfico anterior se existir
        if (this.charts.forecast) {
            this.charts.forecast.destroy();
        }
        
        const ctx = document.getElementById('forecastChart').getContext('2d');
        const marketData = this.dataLoader.getMarketData();
        
        // Pegar dados históricos do primeiro produto
        const product = marketData.products[0];
        const historicalData = product.sales_history.slice(-12);
        
        // Gerar previsão
        const forecast = this.forecastEngine.forecastSales(historicalData, 3);
        
        const historicalLabels = historicalData.map(h => h.month);
        const forecastLabels = forecast.predictions.map((_, i) => `Mês +${i + 1}`);
        
        this.charts.forecast = new Chart(ctx, {
            type: 'line',
            data: {
                labels: [...historicalLabels, ...forecastLabels],
                datasets: [
                    {
                        label: 'Histórico',
                        data: [...historicalData.map(h => h.units), ...Array(3).fill(null)],
                        borderColor: '#5AC3E5',
                        backgroundColor: '#5AC3E540'
                    },
                    {
                        label: 'Previsão',
                        data: [...Array(12).fill(null), ...forecast.predictions.map(p => p.predicted)],
                        borderColor: '#E6925E',
                        backgroundColor: '#E6925E40',
                        borderDash: [5, 5]
                    }
                ]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                aspectRatio: 3,
                plugins: {
                    legend: {
                        position: 'bottom',
                        labels: {
                            color: '#FFFFFF',
                            font: {
                                size: 12,
                                family: 'Inter'
                            }
                        }
                    }
                },
                scales: {
                    y: {
                        beginAtZero: true,
                        ticks: {
                            color: '#FFFFFF'
                        },
                        grid: {
                            color: 'rgba(255, 255, 255, 0.1)'
                        }
                    },
                    x: {
                        ticks: {
                            color: '#FFFFFF'
                        },
                        grid: {
                            color: 'rgba(255, 255, 255, 0.1)'
                        }
                    }
                },
                animation: {
                    duration: 0
                }
            }
        });
    }

    /**
     * Atualizar gráfico de detalhe de mercado
     */
    updateMarketDetailChart() {
        const selector = document.getElementById('productSelector');
        const selectedId = selector.value;
        const marketData = this.dataLoader.getMarketData();
        
        let data;
        if (selectedId === 'all') {
            // Agregar todos os produtos
            data = marketData.products[0].sales_history.map((_, index) => {
                return {
                    month: marketData.products[0].sales_history[index].month,
                    revenue: marketData.products.reduce((sum, p) => sum + p.sales_history[index].revenue, 0)
                };
            });
        } else {
            const product = marketData.products.find(p => p.id === selectedId);
            data = product.sales_history;
        }
        
        if (this.charts.marketDetail) {
            this.charts.marketDetail.destroy();
        }
        
        const ctx = document.getElementById('marketDetailChart').getContext('2d');
        this.charts.marketDetail = new Chart(ctx, {
            type: 'bar',
            data: {
                labels: data.map(d => d.month),
                datasets: [{
                    label: 'Receita (R$)',
                    data: data.map(d => d.revenue),
                    backgroundColor: '#5AC3E5'
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        display: false
                    }
                },
                scales: {
                    y: {
                        beginAtZero: true,
                        ticks: {
                            color: '#FFFFFF'
                        },
                        grid: {
                            color: 'rgba(255, 255, 255, 0.1)'
                        }
                    },
                    x: {
                        ticks: {
                            color: '#FFFFFF'
                        },
                        grid: {
                            color: 'rgba(255, 255, 255, 0.1)'
                        }
                    }
                }
            }
        });
        
        // Atualizar insights
        this.updateMarketInsights(data);
    }

    /**
     * Atualizar insights de mercado
     */
    updateMarketInsights(data) {
        const container = document.getElementById('marketInsights');
        const totalRevenue = data.reduce((sum, d) => sum + d.revenue, 0);
        const avgRevenue = totalRevenue / data.length;
        const lastRevenue = data[data.length - 1].revenue;
        const growth = ((lastRevenue - data[0].revenue) / data[0].revenue * 100).toFixed(1);
        
        container.innerHTML = `
            <div class="insight-item">
                <span class="insight-label">Receita Total do Período</span>
                <span class="insight-value">R$ ${this.formatNumber(totalRevenue)}</span>
            </div>
            <div class="insight-item">
                <span class="insight-label">Receita Média Mensal</span>
                <span class="insight-value">R$ ${this.formatNumber(avgRevenue)}</span>
            </div>
            <div class="insight-item">
                <span class="insight-label">Crescimento no Período</span>
                <span class="insight-value" style="color: ${growth > 0 ? '#48bb78' : '#f56565'}">${growth}%</span>
            </div>
        `;
    }

    /**
     * Atualizar gráfico de custos
     */
    updateCostsChart(forecastData) {
        const costsData = this.dataLoader.getCostsData();
        const forecast = forecastData || this.forecastEngine.forecastCosts(costsData.monthly_costs, 3);
        
        if (this.charts.costs) {
            this.charts.costs.destroy();
        }
        
        const ctx = document.getElementById('costsChart').getContext('2d');
        const historicalLabels = costsData.monthly_costs.map(c => c.month);
        const forecastLabels = forecast.predictions.map((_, i) => `Mês +${i + 1}`);
        
        this.charts.costs = new Chart(ctx, {
            type: 'line',
            data: {
                labels: [...historicalLabels, ...forecastLabels],
                datasets: [
                    {
                        label: 'Custos Históricos',
                        data: [...costsData.monthly_costs.map(c => c.total), ...Array(3).fill(null)],
                        borderColor: '#5AC3E5',
                        backgroundColor: '#5AC3E540',
                        tension: 0.4
                    },
                    {
                        label: 'Previsão',
                        data: [...Array(costsData.monthly_costs.length).fill(null), ...forecast.predictions.map(p => p.predicted)],
                        borderColor: '#E6925E',
                        backgroundColor: '#E6925E40',
                        borderDash: [5, 5],
                        tension: 0.4
                    },
                    {
                        label: 'Intervalo Superior',
                        data: [...Array(costsData.monthly_costs.length).fill(null), ...forecast.predictions.map(p => p.upper)],
                        borderColor: '#ff914d',
                        borderDash: [2, 2],
                        fill: false,
                        pointRadius: 0
                    },
                    {
                        label: 'Intervalo Inferior',
                        data: [...Array(costsData.monthly_costs.length).fill(null), ...forecast.predictions.map(p => p.lower)],
                        borderColor: '#ff914d',
                        borderDash: [2, 2],
                        fill: false,
                        pointRadius: 0
                    }
                ]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        position: 'bottom',
                        labels: {
                            color: '#FFFFFF',
                            font: {
                                size: 12,
                                family: 'Inter'
                            }
                        }
                    }
                },
                scales: {
                    y: {
                        beginAtZero: false,
                        ticks: {
                            color: '#FFFFFF'
                        },
                        grid: {
                            color: 'rgba(255, 255, 255, 0.1)'
                        }
                    },
                    x: {
                        ticks: {
                            color: '#FFFFFF'
                        },
                        grid: {
                            color: 'rgba(255, 255, 255, 0.1)'
                        }
                    }
                }
            }
        });
        
        // Atualizar painel de previsão
        this.updateCostsPrediction(forecast);
    }

    /**
     * Atualizar painel de previsão de custos
     */
    updateCostsPrediction(forecast) {
        const container = document.getElementById('costsPrediction');
        const totalPredicted = forecast.predictions.reduce((sum, p) => sum + p.predicted, 0);
        const avgPredicted = totalPredicted / forecast.predictions.length;
        
        container.innerHTML = `
            <div class="prediction-item">
                <span class="prediction-label">Custo Total Previsto (3 meses)</span>
                <span class="prediction-value">R$ ${this.formatNumber(totalPredicted)}</span>
            </div>
            <div class="prediction-item">
                <span class="prediction-label">Custo Médio Mensal</span>
                <span class="prediction-value">R$ ${this.formatNumber(avgPredicted)}</span>
            </div>
            <div class="prediction-item">
                <span class="prediction-label">Confiabilidade do Modelo (R²)</span>
                <span class="prediction-value">${(forecast.model.r2 * 100).toFixed(1)}%</span>
            </div>
            <div class="prediction-item">
                <span class="prediction-label">Fórmula</span>
                <span class="prediction-value" style="font-size: 0.9rem;">
                    y = ${forecast.model.intercept.toFixed(2)} + ${forecast.model.slope.toFixed(2)}x
                </span>
            </div>
        `;
    }

    /**
     * Atualizar gráfico de inventário
     */
    updateInventoryChart() {
        const inventoryData = this.dataLoader.getInventoryData();
        const analyses = this.inventoryEngine.analyzeAllInventory(inventoryData);
        
        if (this.charts.inventory) {
            this.charts.inventory.destroy();
        }
        
        const ctx = document.getElementById('inventoryChart').getContext('2d');
        
        this.charts.inventory = new Chart(ctx, {
            type: 'bar',
            data: {
                labels: analyses.map(a => a.sku),
                datasets: [
                    {
                        label: 'Estoque Atual',
                        data: analyses.map(a => a.currentStock),
                        backgroundColor: '#5AC3E5'
                    },
                    {
                        label: 'Ponto de Reposição',
                        data: analyses.map(a => a.reorderPoint),
                        backgroundColor: '#E6925E'
                    },
                    {
                        label: 'Safety Stock',
                        data: analyses.map(a => a.safetyStock),
                        backgroundColor: '#0f728c'
                    }
                ]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        position: 'bottom',
                        labels: {
                            color: '#FFFFFF',
                            font: {
                                size: 12,
                                family: 'Inter'
                            }
                        }
                    }
                },
                scales: {
                    y: {
                        beginAtZero: true,
                        ticks: {
                            color: '#FFFFFF'
                        },
                        grid: {
                            color: 'rgba(255, 255, 255, 0.1)'
                        }
                    },
                    x: {
                        ticks: {
                            color: '#FFFFFF'
                        },
                        grid: {
                            color: 'rgba(255, 255, 255, 0.1)'
                        }
                    }
                }
            }
        });
        
        this.updateInventoryTab(analyses);
    }

    /**
     * Atualizar tab de inventário com recomendações
     */
    updateInventoryTab(analyses) {
        const container = document.getElementById('reorderRecommendations');
        const needsReorder = analyses.filter(a => a.orderQuantity > 0);
        
        if (needsReorder.length === 0) {
            container.innerHTML = '<div class="alert-item success">✅ Todos os itens com estoque adequado!</div>';
            return;
        }
        
        container.innerHTML = needsReorder.map(item => `
            <div class="recommendation-item">
                <div class="recommendation-header">
                    <span class="recommendation-sku">${item.sku} - ${item.name}</span>
                    <span class="recommendation-badge ${item.stockStatus.priority}">${item.stockStatus.label.toUpperCase()}</span>
                </div>
                <div class="recommendation-details">
                    <strong>Estoque:</strong> ${item.currentStock} unidades (${item.daysOfStock} dias de cobertura)<br>
                    <strong>ROP:</strong> ${item.reorderPoint} | <strong>Safety Stock:</strong> ${item.safetyStock}<br>
                    <strong>Recomendar pedido:</strong> ${item.orderQuantity} unidades<br>
                    <strong>Custo estimado:</strong> R$ ${this.formatNumber(item.orderCost)}<br>
                    <strong>Lead Time:</strong> ${item.leadTimeDays} dias
                </div>
            </div>
        `).join('');
    }

    /**
     * Atualizar KPIs
     */
    updateKPIs() {
        const marketData = this.dataLoader.getMarketData();
        const costsData = this.dataLoader.getCostsData();
        
        // Calcular métricas do último mês e mês anterior
        const latestRevenue = marketData.products.reduce((sum, p) => {
            return sum + p.sales_history[p.sales_history.length - 1].revenue;
        }, 0);
        
        const previousRevenue = marketData.products.reduce((sum, p) => {
            return sum + p.sales_history[p.sales_history.length - 2].revenue;
        }, 0);
        
        const latestCosts = costsData.monthly_costs[costsData.monthly_costs.length - 1].total;
        const previousCosts = costsData.monthly_costs[costsData.monthly_costs.length - 2].total;
        
        const margin = ((latestRevenue - latestCosts) / latestRevenue * 100);
        const previousMargin = ((previousRevenue - previousCosts) / previousRevenue * 100);
        
        const revenueTrend = ((latestRevenue - previousRevenue) / previousRevenue * 100).toFixed(1);
        const costsTrend = ((latestCosts - previousCosts) / previousCosts * 100).toFixed(1);
        const marginTrend = (margin - previousMargin).toFixed(1);
        
        document.getElementById('monthlyRevenue').textContent = 'R$ ' + this.formatNumber(latestRevenue);
        document.getElementById('monthlyCosts').textContent = 'R$ ' + this.formatNumber(latestCosts);
        document.getElementById('profitMargin').textContent = margin.toFixed(1) + '%';
        
        document.getElementById('revenueTrend').textContent = `${revenueTrend > 0 ? '↑' : '↓'} ${Math.abs(revenueTrend)}%`;
        document.getElementById('costsTrend').textContent = `${costsTrend > 0 ? '↑' : '↓'} ${Math.abs(costsTrend)}%`;
        document.getElementById('marginTrend').textContent = `${marginTrend > 0 ? '↑' : '↓'} ${Math.abs(marginTrend)}%`;
        
        document.getElementById('revenueTrend').className = `kpi-trend ${revenueTrend > 0 ? 'positive' : 'negative'}`;
        document.getElementById('costsTrend').className = `kpi-trend ${costsTrend < 0 ? 'positive' : 'negative'}`;
        document.getElementById('marginTrend').className = `kpi-trend ${marginTrend > 0 ? 'positive' : 'negative'}`;
    }

    /**
     * Atualizar alertas de estoque
     */
    updateStockAlerts() {
        const inventoryData = this.dataLoader.getInventoryData();
        const analyses = this.inventoryEngine.analyzeAllInventory(inventoryData);
        const alerts = analyses.filter(a => a.stockStatus.level === 'critical' || a.stockStatus.level === 'low');
        
        const container = document.getElementById('stockAlerts');
        
        if (alerts.length === 0) {
            container.innerHTML = '<div class="alert-item success">✅ Sem alertas críticos</div>';
            return;
        }
        
        container.innerHTML = alerts.slice(0, 5).map(alert => {
            const alertClass = alert.stockStatus.level === 'critical' ? 'danger' : 'warning';
            const icon = alert.stockStatus.level === 'critical' ? '🚨' : '⚠️';
            return `
                <div class="alert-item ${alertClass}">
                    ${icon} <strong>${alert.sku}:</strong> ${alert.daysOfStock} dias restantes
                </div>
            `;
        }).join('');
    }

    /**
     * Atualizar próximas ações
     */
    updateNextActions() {
        const inventoryData = this.dataLoader.getInventoryData();
        const analyses = this.inventoryEngine.analyzeAllInventory(inventoryData);
        const needsReorder = analyses.filter(a => a.orderQuantity > 0);
        
        const container = document.getElementById('nextActions');
        const actions = [];
        
        if (needsReorder.length > 0) {
            actions.push({
                icon: '📦',
                text: `Processar ${needsReorder.length} pedido(s) de reposição`
            });
        }
        
        actions.push(
            { icon: '📊', text: 'Revisar análise de mercado semanal' },
            { icon: '💰', text: 'Aprovar orçamento do próximo trimestre' }
        );
        
        container.innerHTML = actions.map(action => `
            <div class="action-item">
                <span class="action-icon">${action.icon}</span>
                <span>${action.text}</span>
            </div>
        `).join('');
    }

    /**
     * Tratar ações rápidas
     */
    handleQuickAction(action) {
        switch (action) {
            case 'market-analysis':
                this.sendMessageProgrammatically('Mostre a análise de mercado');
                break;
            case 'cost-forecast':
                this.sendMessageProgrammatically('Qual a previsão de custos?');
                break;
            case 'inventory-calc':
                this.sendMessageProgrammatically('Calcule o estoque e reposição');
                break;
            case 'risk-heatmap':
                this.showRiskHeatmap();
                break;
        }
    }

    /**
     * Enviar mensagem programaticamente
     */
    async sendMessageProgrammatically(message) {
        document.getElementById('chatInput').value = message;
        await this.sendMessage();
    }

    /**
     * Mostrar mapa de risco
     */
    showRiskHeatmap() {
        const inventoryData = this.dataLoader.getInventoryData();
        const analyses = this.inventoryEngine.analyzeAllInventory(inventoryData);
        const heatmap = this.inventoryEngine.generateRiskHeatmap(analyses);
        
        let html = '<h3>🔥 Mapa de Risco de Estoque</h3><br>';
        html += '<div style="display: flex; flex-direction: column; gap: 8px;">';
        
        heatmap.forEach(item => {
            const color = item.riskScore > 60 ? '#fee2e2' : item.riskScore > 30 ? '#fef3c7' : '#d1fae5';
            const textColor = item.riskScore > 60 ? '#991b1b' : item.riskScore > 30 ? '#92400e' : '#065f46';
            
            html += `
                <div style="padding: 12px; background: ${color}; color: ${textColor}; border-radius: 8px; border-left: 4px solid ${textColor};">
                    <strong>${item.sku}</strong> - ${item.name}<br>
                    <strong>Score de Risco:</strong> ${item.riskScore}/100 | <strong>Status:</strong> ${item.status.label}
                </div>
            `;
        });
        
        html += '</div>';
        
        document.getElementById('explanationContent').innerHTML = html;
        document.getElementById('explanationModal').classList.remove('hidden');
    }

    /**
     * Executar simulação
     */
    runSimulation() {
        const growthRate = parseFloat(document.getElementById('growthRate').value) / 100;
        const leadTimeFactor = parseFloat(document.getElementById('leadTimeFactor').value) / 100;
        const costInflation = parseFloat(document.getElementById('costInflation').value) / 100;
        
        this.showLoading('Executando simulação...');
        
        setTimeout(() => {
            // Simular impacto no caixa
            const costsData = this.dataLoader.getCostsData();
            const marketData = this.dataLoader.getMarketData();
            
            const lastCost = costsData.monthly_costs[costsData.monthly_costs.length - 1].total;
            const lastRevenue = marketData.products.reduce((sum, p) => {
                return sum + p.sales_history[p.sales_history.length - 1].revenue;
            }, 0);
            
            const months = 6;
            const projectedCosts = [];
            const projectedRevenue = [];
            const projectedCashFlow = [];
            
            for (let i = 1; i <= months; i++) {
                const newCost = lastCost * Math.pow(1 + costInflation, i);
                const newRevenue = lastRevenue * Math.pow(1 + growthRate, i);
                
                projectedCosts.push(newCost);
                projectedRevenue.push(newRevenue);
                projectedCashFlow.push(newRevenue - newCost);
            }
            
            // Atualizar gráfico
            if (this.charts.simulation) {
                this.charts.simulation.destroy();
            }
            
            const ctx = document.getElementById('simulationChart').getContext('2d');
            this.charts.simulation = new Chart(ctx, {
                type: 'line',
                data: {
                    labels: Array.from({length: months}, (_, i) => `Mês ${i + 1}`),
                    datasets: [
                        {
                            label: 'Receita Projetada',
                            data: projectedRevenue,
                            borderColor: '#5AC3E5',
                            backgroundColor: '#5AC3E540',
                            tension: 0.4
                        },
                        {
                            label: 'Custos Projetados',
                            data: projectedCosts,
                            borderColor: '#E6925E',
                            backgroundColor: '#E6925E40',
                            tension: 0.4
                        },
                        {
                            label: 'Fluxo de Caixa',
                            data: projectedCashFlow,
                            borderColor: '#259bbb',
                            backgroundColor: '#259bbb40',
                            tension: 0.4
                        }
                    ]
                },
                options: {
                    responsive: true,
                    maintainAspectRatio: false,
                    plugins: {
                        legend: {
                            position: 'bottom',
                            labels: {
                                color: '#FFFFFF',
                                font: {
                                    size: 12,
                                    family: 'Inter'
                                }
                            }
                        }
                    },
                    scales: {
                        y: {
                            beginAtZero: false,
                            ticks: {
                                color: '#FFFFFF'
                            },
                            grid: {
                                color: 'rgba(255, 255, 255, 0.1)'
                            }
                        },
                        x: {
                            ticks: {
                                color: '#FFFFFF'
                            },
                            grid: {
                                color: 'rgba(255, 255, 255, 0.1)'
                            }
                        }
                    }
                }
            });
            
            // Atualizar resultados
            const totalCashFlow = projectedCashFlow.reduce((a, b) => a + b, 0);
            const avgMargin = (projectedRevenue.reduce((a, b) => a + b, 0) - projectedCosts.reduce((a, b) => a + b, 0)) / 
                             projectedRevenue.reduce((a, b) => a + b, 0) * 100;
            
            document.getElementById('simulationResults').innerHTML = `
                <div class="prediction-item">
                    <span class="prediction-label">Fluxo de Caixa Projetado (6 meses)</span>
                    <span class="prediction-value" style="color: ${totalCashFlow > 0 ? '#48bb78' : '#f56565'}">
                        R$ ${this.formatNumber(totalCashFlow)}
                    </span>
                </div>
                <div class="prediction-item">
                    <span class="prediction-label">Margem Média Projetada</span>
                    <span class="prediction-value">${avgMargin.toFixed(1)}%</span>
                </div>
                <div class="prediction-item">
                    <span class="prediction-label">Parâmetros Utilizados</span>
                    <span class="prediction-value" style="font-size: 0.875rem;">
                        Crescimento: ${(growthRate * 100).toFixed(1)}% | 
                        Lead Time: ${(leadTimeFactor * 100).toFixed(0)}% | 
                        Inflação: ${(costInflation * 100).toFixed(1)}%
                    </span>
                </div>
            `;
            
            this.hideLoading();
            
            this.addChatMessage(
                `✅ Simulação concluída!\n\n` +
                `Com os parâmetros definidos, o fluxo de caixa projetado para os próximos 6 meses é de **R$ ${this.formatNumber(totalCashFlow)}**, ` +
                `com margem média de **${avgMargin.toFixed(1)}%**. ` +
                `${totalCashFlow > 0 ? 'O cenário é positivo!' : 'Atenção: cenário negativo, considere ajustes.'}`,
                'bot'
            );
        }, 1500);
    }

    /**
     * Exportar PDF
     */
    exportPDF() {
        window.print();
    }

    /**
     * Exportar CSV
     */
    exportCSV() {
        const inventoryData = this.dataLoader.getInventoryData();
        const analyses = this.inventoryEngine.analyzeAllInventory(inventoryData);
        
        let csv = 'SKU,Nome,Estoque Atual,Safety Stock,ROP,Status,Dias Cobertura,Qtd Pedido,Custo Pedido\n';
        
        analyses.forEach(item => {
            csv += `${item.sku},"${item.name}",${item.currentStock},${item.safetyStock},${item.reorderPoint},` +
                   `"${item.stockStatus.label}",${item.daysOfStock},${item.orderQuantity},${item.orderCost.toFixed(2)}\n`;
        });
        
        const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
        const link = document.createElement('a');
        const url = URL.createObjectURL(blob);
        link.setAttribute('href', url);
        link.setAttribute('download', 'labsync_inventory_report.csv');
        link.style.visibility = 'hidden';
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        
        this.addChatMessage('✅ Relatório CSV exportado com sucesso!', 'bot');
    }

    /**
     * Alternar tema
     */
    toggleTheme() {
        this.currentTheme = this.currentTheme === 'light' ? 'dark' : 'light';
        document.body.classList.toggle('dark-mode');
        localStorage.setItem('labsync-theme', this.currentTheme);
        
        // Recriar gráficos para aplicar novo tema
        Object.values(this.charts).forEach(chart => {
            if (chart) chart.destroy();
        });
        this.initializeCharts();
    }

    /**
     * Executar demo automática
     */
    async runDemo() {
        this.addChatMessage('▶️ Iniciando demonstração automática...', 'bot');
        
        const steps = [
            { delay: 1000, message: 'Carregando dados de mercado...', action: () => this.switchTab('market') },
            { delay: 2000, message: 'Analisando tendências de vendas e demanda...', action: null },
            { delay: 2500, message: 'Qual a previsão de custos?', user: true },
            { delay: 1000, action: () => this.switchTab('costs') },
            { delay: 3000, message: 'Calculando estoque e reposição...', action: null },
            { delay: 1500, message: 'Calcule o estoque e reposição', user: true },
            { delay: 2000, action: () => this.switchTab('inventory') },
            { delay: 3000, message: '✅ Análise completa! Recomendações geradas.', action: null },
            { delay: 1500, message: 'Você pode exportar o relatório ou fazer uma simulação What-If.', action: null }
        ];
        
        for (const step of steps) {
            await new Promise(resolve => setTimeout(resolve, step.delay));
            
            if (step.message) {
                if (step.user) {
                    document.getElementById('chatInput').value = step.message;
                    await this.sendMessage();
                } else {
                    this.addChatMessage(step.message, 'bot');
                }
            }
            
            if (step.action) {
                step.action();
            }
        }
    }

    /**
     * Mostrar loading
     */
    showLoading(text = 'Carregando...') {
        document.getElementById('loadingText').textContent = text;
        document.getElementById('loadingOverlay').classList.remove('hidden');
    }

    /**
     * Esconder loading
     */
    hideLoading() {
        document.getElementById('loadingOverlay').classList.add('hidden');
    }

    /**
     * Mostrar erro
     */
    showError(message) {
        alert('Erro: ' + message);
    }

    /**
     * Toggle mobile sidebar
     */
    toggleMobileSidebar() {
        const sidebar = document.getElementById('mobileSidebar');
        const sidebarBody = document.getElementById('mobileSidebarBody');
        
        if (sidebar.classList.contains('active')) {
            sidebar.classList.remove('active');
        } else {
            // Clonar conteúdo dos painéis laterais
            const leftPanel = document.getElementById('leftPanel');
            const rightPanel = document.getElementById('rightPanel');
            
            sidebarBody.innerHTML = '';
            
            if (leftPanel) {
                const leftClone = leftPanel.cloneNode(true);
                leftClone.id = 'leftPanelClone';
                sidebarBody.appendChild(leftClone);
                
                // Re-adicionar event listeners no clone
                leftClone.querySelector('#sendBtn').addEventListener('click', () => {
                    this.sendMessage();
                    this.toggleMobileSidebar();
                });
                
                leftClone.querySelector('#chatInput').addEventListener('keypress', (e) => {
                    if (e.key === 'Enter') {
                        this.sendMessage();
                        this.toggleMobileSidebar();
                    }
                });
                
                leftClone.querySelectorAll('.action-btn').forEach(btn => {
                    btn.addEventListener('click', (e) => {
                        this.handleQuickAction(e.target.dataset.action);
                        this.toggleMobileSidebar();
                    });
                });
                
                leftClone.querySelector('#runDemoBtn').addEventListener('click', () => {
                    this.runDemo();
                    this.toggleMobileSidebar();
                });
            }
            
            if (rightPanel) {
                const rightClone = rightPanel.cloneNode(true);
                rightClone.id = 'rightPanelClone';
                sidebarBody.appendChild(rightClone);
            }
            
            sidebar.classList.add('active');
        }
    }

    /**
     * Formatar número
     */
    formatNumber(num) {
        return new Intl.NumberFormat('pt-BR', {
            minimumFractionDigits: 2,
            maximumFractionDigits: 2
        }).format(num);
    }
}

// =============== INICIALIZAÇÃO ===============
/**
 * Inicializar aplicação quando o DOM estiver pronto
 */
let labSyncInitialized = false;

document.addEventListener('DOMContentLoaded', () => {
    // Garantir que só inicializa UMA vez
    if (labSyncInitialized) {
        console.warn('⚠️ LabSync já foi inicializado, ignorando...');
        return;
    }
    
    labSyncInitialized = true;
    console.log('🚀 Iniciando LabSync pela primeira vez...');
    
    try {
        const dataLoader = new DataLoader();
        const forecastEngine = new ForecastEngine();
        const inventoryEngine = new InventoryEngine(0.95);
        const chatBot = new ChatBot(dataLoader, forecastEngine, inventoryEngine);
        const uiController = new UIController(dataLoader, forecastEngine, inventoryEngine, chatBot);
        
        // Expor globalmente para debug
        window.LabSync = {
            dataLoader,
            forecastEngine,
            inventoryEngine,
            chatBot,
            uiController
        };
    } catch (error) {
        console.error('❌ Erro ao inicializar LabSync:', error);
        alert('Erro ao carregar aplicação: ' + error.message);
        labSyncInitialized = false; // Permitir tentar novamente em caso de erro
    }
});

