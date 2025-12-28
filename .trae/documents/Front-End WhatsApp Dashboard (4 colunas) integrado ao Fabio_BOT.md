## Objetivo
- Construir um front-end moderno (Vite + React + Tailwind) em português, com 4 colunas simulando grupos de WhatsApp, integrado ao Fabio_BOT, exibindo conversas em tempo real e métricas detalhadas por grupo.

## Layout e Visual
- Paleta: verde clássico (#25D366), verdes escuros e cinzas profundos (modo noturno), tipografia consistente.
- Estrutura:
  - Cabeçalho com título “FinanceBot Hub” e status “Live”.
  - Grid 4 colunas (2 ativas + 2 vazias), cada coluna representa um grupo.
  - Em cada coluna:
    - Cabeçalho com avatar inicial, nome editável, ID do grupo, estado (ativo/inativo).
    - Campo de comando: “Digite um comando (ex: atualiza ai)” + botão enviar.
    - Última mensagem estilo balão.
    - Feed rolante com mensagens em tempo real, formato terminal (📝 RECEBIDA, 📱 Remetente, 💬 Conteúdo), balões esquerda/direita (usuário/BOT).
    - Métricas (cards): Latência média, Processado, Taxa de sucesso, Sentimento.
    - Rodapé com “Quem pediu ‘atualiza ai’” listando números únicos.
  - Rodapé global com ações e estado do administrador.

## Integração de Dados (backend → frontend)
- Endpoints já existentes no backend:
  - /dashboard/groups: retorna até 4 grupos com {group_id, name, count, last, latency_avg}; pad é aplicado para colunas vazias.
  - /dashboard/monitor: retorna {groups, events}; groups[gid] possui {latencies[], errors, comandos{atualiza, btc, bot, ponto}, triggers[]}; events é feed global com {group_id, type, body, at, author}.
- Front-end consome ambos a cada 3s (polling) e merge:
  - Conversas: filtra events por group_id, balões (RECEBIDA → esquerda com author; BOT/RESPONDIDA → direita).
  - Métricas:
    - Latência média: latency_avg.
    - Processado: count.
    - Taxa de sucesso: RESPONDIDA+BOT / RECEBIDA (no período carregado).
    - Sentimento: derivado de taxa de sucesso (escala 50–99%).
  - Contadores específicos (visuais opcionais e disponíveis para futura seção): comandos atualiza/btc/bot/ponto e triggers “atualiza ai”.
  - Uptime e taxa de erro (próximos passos):
    - Uptime inicial: 100% – (errors / total events) * 100.
    - Taxa de erro: errors / total events.

## Controles de Gestão
- Botões por coluna:
  - Permitir (liga o bot no grupo) → POST /dashboard/command?type=allow&group_id=...
  - Bloquear (desliga) → type=block
  - Salvar nome → type=setName&text=novo_nome
  - Enviar comando (texto) → type=send&text=“atualiza ai” ou “.btc”

## Integração Gemini (Português)
- Ajustar AIChat para português com persona “Fabio_BOT”: prompt inicial e respostas em PT-BR.
- Instruções: “Assistente de Operações do Fabio_BOT; gere insights operacionais curtos, objetivos, sem inventar dados — use métricas do painel quando disponíveis.”

## Implementação Técnica
- Criar/ajustar componentes:
  - components/GroupColumn.tsx: coluna com avatar, edição de nome/ID, comandos, métricas e feed local; paleta #25D366.
  - App.tsx: integra polling (3s) dos endpoints, monta grid 4 colunas com GroupColumn, banner e seções existentes adaptadas para PT-BR.
  - types.ts: adicionar tipos DashboardGroup e DashboardEvent.
  - index.html: título e meta em PT-BR.
- Estilos Tailwind:
  - Fundo escuro (slate-950), vidro (glass), acentos verdes, bordas suaves; ícones lucide-react.
- Segurança:
  - CORS habilitado no backend (já preparado) para consumo via Vite.

## Entrega
- Atualizar os arquivos no diretório FRONT END sem alterar a lógica do bot.
- Validar no navegador:
  - Preencher ID e Nome dos 2 grupos.
  - Permitir grupos e enviar “atualiza ai” e “.btc”.
  - Ver conversas e métricas atualizando em tempo real.

## Próximos Refinamentos (após aprovar)
- Placeholder estilizado para colunas vazias.
- Métricas adicionais: uptime rolling de 15 min, taxa de erro por bloco (M2..M6).
- Dark theme refinado e animações suaves.
- Integração do banner de “AI Operations Insights” com métricas reais do monitor.
