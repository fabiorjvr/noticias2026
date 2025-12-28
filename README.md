# Fabio_BOT • Painel WhatsApp de Finanças – Guia Completo

Este projeto integra três camadas para monitorar e operar bots de WhatsApp em múltiplos grupos, com visual moderno e métricas em tempo real:

- Backend: FastAPI servindo o dashboard e as APIs financeiras (BTC, B3, RSS, gráficos)
- Bot: Cliente WhatsApp que responde aos comandos e registra métricas detalhadas por grupo
- Frontend: Vite + React + Tailwind, 4 colunas simulando grupos, feed estilo WhatsApp e controles por grupo

## Requisitos
- Windows 10/11
- Python 3.10+ (recomendado 3.11)
- Node.js 18+
- Git instalado e autenticado no GitHub (PAT ou GitHub Desktop)

## Estrutura de Pastas
- noticias/app/fastapi_server.py → Backend FastAPI + Dashboard HTML
- noticias/wpp-bot/index.js → Bot WhatsApp e persistência de monitoramento
- FRONT END/ → Front-end moderno com Vite + React
- noticias/outputs/ → Persistência (monitor.json, allowed_groups.json, group_names.json, commands.json, imagens)

## Instalação Rápida
1. Backend (FastAPI)
   - Abra um terminal na pasta: `c:\Users\FABIO\Desktop\PROJETOS\NOTICIAS\noticias`
   - Instale dependências Python (exemplos):
     ```bash
     pip install fastapi uvicorn httpx yfinance feedparser matplotlib pandas
     ```
   - Inicie o servidor:
     ```bash
     python -m uvicorn app.fastapi_server:app --host 127.0.0.1 --port 8000
     ```
   - Verifique:
     - Dashboard: http://127.0.0.1:8000/dashboard
     - Health: http://127.0.0.1:8000/health

2. Bot (WhatsApp)
   - Abra outro terminal em: `c:\Users\FABIO\Desktop\PROJETOS\NOTICIAS\noticias\wpp-bot`
   - Inicie:
     ```bash
     node index.js
     ```
   - O bot entra em “inChat”, registra eventos e escreve no `noticias/outputs/monitor.json`
   - Comandos no grupo (exemplos):
     - `atualiza ai` → dispara blocos de mercado
     - `.btc` → dispara bloco de Bitcoin + gráfico 5 anos
     - `permitir aqui` / `bloquear aqui` (apenas admin) → gerencia grupos permitidos

3. Frontend (Vite + React)
   - Terminal em: `c:\Users\FABIO\Desktop\PROJETOS\NOTICIAS\FRONT END`
   - Instale e rode:
     ```bash
     npm install
     npm run dev
     ```
   - Acesse: http://localhost:3000/

## Como Funciona a Integração
- Bot escreve métricas e eventos por grupo em `noticias/outputs/monitor.json`:
  - events: lista com { group_id, type, body, at, author }
  - groups[gid]: { count, latencies[], errors, comandos{atualiza, btc, bot, ponto}, triggers[] , last }
- Backend expõe endpoints para o front:
  - `GET /dashboard/groups` → até 4 grupos (união de permitidos + vistos em monitor), ordenados por atividade
  - `GET /dashboard/monitor` → estado completo das métricas e feed
  - `POST /dashboard/command?type=send|allow|block|setName&group_id=...&text=...` → fila de comandos
- Front consome esses endpoints a cada 3s, renderizando:
  - 4 colunas estilo WhatsApp (2 grupos ativos + 2 slots disponíveis)
  - Feed com balões: RECEBIDA (esquerda, mostra número) e BOT/RESPONDIDA (direita)
  - Métricas por grupo: Latência média, Processado, Taxa de sucesso, Sentimento, Uptime, Erros, Comandos
  - Controles por grupo: Permitir, Bloquear, Salvar nome, Enviar comando

## Operando o Grupo “Teste”
1. Com o bot ligado, mande no grupo “Teste”: `atualiza ai`
2. Em até 3s, o grupo aparece no front (mesmo que não esteja na lista de permitidos)
3. Opcional: clique “Permitir” para habilitar o grupo no filtro do bot
4. Edite o “Nome do grupo” e clique “Salvar nome”
5. Use o campo de comando para enviar `.btc` ou `atualiza ai` direto do front
6. Veja o feed e métricas atualizando em tempo real; a linha “Quem pediu ‘atualiza ai’” lista os números

## Painel Moderno (Detalhes)
- Paleta: verde clássico (#25D366), verdes escuros e cinzas profundos (modo noturno)
- Layout: 4 colunas com avatar e identificação, feed rolante, última mensagem em balão, métricas em cards
- Atualização: polling a cada 3s (pode evoluir para SSE)
- Segurança: CORS liberado no backend para o Vite consumir sem bloqueios

## Integração Gemini (PT-BR)
- Front usa `.env.local` com `GEMINI_API_KEY`
- Persona “Assistente de Operações do Fabio_BOT” (respostas em português, sem inventar dados)
- Exibe “AI Operations Insights” com base nas métricas carregadas

## Troubleshooting
- Front não mostra grupo:
  - Envie qualquer mensagem no grupo (ex.: “atualiza ai”) para aparecer em `/dashboard/monitor`
  - Verifique `monitor.json` e se o backend está servindo `GET /dashboard/groups`
- Erro de CORS:
  - Backend usa `CORSMiddleware(allow_origins=["*"], ...)`
- “Invalid hook call” no front:
  - Não usar import maps para React quando Vite já bundleia via node_modules (corrigido)
- BTC divergente:
  - Bot valida yfinance com CoinGecko para períodos longos; usa fallback quando há diferença >10pp

## Comandos Úteis
- Bot: permitir/bloquear pelo WhatsApp (apenas admin: `permitir aqui`, `bloquear aqui`)
- Dashboard: permitir/bloquear/salvar nome/enviar comando pelo front (via `POST /dashboard/command`)
- Backend: `python -m uvicorn app.fastapi_server:app --host 127.0.0.1 --port 8000`
- Front: `npm run dev` (porta 3000)

## Publicação no GitHub
1. Inicializar repositório local (na raiz `c:\Users\FABIO\Desktop\PROJETOS\NOTICIAS`):
   ```bash
   git init
   git add .
   git commit -m "Fabio_BOT: backend FastAPI + bot WhatsApp + frontend Vite React (dashboard 4 colunas)"
   ```
2. Configurar remoto e subir para `https://github.com/fabiorjvr/noticias2026`:
   ```bash
   git branch -M main
   git remote add origin https://github.com/fabiorjvr/noticias2026.git
   git push -u origin main
   ```
   - Se pedir credenciais, use PAT (Token de Acesso Pessoal) do GitHub com permissão `repo`
   - Alternativamente use GitHub Desktop para autenticar e publicar

## Roadmap de Refinos (Opcional)
- Placeholder estilizado nas colunas vazias e acentos #25D366 puros
- SSE/WebSocket para atualizações em tempo real sem polling
- Métricas adicionais: uptime rolling, taxa de erro por bloco M2..M6, heatmap de latência
- Exportação CSV/JSON das métricas e eventos por grupo

---

Com isso, o Fabio_BOT opera em múltiplos grupos com visual moderno, dados confiáveis e integração completa front ↔ backend ↔ bot, tudo em português do Brasil.

## 🎯 Objetivo
Testar e validar todas as APIs gratuitas de:
- 📰 Notícias (Brasil, EUA, IA)
- 💰 Cryptocurrency
- 📊 Finance
- 💵 Currency Exchange

Antes de integrar no projeto principal **ATLAS Intelligence System**.

---

## 🔑 APIs que Vamos Testar

### **NOTÍCIAS**

#### 1. NewsData.io (Seu Atual)
- **Key:** `pub_ada40c367b8b4113b377b5b18e79ec5d`
- **Limite:** 200 requests/dia
- **Idiomas:** pt, en
- **Países:** br, us
- **Categorias:** business, technology

#### 2. NewsAPI.org
- **Limite Free:** 100 requests/dia
- **Vantagem:** Mais fontes (5000+)
- **Endpoint:** `https://newsapi.org/v2/everything`

#### 3. GNews.io
- **Limite Free:** 100 requests/dia
- **Vantagem:** Melhor filtro por país
- **Endpoint:** `https://gnews.io/api/v4/search`

#### 4. Currents API
- **Limite Free:** 600 requests/dia
- **Vantagem:** Notícias em tempo real
- **Endpoint:** `https://api.currentsapi.services/v1/search`

---

### **CRYPTOCURRENCY**

#### 1. CoinGecko (Seu Atual)
- **Limite:** 50 calls/min (sem key)
- **Demo Key:** 10-50 calls/min
- **Pro:** Mais completo (14k+ moedas)

#### 2. CoinCap.io
- **Limite:** Ilimitado
- **Endpoint:** `https://api.coincap.io/v2/assets`
- **Vantagem:** WebSocket para real-time

#### 3. Coinlore
- **Limite:** Ilimitado
- **Endpoint:** `https://api.coinlore.net/api/ticker/`
- **Vantagem:** Simples, sem auth

#### 4. CoinPaprika
- **Limite:** 25k calls/mês free
- **Endpoint:** `https://api.coinpaprika.com/v1/coins`
- **Vantagem:** Dados históricos

---

### **FINANCE (Ações)**

#### 1. yfinance (Seu Atual)
- **Limite:** Ilimitado (scraping Yahoo Finance)
- **Vantagem:** Fácil uso, Python library

#### 2. Alpha Vantage
- **Limite:** 25 requests/dia (free)
- **Key:** Precisa criar
- **Endpoint:** `https://www.alphavantage.co/query`

#### 3. Finnhub
- **Limite:** 60 calls/min
- **Key:** Precisa criar
- **Vantagem:** Dados de insider trading

#### 4. Twelve Data
- **Limite:** 800 requests/dia
- **Endpoint:** `https://api.twelvedata.com/time_series`

---

### **CURRENCY EXCHANGE**

#### 1. Fixer.io
- **Limite:** 100 requests/mês (free)
- **Endpoint:** `http://data.fixer.io/api/latest`

#### 2. ExchangeRate-API
- **Limite:** 1500 requests/mês
- **Endpoint:** `https://v6.exchangerate-api.com/v6/latest/USD`
- **Vantagem:** Sem key na versão free

#### 3. CurrencyAPI
- **Limite:** 300 requests/mês
- **Endpoint:** `https://api.currencyapi.com/v3/latest`

#### 4. Open Exchange Rates
- **Limite:** 1000 requests/mês
- **Endpoint:** `https://openexchangerates.org/api/latest.json`

---

## 📊 MATRIZ DE DECISÃO

| API | Rate Limit | Gratuito? | Qualidade | Latência | Recomendação |
|-----|-----------|-----------|-----------|----------|--------------|
| **NewsData.io** | 200/dia | ✅ | ⭐⭐⭐⭐ | ~500ms | ✅ Primary |
| **CoinGecko** | 50/min | ✅ | ⭐⭐⭐⭐⭐ | ~300ms | ✅ Primary |
| **yfinance** | Ilimitado | ✅ | ⭐⭐⭐⭐ | ~800ms | ✅ Primary |
| **ExchangeRate-API** | 1500/mês | ✅ | ⭐⭐⭐⭐ | ~200ms | ✅ Primary |

---

## 🧪 PLANO DE TESTES

### **FASE 1: Testes Individuais (Dia 1)**
```bash
# 1. Testar NewsData.io
python tests/test_news_brasil.py
python tests/test_news_usa.py
python tests/test_news_ai.py

# 2. Testar Crypto APIs
python tests/test_crypto_apis.py

# 3. Testar Finance APIs
python tests/test_finance_apis.py

# 4. Testar Currency APIs
python tests/test_currency_apis.py
```

### **FASE 2: Comparação de Performance (Dia 2)**
- Medir latência de cada API
- Comparar qualidade dos dados
- Testar rate limits na prática

### **FASE 3: Integração com OpenSkills (Dia 3)**
- Criar skill para cada API validada
- Documentar no SKILL.md
- Preparar para integração no ATLAS

---

## 🚀 Como Executar

### 1. Setup
```bash
# Criar pasta
mkdir noticias
cd noticias

# Criar ambiente virtual
python -m venv venv
source venv/bin/activate  # Linux/Mac
# ou
venv\Scripts\activate     # Windows

# Instalar dependências
pip install -r requirements.txt
```

### 2. Configurar API Keys
```bash
# Copiar template
cp .env.example .env

# Editar .env e adicionar suas keys
nano .env
```

### 3. Rodar Testes
```bash
# Teste individual
python tests/test_news_brasil.py

# Todos os testes
python -m pytest tests/

# Com relatório detalhado
python -m pytest tests/ -v --html=report.html
```

---

## 📝 Estrutura de Saída (JSON Padronizado)

Todos os testes retornam JSON neste formato:

```json
{
  "status": "success",
  "api_name": "NewsData.io",
  "timestamp": "2025-12-09T10:30:00Z",
  "latency_ms": 345,
  "rate_limit": {
    "remaining": 195,
    "reset": "2025-12-10T00:00:00Z"
  },
  "data": {
    "total_results": 10,
    "results": [...]
  },
  "errors": []
}
```

---

## 🎯 Critérios de Aprovação

Uma API é aprovada para uso no ATLAS se:
- ✅ Latência < 1000ms (média)
- ✅ Rate limit suficiente para 3 execuções/dia
- ✅ Dados estruturados e consistentes
- ✅ Tratamento de erros adequado
- ✅ Documentação clara

---

## 📚 Recursos

- [Public APIs Repository](https://github.com/public-apis/public-apis)
- [OpenSkills Framework](https://github.com/BandarLabs/open-skills)
- [Best Practices for API Testing](./docs/best_practices.md)

---

## 🔄 Próximos Passos

Após validação:
1. ✅ Documentar APIs aprovadas
2. ✅ Criar OpenSkills para cada uma
3. ✅ Integrar no ATLAS Intelligence System
4. ✅ Setup de fallbacks (se API falhar, usar outra)

---

**Criado por:** Fabio  
**Data:** 09/12/2025  
**Versão:** 1.0
