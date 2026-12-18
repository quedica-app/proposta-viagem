# Proposta de viagem com mapa animado

Página que mostra a viagem do cliente num mapa animado (voos, carro, helicóptero, hotéis).

- `site/` é o que vai ao ar (a Vercel publica esta pasta).
- Mapa de fundo: MapLibre GL JS + estilo OpenFreeMap (dados © OpenStreetMap). Sem chave e sem cartão.
- Rotas de carro: OSRM (OpenStreetMap), buscadas uma vez e guardadas em `src/routes.json`. Tempos sem trânsito.
- Se o mapa aberto não carregar, a página usa o mapa próprio de reserva (`site/data.json`).
- `src/` guarda as partes do código e o script `assemble.py` que monta `site/index.html`.
- Teste local com estilo de teste: `index.html?style=test-style.json` (copie `src/test/test-style.json` para `site/`).
