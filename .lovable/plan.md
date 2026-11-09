# Verificar perfis desativados

## Resposta curta
Não dá para saber de forma automática e confiável só pela lista:
- O arquivo do Instagram traz apenas o @, o link e a data — não diz se a conta está ativa.
- O site não consegue "abrir" o perfil por trás: o Instagram bloqueia esse acesso vindo de outros sites e exige login.
- Fazer isso por um servidor iria contra a regra do site (as listas nunca saem do navegador) e contra as regras do Instagram, com risco de bloqueio.

## O que dá para fazer: marcar "desativado" manualmente
1. Em cada cartão da lista "Não seguem de volta" (e no modo um por vez), um botão "Marcar como desativado".
2. Quando a pessoa abrir o perfil e ver "Esta página não está disponível", ela marca.
3. Um botão "Mostrar só perfis ativos" (ligado por padrão) esconde os marcados; a contagem mostra "X desativados ocultos".
4. As marcações ficam salvas só no navegador da pessoa e podem ser desfeitas.
5. O arquivo exportado (.txt) sai sem os desativados.
6. Textos em português e inglês.

## Detalhes técnicos
- Novo hook `useDeactivated` com Set salvo em localStorage (lido após mount, para evitar erro de hidratação).
- `ResultsList` filtra `usernames` pelo Set quando o filtro está ativo; `UsernameCard` e `OneByOneMode` recebem `onToggleDeactivated`.
- Novas chaves em `src/lib/messages.ts` (pt/en).
