## Objetivo
- Entregar “Mentor Financeiro” com envio em 6 mensagens separadas, cada bloco independente, sem esperar todos os dados.
- Usar apenas dados reais das APIs e RSS especificados, com didática e variação de cumprimentos/frases.

## Arquitetura de Entrega em Blocos
- Disparar imediatamente M1 (cumprimento + frase).
- Em paralelo, buscar dados e enviar assim que cada bloco estiver pronto:
  - M2: Bitcoin + Simulação (preço USD, variação 24h, retornos BRL 1d/1m/6m/1y/2y/5y + explicação curta)
  - M3: B3 (Top 5 altas/quedas do último pregão + 1 linha de sentimento)
  - M4: Notícias (3–4 títulos das fontes: InfoMoney, Valor, Bloomberg Línea, Investing)
  - M5: Aula do Dia (currículo rotativo)
  - M6: Gráfico 5 anos (imagem)

## Fontes de Dados (confirmadas)
- Bitcoin: yfinance (BTC-USD, USDBRL=X) + fallback CoinGecko quando necessário.
- B3: Yahoo Finance yfinance.download + fallback brapi para casos faltantes.
- RSS: consumo dos feeds oficiais das 4 fontes (InfoMoney, Valor Econômico, Bloomberg Línea, Investing); deduplicação e filtragem.
- Groq: /qa para perguntas e estilo mentor; sem alucinação (usar somente fatos coletados).

## Implementação Técnica (cliente)
- No [index.js](file:///c:/Users/FABIO/Desktop/PROJETOS/NOTICIAS/noticias/wpp-bot/index.js):
  - Criar função enviarEmBlocos(message.from) que:
    1) Envia M1 imediatamente usando getCumprimentoUnico + getFraseMotivacionalUnica.
    2) Dispara promessas independentes para M2..M6; cada promessa, ao resolver, envia sua mensagem.
  - Para M2:
    - Chamar /btc-now, /btc-performance; montar retornos reais em BRL para períodos: 1d, 1m, 6m, 1y, 2y, 5y.
    - Adicionar 1–2 linhas de explicação (contexto de /btc-context ou fallback didático).
  - Para M3:
    - Chamar /market-tops-lastclose e /b3-analysis; formatar listas numeradas com ticker MAIÚSCULO, percentuais e preços; incluir “Dados do último pregão” se mercado fechado.
  - Para M4:
    - Chamar /news-top3 (e/ou RSS direto quando necessário) e montar 3–4 itens: título completo + fonte, sem links.
  - Para M5:
    - Usar getAulaDoDia (currículo de 30 dias equivalente) e formatar 3–5 linhas + dica prática.
  - Para M6:
    - Chamar /btc-chart-5y; enviar client.sendImage com path e legenda da tendência de longo prazo.
  - Garantir rotação de cumprimentos/frases sem repetição consecutiva (já presente em [fabio_config.js](file:///c:/Users/FABIO/Desktop/PROJETOS/NOTICIAS/noticias/wpp-bot/fabio_config.js)).

## Ajustes de Performance e Robustez
- Timeout 5–8s + retry (3x) em todas as requisições; cabeçalho keep-alive.
- Cada bloco usa cache leve (5 min) independentemente; não bloquear envio por cache.
- Proteção contra duplicidade de mensagens (Set de IDs).
- Monitoramento de latência por bloco (log por mensagem enviada).

## Validação
- Subir FastAPI em 127.0.0.1:8000 e validar endpoints:
  - /btc-now, /btc-performance, /btc-context, /btc-chart-5y
  - /market-tops-lastclose, /b3-analysis
  - /news-top3
  - /qa
- Testar no grupo: “atualiza ai” deve enviar 6 mensagens separadas na ordem; “.btc” envia M2 e M6; menções “@BOT ...” respondem via /qa.

## Entrega e Organização
- Manter Python como fonte de dados e didática; Node como orquestrador de blocos.
- Não criar novos arquivos; editar apenas index.js para orquestração em blocos e pequenos ajustes de formatação.
- Garantir mensagens curtas, objetivas e didáticas, seguindo exatamente o formato de cada bloco.

## Próximo Passo
- Implementar enviarEmBlocos() e ajustar handlers de comando para usar o fluxo em blocos.
- Verificar que o gráfico é salvo em outputs/btc_5y.png e é enviado com legenda.
- Depois validar no grupo e ajustar fino conforme necessário.