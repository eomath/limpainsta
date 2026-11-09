/**
 * UI strings in both supported languages. Portuguese (pt) is the default;
 * English (en) is selected via the flag toggle. Keys are shared — every
 * key must exist in both languages.
 */

const pt = {
  // ---- Shared / header / footer ----
  "footer.tagline": "Quem não te segue de volta?",
  "footer.description":
    "Descubra quem não te segue de volta direto no seu navegador. Nada é enviado para servidores — suas listas ficam só no seu aparelho.",
  "footer.tools": "Ferramentas",
  "footer.info": "Informações",
  "footer.analyze": "Analisar listas",
  "footer.export": "Exportar do Instagram",
  "footer.requests": "Pedidos pendentes",
  "footer.privacy": "Política de Privacidade",
  "footer.terms": "Termos de Uso",
  "footer.faq": "Perguntas frequentes",
  "footer.rights": "Limpainsta. Todos os direitos reservados.",
  "footer.independent": "Site independente, sem vínculo com o Instagram ou a Meta.",

  // ---- Home (index) ----
  "home.badge": "100% no seu navegador — nada é enviado para servidores",
  "home.title": "Quem não te segue de volta?",
  "home.description":
    "Cole suas listas de seguidores e de quem você segue para descobrir, no seu próprio navegador, quem não te segue de volta.",
  "home.exportLink": "Não tem as listas? Veja como exportar do Instagram →",
  "home.requestsLink": "Veja quem você pediu para seguir e ainda está pendente →",
  "home.alertTitle": "Verifique o nome dos arquivos",
  "home.alertBody1": "Confira se o arquivo carregado é o certo:",
  "home.alertFor": "para",
  "home.alertFollowers": "Quem te segue",
  "home.alertFollowing": "Quem você segue",
  "home.alertBody2":
    "Se você tem mais de 10 mil seguidores, o Instagram cria também",
  "home.alertBody3":
    "— carregue todos em \"Quem te segue\", senão a conta sai errada. Não tem os arquivos?",
  "home.alertLink": "Veja como exportar do Instagram →",
  "home.orSeparate": "…ou, se preferir, envie os arquivos .json separados abaixo:",
  "home.followersLabel": "Quem te segue (Seguidores)",
  "home.followersFile": "followers_1.json, followers_2.json…",
  "home.followersHint":
    "Mais de 10 mil seguidores? O Instagram divide em vários arquivos — selecione todos juntos (Ctrl ou Shift + clique). Repetidos são removidos. Ou envie manualmente, um arquivo de cada vez — cada novo arquivo é somado ao anterior.",
  "home.followingLabel": "Quem você segue (Seguindo)",
  "home.followingFile": "following.json",
  "home.instagramFile": "Arquivo do Instagram:",
  "home.pastePlaceholder": "Cole aqui o texto copiado do Instagram…",
  "home.dragTip": "Dica: você também pode arrastar o arquivo para dentro desta caixa.",
  "home.loadFile": "Carregar arquivo",
  "home.exportList": "Exportar lista",
  "home.noProfiles": "Nenhum perfil encontrado no arquivo.",
  "home.readError": "Não foi possível ler o arquivo.",
  "home.analyze": "Analisar listas",
  "home.analyzing": "Analisando…",
  "home.readyHint": "Comparação instantânea, mesmo com listas enormes.",
  "home.pasteHint": "Cole as duas listas para liberar a análise.",
  "home.statFollowers": "Seguidores",
  "home.statFollowing": "Seguindo",
  "home.statNotBack": "Não te seguem de volta",
  "home.resultsTitle": "Não seguem de volta",
  "home.exportNotBack": "Exportar não seguidores",
  "home.clearAll": "Limpar tudo",
  "home.deactivatedTitle": "Perfil desativado?",
  "home.deactivatedBody1": "Ao abrir um perfil, se o Instagram mostrar",
  "home.deactivatedQuote": "\"Esta página não está disponível\"",
  "home.deactivatedBody2":
    ", esse perfil pode estar desativado ou ter sido excluído — nesse caso ele não é alguém que deixou de te seguir.",

  // ---- Analyzing panel ----
  "analyzing.title": "Analisando suas listas…",
  "analyzing.subtitle": "Nada sai do seu navegador.",
  "analyzing.step1": "Lendo quem te segue…",
  "analyzing.step2": "Lendo quem você segue…",
  "analyzing.step3": "Comparando as duas listas…",
  "analyzing.step4": "Separando quem não te segue de volta…",
  "analyzing.aria": "Analisando suas listas",

  // ---- ZIP drop zone ----
  "zip.title": "Jeito mais fácil: envie o arquivo .zip do Instagram (beta)",
  "zip.hintFollowers":
    "Não precisa abrir as pastas — encontramos seguidores e seguindo sozinhos. Arraste aqui ou clique.",
  "zip.hintRequests":
    "Não precisa abrir as pastas — encontramos seus pedidos para seguir sozinhos. Arraste aqui ou clique.",
  "zip.button": "Enviar ZIP",
  "zip.opening": "Abrindo ZIP…",
  "zip.notZip": "Esse arquivo não é um .zip. Envie o ZIP baixado do Instagram.",
  "zip.noRequests":
    "Não achamos pedidos nesse ZIP. Confira se o ZIP contém pending_follow_requests (exporte “Seguidores e seguindo”).",
  "zip.noLists":
    "Não achamos seguidores nem seguindo nesse ZIP. Confira se exportou “Seguidores e seguindo”.",
  "zip.openError": "Não foi possível abrir o ZIP.",
  "zip.doneRequests1": "Pronto!",
  "zip.doneRequests2": "pedido carregado.",
  "zip.doneRequests2Plural": "pedidos carregados.",
  "zip.doneLists1": "Pronto!",
  "zip.doneLists2": "seguidores e",
  "zip.doneLists3": "seguindo carregados.",
  "zip.ariaFollowers": "Enviar ZIP do Instagram",
  "zip.ariaRequests": "Enviar ZIP do Instagram para pedidos",

  // ---- Results list ----
  "results.allBack": "Todos que você segue também te seguem de volta",
  "results.nothingToDo": "Nada a fazer por aqui.",
  "results.oneByOne": "Modo um por vez",
  "results.backToList": "Voltar para a lista",
  "results.searchPlaceholder": "Buscar um @ na lista",
  "results.searchAria": "Buscar um perfil nos resultados",
  "results.noMatch": "Nenhum perfil encontrado para",
  "results.showMore": "Mostrar mais",
  "results.remaining": "restantes",
  "results.onlyActive": "Mostrar só perfis ativos",
  "results.hiddenDeactivated": "desativados ocultos",
  "card.markDeactivated": "Marcar como desativado",
  "card.unmarkDeactivated": "Desmarcar desativado",
  "card.deactivatedBadge": "Desativado",

  // ---- One by one mode ----
  "onebyone.title": "Modo um por vez",
  "onebyone.of": "de",
  "onebyone.done": "Você passou por todos os perfis!",
  "onebyone.restart": "Recomeçar",
  "onebyone.instructions":
    "Abra o perfil, toque em \"Seguindo\" → \"Deixar de seguir\" no Instagram e volte para o próximo.",
  "onebyone.previous": "Anterior",
  "onebyone.open": "Abrir perfil",
  "onebyone.next": "Próximo",

  // ---- Username card ----
  "card.viewProfile": "Ver perfil",
  "card.openAria1": "Abrir o perfil de @",
  "card.openAria2": " no Instagram",

  // ---- Export page ----
  "export.back": "Voltar ao analisador",
  "export.badge": "Método oficial do Instagram — seguro e completo",
  "export.title": "Exporte suas listas do Instagram",
  "export.description":
    "Passo a passo para baixar o arquivo oficial do Instagram com a lista completa de quem te segue e de quem você segue — no computador ou no celular, sem limite e sem risco.",
  "export.tabDesktop": "No computador",
  "export.tabMobile": "No celular",
  "export.videoText":
    "Prefere ver antes de fazer? Gravei um tutorial completo mostrando cada tela no computador, do início ao arquivo baixado.",
  "export.videoButton": "Assistir ao tutorial no YouTube",
  "export.videoAria": "Assistir ao tutorial em vídeo no YouTube (abre em nova aba)",
  "export.recommended":
    "Recomendado: fazer pelo computador é até melhor — a tela é maior, você confere cada opção com calma e o arquivo já cai direto no seu PC, pronto para ser enviado aqui.",
  "export.recommendedLabel": "Recomendado:",
  "export.stepsDesktopAria": "passos para exportar no computador",
  "export.stepsMobileAria": "passos para exportar no celular",
  "export.finalAria": "resultado da exportação",
  "export.zipSectionTitle": "Já baixou o .zip? Veja como chegar nos arquivos",
  "export.zipSectionText":
    "O Instagram manda tudo dentro de um arquivo compactado. Siga estes passos para extrair e encontrar os arquivos .json das listas.",
  "export.zipStepsAria": "passos para extrair o arquivo baixado",
  "export.ctaTitle": "Já baixou o arquivo?",
  "export.ctaText1": "Volte ao analisador e carregue os arquivos",
  "export.ctaText2": "e",
  "export.ctaText3": "para descobrir quem não te segue de volta.",
  "export.ctaButton": "Analisar minhas listas",
  // Desktop steps
  "export.d1.title": "Abra instagram.com no navegador",
  "export.d1.text":
    "Entre em instagram.com e faça login na sua conta. No computador o caminho é o mesmo do celular, só que dá pra ver e clicar em tudo com calma.",
  "export.d2.title": "Vá em Configurações",
  "export.d2.text":
    "Clique em \"Mais\" (☰) no canto inferior esquerdo e depois em \"Configurações\". Em seguida clique em \"Central de Contas\" (Meta).",
  "export.d3.title": "Abra \"Baixar suas informações\"",
  "export.d3.text":
    "Na Central de Contas, clique em \"Suas informações e permissões\" → \"Baixar suas informações\" → \"Criar exportação\".",
  "export.d4.title": "Selecione o perfil e o destino",
  "export.d4.text":
    "Escolha o seu perfil do Instagram e marque \"Baixar no dispositivo\" — assim o arquivo fica disponível para download no mesmo navegador.",
  "export.d5.title": "Deixe marcado apenas \"Seguidores e seguindo\"",
  "export.d5.text":
    "Clique em \"Personalizar informações\", desmarque todas as opções que vierem marcadas e deixe somente \"Seguidores e seguindo\". Depois salve e volte.",
  "export.d6.title": "Escolha o período e comece a exportação",
  "export.d6.text":
    "De volta à tela anterior, em \"Período\" escolha a data desejada. Mantenha o formato JSON e clique em \"Iniciar exportação\".",
  "export.d6.tip":
    "Recomendável: selecione \"Desde o início\" no período. Assim você recebe a lista completa, de todas as contas que te seguem e que você segue — escolhendo uma data mais recente, perfis antigos ficam de fora das listas.",
  "export.d7.title": "Baixe o .zip quando estiver pronto",
  "export.d7.text":
    "O Instagram avisa por e-mail/notificação (em minutos, até 48h). No computador o download aparece na própria tela de exportação — é só clicar e já dá pra arrastar os arquivos para o analisador.",
  // Mobile steps
  "export.m1.title": "Abra o Instagram no celular",
  "export.m1.text":
    "No app do Instagram, toque na sua foto de perfil no canto inferior direito para abrir o seu perfil.",
  "export.m2.title": "Vá em Configurações",
  "export.m2.text":
    "Toque no menu ☰ no canto superior direito e depois em \"Central de Contas\" (ou \"Configurações e privacidade\").",
  "export.m3.title": "Abra \"Exportar suas informações\"",
  "export.m3.text":
    "Na Central de Contas, toque em \"Suas informações e permissões\" → \"Exportar suas informações\" → \"Criar exportação\".",
  "export.m4.title": "Selecione o perfil e o destino",
  "export.m4.text":
    "Escolha o seu perfil do Instagram e depois toque em \"Exportar para o dispositivo\".",
  "export.m5.title": "Deixe marcado apenas \"Seguidores e seguindo\"",
  "export.m5.text":
    "Toque em \"Personalizar informações\", desmarque todas as opções que vierem marcadas e deixe somente \"Seguidores e seguindo\". Depois toque em salvar/voltar.",
  "export.m6.title": "Escolha o período e exporte",
  "export.m6.text":
    "De volta à tela anterior, em \"Período\" escolha a data desejada. Mantenha o formato JSON e toque em \"Iniciar exportação\". O Instagram avisa por e-mail/notificação quando o arquivo estiver pronto (minutos, até 48h). Baixe o .zip.",
  "export.m6.tip":
    "Recomendável: selecione \"Desde o início\" no período. Assim você recebe a lista completa, de todas as contas que te seguem e que você segue — escolhendo uma data mais recente, perfis antigos ficam de fora das listas.",
  // ZIP steps
  "export.z1.title": "Encontre o .zip baixado",
  "export.z1.text":
    "No computador, ele costuma estar na pasta \"Downloads\" (nome parecido com \"instagram-seuusuario-data.zip\"). No celular, procure no app \"Arquivos\" ou \"Meus Arquivos\", na pasta de downloads.",
  "export.z2.title": "Extraia o .zip",
  "export.z2.text":
    "No Windows: clique com o botão direito no arquivo → \"Extrair tudo...\" → \"Extrair\". No Mac: dê dois cliques no .zip e a pasta aparece do lado. No celular: toque no .zip e escolha \"Extrair\" ou \"Descompactar\".",
  "export.z3.title": "Abra as pastas até chegar nos arquivos",
  "export.z3.text":
    "Dentro da pasta extraída, abra a pasta \"connections\" e depois \"followers_and_following\" (em alguns arquivos o caminho já começa direto em \"followers_and_following\").",
  "export.z4.title": "Pegue os dois arquivos .json",
  "export.z4.text":
    "Lá dentro estão followers_1.json (quem te segue) e following.json (quem você segue). São esses dois que você carrega no analisador — se houver followers_2.json, followers_3.json etc., pode carregar todos.",
  "export.z4.tip":
    "Não consegue abrir o .json para conferir? Normal — esses arquivos não abrem como texto comum. Não precisa abrir: é só carregar direto no analisador.",
  "export.final.title": "Pronto! Você tem as duas listas completas",
  "export.final.text":
    "Dentro da pasta \"followers_and_following\" estão os arquivos followers_1.json (quem te segue) e following.json (quem você segue) — completos, sem limite de quantidade.",

  // ---- Requests page (/pedidos) ----
  "requests.back": "Voltar ao analisador",
  "requests.title": "Pedidos para seguir",
  "requests.description":
    "Carregue o arquivo de pedidos para seguir do Instagram e abra cada perfil que ainda não aceitou sua solicitação.",
  "requests.hint1": "No arquivo baixado do Instagram, procure em \"Seguidores e seguindo\" o arquivo",
  "requests.hintOr": "(ou",
  "requests.hintLink": "Como baixar →",
  "requests.label": "Pedidos enviados",
  "requests.countSingular": "pedido",
  "requests.countPlural": "pedidos",
  "requests.placeholder": "Arraste o arquivo para cá, carregue ou cole a lista de pedidos…",
  "requests.loadAria": "Carregar arquivo de pedidos",
  "requests.loadFile": "Carregar arquivo",
  "requests.exportList": "Exportar lista",
  "requests.clear": "Limpar",
  "requests.notFound":
    "Nenhum pedido encontrado. Use o arquivo pending_follow_requests (ou recent_follow_requests) da pasta \"Seguidores e seguindo\", ou o .zip inteiro do Instagram.",
  "requests.readError": "Não foi possível ler o arquivo.",
  "requests.statPending": "Pedidos para seguir pendentes",
  "requests.statUnique": "Perfis únicos na lista",
  "requests.listTitle": "Perfis com pedido pendente",

  // ---- FAQ ----
  "faq.back": "← Voltar para o analisador",
  "faq.badge": "Respostas rápidas para as dúvidas mais comuns",
  "faq.title": "Perguntas frequentes",
  "faq.subtitle":
    "Tudo o que costumam perguntar sobre o analisador — privacidade, arquivos do Instagram, listas divididas, perfis desativados e mais.",
  "faq.footer1": "Não achou sua resposta? Veja a",
  "faq.footerPrivacy": "Política de Privacidade",
  "faq.footerOr": "ou os",
  "faq.footerTerms": "Termos de Uso",
  "faq.footerOr2": ", ou",
  "faq.footerBack": "volte ao analisador",
  "faq.q1": "O site salva minhas listas ou meus dados?",
  "faq.a1":
    "Não. Todo o processamento acontece dentro do seu navegador — as listas nunca saem do seu aparelho e nenhum servidor recebe nada. Quando você fecha ou recarrega a página, tudo que você colou é apagado automaticamente. Veja mais na Política de Privacidade.",
  "faq.q2": "Preciso fazer login ou cadastrar uma conta?",
  "faq.a2":
    "Não. O site nunca pede seu e-mail, sua senha do Instagram nem nenhum cadastro. Se algum site pede sua senha para analisar seguidores, desconfie — este site nunca vai pedir.",
  "faq.q3": "Como consigo minhas listas de seguidores?",
  "faq.a3":
    "Pela exportação oficial do próprio Instagram. Temos um guia passo a passo mostrando como pedir o arquivo e como chegar até os .json dentro do .zip: veja como exportar do Instagram →",
  "faq.q4": "O que significa “não te seguem de volta”?",
  "faq.a4":
    "São os perfis que aparecem em quem você segue, mas não aparecem em quem te segue. Ou seja: você segue essas contas, mas elas não te seguem de volta.",
  "faq.q5": "Tenho mais de 10 mil seguidores e a lista veio dividida em vários arquivos. E agora?",
  "faq.a5":
    "É normal: o Instagram divide os seguidores em partes de até 10 mil — followers_1.json, followers_2.json, followers_3.json… Carregue todos juntos na caixa \"Quem te segue\" (segure Ctrl ou Shift e clique em cada arquivo). Assim a conta sai correta — se faltar um arquivo, o resultado fica errado.",
  "faq.q6": "Por que o Instagram mostra “Esta página não está disponível” quando abro um perfil?",
  "faq.a6":
    "Isso geralmente significa que o perfil foi desativado ou excluído — nesse caso, ele não é alguém que deixou de te seguir (o Instagram só remove a conta das listas em uma exportação futura). Também pode ser um @ que mudou de nome. A lista é apenas um retrato do dia em que o arquivo foi gerado.",
  "faq.q7": "Por que não aparecem as fotos dos perfis?",
  "faq.a7":
    "O Instagram bloqueia o acesso que outros sites fazem às fotos de perfil, então não existe um jeito confiável de exibi-las aqui. Por isso, cada perfil recebe um ícone automático com a inicial do @ em um círculo colorido — a cor é sempre a mesma para o mesmo perfil, o que ajuda a reconhecê-lo na lista.",
  "faq.q8": "Vocês fazem deixar de seguir ou seguir automático?",
  "faq.a8":
    "Não. Para isso seria necessário pedir sua senha e usar automação, o que quebra as regras do Instagram e costuma levar a bloqueios ou até à suspensão da conta. O site apenas analisa as listas que você carrega — ele não age na sua conta de jeito nenhum.",
  "faq.q9": "Dá para ver os pedidos de seguir que ainda não aceitei?",
  "faq.a9":
    "Sim! Temos uma ferramenta própria para isso: ver pedidos pendentes → Ela lê o arquivo de pedidos do export oficial e mostra quem ainda está esperando sua aprovação, com busca e lista navegável.",
  "faq.q10": "O site é oficial do Instagram?",
  "faq.a10":
    "Não. É um projeto independente, sem vínculo com o Instagram ou com a Meta. Usamos apenas os arquivos que o próprio Instagram te entrega quando você pede seus dados — nada é consultado fora do seu aparelho.",
  "faq.q11": "Funciona no celular?",
  "faq.a11":
    "Sim. O site funciona em qualquer navegador, no computador e no celular. A exportação dos arquivos também pode ser feita pelo celular — o guia em /exportar tem uma aba específica com os passos no celular.",
  "faq.q12": "Quanto custa?",
  "faq.a12":
    "Nada. O site é gratuito e não tem plano pago, assinatura nem anúncios de terceiros. Não pedimos pagamento por nada.",

  // ---- Privacy ----
  "privacy.back": "← Voltar para o analisador",
  "privacy.badge": "Suas listas nunca saem do seu aparelho",
  "privacy.title": "Política de Privacidade",
  "privacy.intro":
    "Em vigor a partir de 29 de setembro de 2026. Em resumo: não coletamos nada — nem listas, nem e-mails, nem informações sobre você.",
  "privacy.s1.title": "1. Nenhum dado é enviado para servidores",
  "privacy.s1.p1":
    "Todo o funcionamento do site acontece dentro do seu próprio navegador. As listas de seguidores e de quem você segue são lidas, comparadas e exibidas localmente, no seu aparelho. Elas nunca são transmitidas para nenhum servidor nosso ou de terceiros.",
  "privacy.s1.p2":
    "Quando você fecha ou recarrega a página, tudo que você colou é apagado automaticamente — não existe nenhum banco de dados com as suas informações.",
  "privacy.s2.title": "2. Não pedimos cadastro, login ou e-mail",
  "privacy.s2.p1":
    "O site não tem conta, não pede senha do Instagram e não pede e-mail. Nenhum formulário seu é armazenado em lugar nenhum.",
  "privacy.s3.title": "3. Os arquivos que você carrega",
  "privacy.s3.p1":
    "Os arquivos do Instagram (followers_1.json, following.json e similares) são abertos apenas no seu navegador, para extrair os nomes de usuário. Esse arquivo nunca é enviado para a internet — a leitura acontece inteiramente no seu aparelho.",
  "privacy.s4.title": "4. Cookies e rastreamento",
  "privacy.s4.p1":
    "O site não usa cookies de análise, publicidade ou rastreamento. Não instalamos ferramentas de métricas de terceiros que coletem dados sobre você.",
  "privacy.s5.title": "5. Compartilhamento com terceiros",
  "privacy.s5.p1":
    "Como nenhum dado pessoal é coletado, também não há nada para compartilhar, vender ou repassar a ninguém.",
  "privacy.s6.title": "6. Seus direitos (LGPD)",
  "privacy.s6.p1":
    "Como não coletamos nem armazenamos dados pessoais, não existe informação sua para consultar, corrigir ou excluir — já que nada fica guardado. Você mantém controle total: o que você cola no site existe apenas na memória do seu navegador e desaparece quando a página é fechada.",
  "privacy.s7.title": "7. Mudanças nesta política",
  "privacy.s7.p1":
    "Se algum dia o funcionamento mudar a ponto de coletar dados, esta página será atualizada e a nova data de vigência aparecerá aqui.",
  "privacy.footer1": "Ficou com dúvida? Confira as",
  "privacy.footerFaq": "perguntas frequentes",
  "privacy.footerOr": "ou leia os",
  "privacy.footerTerms": "Termos de Uso",

  // ---- Terms ----
  "terms.back": "← Voltar para o analisador",
  "terms.badge": "Uso livre e gratuito, com transparência sobre limites",
  "terms.title": "Termos de Uso",
  "terms.intro":
    "Em vigor a partir de 29 de setembro de 2026. Ao usar o site, você concorda com o que está descrito abaixo.",
  "terms.s1.title": "1. O que o site faz",
  "terms.s1.p1":
    "O site compara duas listas que você mesmo fornece — quem te segue e quem você segue — e mostra quem está em uma e não está na outra. Tudo acontece no seu navegador, sem envio de dados. Também ajuda a organizar a lista de pedidos de seguir ainda pendentes.",
  "terms.s2.title": "2. Site independente",
  "terms.s2.p1":
    "Este site não é afiliado, patrocinado nem endossado pelo Instagram ou pela Meta. \"Instagram\" é uma marca da Meta Platforms, citada aqui apenas para indicar a origem dos arquivos analisados.",
  "terms.s3.title": "3. O que o site não faz",
  "terms.s3.p1":
    "O site não pede sua senha, não acessa sua conta, não faz \"deixar de seguir\" ou seguir automático, não verifica perfis em massa e não consulta o Instagram em seu nome. Nenhuma ação é executada na sua conta — só analisamos os arquivos que você carrega.",
  "terms.s4.title": "4. Fornecido como está",
  "terms.s4.p1":
    "A ferramenta é oferecida gratuitamente, \"como está\". Nos esforçamos para que as contagens sejam precisas, mas não garantimos resultados livres de erros — por isso, antes de tomar qualquer decisão (como deixar de seguir alguém), vale conferir o perfil abrindo-o no Instagram.",
  "terms.s5.title": "5. Responsabilidade do usuário",
  "terms.s5.p1":
    "O uso do site é por sua conta e risco. Você é responsável pelas listas que carrega e por como usa os resultados. Lembre-se de que quem você decide seguir ou deixar de seguir é uma escolha sua — o site apenas aponta a diferença entre as listas.",
  "terms.s6.title": "6. Limitação de responsabilidade",
  "terms.s6.p1":
    "Na máxima extensão permitida pela lei, não nos responsabilizamos por danos, perdas ou consequências decorrentes do uso (ou da impossibilidade de uso) do site, incluindo eventuais limitações impostas pelo Instagram a quem faz uso intenso de abertura de perfis.",
  "terms.s7.title": "7. Alterações",
  "terms.s7.p1":
    "Podemos atualizar, mudar ou descontinuar o site a qualquer momento, e ajustar estes termos quando necessário. Mudanças importantes serão refletidas nesta página com a nova data de vigência.",
  "terms.footer1": "Tem dúvidas? Veja as",
  "terms.footerFaq": "perguntas frequentes",
  "terms.footerOr": "ou a",
  "terms.footerPrivacy": "Política de Privacidade",

  // ---- Error / 404 ----
  "error.title": "Esta página não carregou",
  "error.body": "Algo deu errado do nosso lado. Tente atualizar ou volte para o início.",
  "error.tryAgain": "Tentar de novo",
  "error.goHome": "Ir para o início",
  "notfound.title": "Página não encontrada",
  "notfound.body": "A página que você procura não existe ou foi movida.",
  "notfound.goHome": "Ir para o início",
} as const;

export type MessageKey = keyof typeof pt;

const en: Record<MessageKey, string> = {
  // ---- Shared / header / footer ----
  "footer.tagline": "Who doesn't follow you back?",
  "footer.description":
    "Find out who doesn't follow you back right in your browser. Nothing is sent to servers — your lists stay on your device.",
  "footer.tools": "Tools",
  "footer.info": "Information",
  "footer.analyze": "Analyze lists",
  "footer.export": "Export from Instagram",
  "footer.requests": "Pending requests",
  "footer.privacy": "Privacy Policy",
  "footer.terms": "Terms of Use",
  "footer.faq": "Frequently asked questions",
  "footer.rights": "Limpainsta. All rights reserved.",
  "footer.independent": "Independent site, not affiliated with Instagram or Meta.",

  // ---- Home (index) ----
  "home.badge": "100% in your browser — nothing is sent to servers",
  "home.title": "Who doesn't follow you back?",
  "home.description":
    "Paste your followers and following lists to find out, right in your browser, who doesn't follow you back.",
  "home.exportLink": "Don't have the lists? See how to export from Instagram →",
  "home.requestsLink": "See who you requested to follow and is still pending →",
  "home.alertTitle": "Check the file names",
  "home.alertBody1": "Make sure the uploaded file is the right one:",
  "home.alertFor": "for",
  "home.alertFollowers": "Who follows you",
  "home.alertFollowing": "Who you follow",
  "home.alertBody2": "If you have more than 10 thousand followers, Instagram also creates",
  "home.alertBody3":
    "— upload all of them in \"Who follows you\", otherwise the count will be wrong. Don't have the files?",
  "home.alertLink": "See how to export from Instagram →",
  "home.orSeparate": "…or, if you prefer, upload the separate .json files below:",
  "home.followersLabel": "Who follows you (Followers)",
  "home.followersFile": "followers_1.json, followers_2.json…",
  "home.followersHint":
    "More than 10 thousand followers? Instagram splits them into several files — select them all together (Ctrl or Shift + click). Duplicates are removed. Or upload manually, one file at a time — each new file is added to the previous one.",
  "home.followingLabel": "Who you follow (Following)",
  "home.followingFile": "following.json",
  "home.instagramFile": "Instagram file:",
  "home.pastePlaceholder": "Paste the text copied from Instagram here…",
  "home.dragTip": "Tip: you can also drag the file into this box.",
  "home.loadFile": "Upload file",
  "home.exportList": "Export list",
  "home.noProfiles": "No profiles found in the file.",
  "home.readError": "Could not read the file.",
  "home.analyze": "Analyze lists",
  "home.analyzing": "Analyzing…",
  "home.readyHint": "Instant comparison, even with huge lists.",
  "home.pasteHint": "Paste both lists to unlock the analysis.",
  "home.statFollowers": "Followers",
  "home.statFollowing": "Following",
  "home.statNotBack": "Don't follow you back",
  "home.resultsTitle": "Don't follow back",
  "home.exportNotBack": "Export non-followers",
  "home.clearAll": "Clear all",
  "home.deactivatedTitle": "Deactivated profile?",
  "home.deactivatedBody1": "When opening a profile, if Instagram shows",
  "home.deactivatedQuote": "\"This page isn't available\"",
  "home.deactivatedBody2":
    ", that profile may be deactivated or deleted — in that case it's not someone who stopped following you.",

  // ---- Analyzing panel ----
  "analyzing.title": "Analyzing your lists…",
  "analyzing.subtitle": "Nothing leaves your browser.",
  "analyzing.step1": "Reading who follows you…",
  "analyzing.step2": "Reading who you follow…",
  "analyzing.step3": "Comparing the two lists…",
  "analyzing.step4": "Separating who doesn't follow you back…",
  "analyzing.aria": "Analyzing your lists",

  // ---- ZIP drop zone ----
  "zip.title": "Easiest way: upload the Instagram .zip file (beta)",
  "zip.hintFollowers":
    "No need to open the folders — we find followers and following by ourselves. Drag here or click.",
  "zip.hintRequests":
    "No need to open the folders — we find your follow requests by ourselves. Drag here or click.",
  "zip.button": "Upload ZIP",
  "zip.opening": "Opening ZIP…",
  "zip.notZip": "That file is not a .zip. Upload the ZIP downloaded from Instagram.",
  "zip.noRequests":
    "We couldn't find requests in that ZIP. Make sure it contains pending_follow_requests (export “Followers and following”).",
  "zip.noLists":
    "We couldn't find followers or following in that ZIP. Make sure you exported “Followers and following”.",
  "zip.openError": "Could not open the ZIP.",
  "zip.doneRequests1": "Done!",
  "zip.doneRequests2": "request loaded.",
  "zip.doneRequests2Plural": "requests loaded.",
  "zip.doneLists1": "Done!",
  "zip.doneLists2": "followers and",
  "zip.doneLists3": "following loaded.",
  "zip.ariaFollowers": "Upload Instagram ZIP",
  "zip.ariaRequests": "Upload Instagram ZIP for requests",

  // ---- Results list ----
  "results.allBack": "Everyone you follow also follows you back",
  "results.nothingToDo": "Nothing to do here.",
  "results.oneByOne": "One by one mode",
  "results.backToList": "Back to the list",
  "results.searchPlaceholder": "Search for a @ in the list",
  "results.searchAria": "Search for a profile in the results",
  "results.noMatch": "No profile found for",
  "results.showMore": "Show more",
  "results.remaining": "remaining",
  "results.onlyActive": "Show only active profiles",
  "results.hiddenDeactivated": "deactivated hidden",
  "card.markDeactivated": "Mark as deactivated",
  "card.unmarkDeactivated": "Unmark deactivated",
  "card.deactivatedBadge": "Deactivated",

  // ---- One by one mode ----
  "onebyone.title": "One by one mode",
  "onebyone.of": "of",
  "onebyone.done": "You've been through all the profiles!",
  "onebyone.restart": "Start over",
  "onebyone.instructions":
    "Open the profile, tap \"Following\" → \"Unfollow\" on Instagram and come back for the next one.",
  "onebyone.previous": "Previous",
  "onebyone.open": "Open profile",
  "onebyone.next": "Next",

  // ---- Username card ----
  "card.viewProfile": "View profile",
  "card.openAria1": "Open @",
  "card.openAria2": "'s profile on Instagram",

  // ---- Export page ----
  "export.back": "Back to the analyzer",
  "export.badge": "Official Instagram method — safe and complete",
  "export.title": "Export your Instagram lists",
  "export.description":
    "Step by step to download the official Instagram file with the complete list of who follows you and who you follow — on computer or phone, with no limit and no risk.",
  "export.tabDesktop": "On computer",
  "export.tabMobile": "On phone",
  "export.videoText":
    "Prefer to watch before doing it? I recorded a full tutorial showing every screen on the computer, from start to the downloaded file.",
  "export.videoButton": "Watch the tutorial on YouTube",
  "export.videoAria": "Watch the video tutorial on YouTube (opens in a new tab)",
  "export.recommended":
    "Recommended: doing it on the computer is even better — the screen is bigger, you check each option calmly and the file lands right on your PC, ready to be uploaded here.",
  "export.recommendedLabel": "Recommended:",
  "export.stepsDesktopAria": "steps to export on the computer",
  "export.stepsMobileAria": "steps to export on the phone",
  "export.finalAria": "export result",
  "export.zipSectionTitle": "Already downloaded the .zip? See how to get to the files",
  "export.zipSectionText":
    "Instagram sends everything inside a compressed file. Follow these steps to extract it and find the .json files with the lists.",
  "export.zipStepsAria": "steps to extract the downloaded file",
  "export.ctaTitle": "Already downloaded the file?",
  "export.ctaText1": "Go back to the analyzer and upload the files",
  "export.ctaText2": "and",
  "export.ctaText3": "to find out who doesn't follow you back.",
  "export.ctaButton": "Analyze my lists",
  // Desktop steps
  "export.d1.title": "Open instagram.com in the browser",
  "export.d1.text":
    "Go to instagram.com and log in to your account. On the computer the path is the same as on the phone, but you can see and click everything at your own pace.",
  "export.d2.title": "Go to Settings",
  "export.d2.text":
    "Click \"More\" (☰) in the bottom left corner and then \"Settings\". Next, click \"Accounts Center\" (Meta).",
  "export.d3.title": "Open \"Download your information\"",
  "export.d3.text":
    "In the Accounts Center, click \"Your information and permissions\" → \"Download your information\" → \"Create export\".",
  "export.d4.title": "Select the profile and destination",
  "export.d4.text":
    "Choose your Instagram profile and check \"Download to device\" — this way the file becomes available for download in the same browser.",
  "export.d5.title": "Keep only \"Followers and following\" checked",
  "export.d5.text":
    "Click \"Customize information\", uncheck every option that comes checked and keep only \"Followers and following\". Then save and go back.",
  "export.d6.title": "Choose the period and start the export",
  "export.d6.text":
    "Back on the previous screen, under \"Period\" choose the desired date. Keep the JSON format and click \"Start export\".",
  "export.d6.tip":
    "Recommended: select \"All time\" for the period. That way you get the complete list of everyone who follows you and who you follow — choosing a more recent date leaves older profiles out of the lists.",
  "export.d7.title": "Download the .zip when it's ready",
  "export.d7.text":
    "Instagram notifies you by e-mail/notification (in minutes, up to 48h). On the computer the download appears on the export screen itself — just click and you can already drag the files into the analyzer.",
  // Mobile steps
  "export.m1.title": "Open Instagram on your phone",
  "export.m1.text":
    "In the Instagram app, tap your profile picture in the bottom right corner to open your profile.",
  "export.m2.title": "Go to Settings",
  "export.m2.text":
    "Tap the ☰ menu in the top right corner and then \"Accounts Center\" (or \"Settings and privacy\").",
  "export.m3.title": "Open \"Export your information\"",
  "export.m3.text":
    "In the Accounts Center, tap \"Your information and permissions\" → \"Export your information\" → \"Create export\".",
  "export.m4.title": "Select the profile and destination",
  "export.m4.text":
    "Choose your Instagram profile and then tap \"Export to device\".",
  "export.m5.title": "Keep only \"Followers and following\" checked",
  "export.m5.text":
    "Tap \"Customize information\", uncheck every option that comes checked and keep only \"Followers and following\". Then tap save/back.",
  "export.m6.title": "Choose the period and export",
  "export.m6.text":
    "Back on the previous screen, under \"Period\" choose the desired date. Keep the JSON format and tap \"Start export\". Instagram notifies you by e-mail/notification when the file is ready (minutes, up to 48h). Download the .zip.",
  "export.m6.tip":
    "Recommended: select \"All time\" for the period. That way you get the complete list of everyone who follows you and who you follow — choosing a more recent date leaves older profiles out of the lists.",
  // ZIP steps
  "export.z1.title": "Find the downloaded .zip",
  "export.z1.text":
    "On the computer, it's usually in the \"Downloads\" folder (a name like \"instagram-yourusername-data.zip\"). On the phone, look in the \"Files\" or \"My Files\" app, in the downloads folder.",
  "export.z2.title": "Extract the .zip",
  "export.z2.text":
    "On Windows: right-click the file → \"Extract All...\" → \"Extract\". On Mac: double-click the .zip and the folder appears next to it. On the phone: tap the .zip and choose \"Extract\" or \"Unzip\".",
  "export.z3.title": "Open the folders until you reach the files",
  "export.z3.text":
    "Inside the extracted folder, open the \"connections\" folder and then \"followers_and_following\" (in some files the path already starts directly at \"followers_and_following\").",
  "export.z4.title": "Grab the two .json files",
  "export.z4.text":
    "Inside you'll find followers_1.json (who follows you) and following.json (who you follow). Those are the two you upload to the analyzer — if there are followers_2.json, followers_3.json etc., you can upload them all.",
  "export.z4.tip":
    "Can't open the .json to check? That's normal — these files don't open as plain text. No need to open them: just upload them straight to the analyzer.",
  "export.final.title": "Done! You have both complete lists",
  "export.final.text":
    "Inside the \"followers_and_following\" folder are the files followers_1.json (who follows you) and following.json (who you follow) — complete, with no quantity limit.",

  // ---- Requests page (/pedidos) ----
  "requests.back": "Back to the analyzer",
  "requests.title": "Follow requests",
  "requests.description":
    "Upload the Instagram follow requests file and open each profile that hasn't accepted your request yet.",
  "requests.hint1": "In the file downloaded from Instagram, look in \"Followers and following\" for the file",
  "requests.hintOr": "(or",
  "requests.hintLink": "How to download →",
  "requests.label": "Sent requests",
  "requests.countSingular": "request",
  "requests.countPlural": "requests",
  "requests.placeholder": "Drag the file here, upload it or paste the requests list…",
  "requests.loadAria": "Upload requests file",
  "requests.loadFile": "Upload file",
  "requests.exportList": "Export list",
  "requests.clear": "Clear",
  "requests.notFound":
    "No requests found. Use the pending_follow_requests (or recent_follow_requests) file from the \"Followers and following\" folder, or the whole Instagram .zip.",
  "requests.readError": "Could not read the file.",
  "requests.statPending": "Pending follow requests",
  "requests.statUnique": "Unique profiles in the list",
  "requests.listTitle": "Profiles with a pending request",

  // ---- FAQ ----
  "faq.back": "← Back to the analyzer",
  "faq.badge": "Quick answers to the most common questions",
  "faq.title": "Frequently asked questions",
  "faq.subtitle":
    "Everything people usually ask about the analyzer — privacy, Instagram files, split lists, deactivated profiles and more.",
  "faq.footer1": "Didn't find your answer? See the",
  "faq.footerPrivacy": "Privacy Policy",
  "faq.footerOr": "or the",
  "faq.footerTerms": "Terms of Use",
  "faq.footerOr2": ", or",
  "faq.footerBack": "go back to the analyzer",
  "faq.q1": "Does the site save my lists or my data?",
  "faq.a1":
    "No. All processing happens inside your browser — the lists never leave your device and no server receives anything. When you close or reload the page, everything you pasted is automatically erased. See more in the Privacy Policy.",
  "faq.q2": "Do I need to log in or create an account?",
  "faq.a2":
    "No. The site never asks for your e-mail, your Instagram password or any sign-up. If any site asks for your password to analyze followers, be suspicious — this site will never ask.",
  "faq.q3": "How do I get my followers lists?",
  "faq.a3":
    "Through Instagram's own official export. We have a step-by-step guide showing how to request the file and how to get to the .json files inside the .zip: see how to export from Instagram →",
  "faq.q4": "What does “don't follow you back” mean?",
  "faq.a4":
    "These are the profiles that appear in who you follow, but don't appear in who follows you. In other words: you follow these accounts, but they don't follow you back.",
  "faq.q5": "I have more than 10 thousand followers and the list came split into several files. Now what?",
  "faq.a5":
    "That's normal: Instagram splits followers into parts of up to 10 thousand — followers_1.json, followers_2.json, followers_3.json… Upload them all together in the \"Who follows you\" box (hold Ctrl or Shift and click each file). That way the count comes out right — if a file is missing, the result will be wrong.",
  "faq.q6": "Why does Instagram show “This page isn't available” when I open a profile?",
  "faq.a6":
    "That usually means the profile was deactivated or deleted — in that case, it's not someone who stopped following you (Instagram only removes the account from the lists in a future export). It can also be a @ that changed its name. The list is just a snapshot of the day the file was generated.",
  "faq.q7": "Why don't profile pictures show up?",
  "faq.a7":
    "Instagram blocks other sites from accessing profile pictures, so there's no reliable way to display them here. That's why each profile gets an automatic icon with the @'s initial in a colored circle — the color is always the same for the same profile, which helps you recognize it in the list.",
  "faq.q8": "Do you do automatic unfollow or follow?",
  "faq.a8":
    "No. That would require asking for your password and using automation, which breaks Instagram's rules and usually leads to blocks or even account suspension. The site only analyzes the lists you upload — it doesn't act on your account in any way.",
  "faq.q9": "Can I see the follow requests I haven't accepted yet?",
  "faq.a9":
    "Yes! We have a dedicated tool for that: see pending requests → It reads the requests file from the official export and shows who is still waiting for your approval, with search and a browsable list.",
  "faq.q10": "Is the site official from Instagram?",
  "faq.a10":
    "No. It's an independent project, not affiliated with Instagram or Meta. We only use the files Instagram itself gives you when you request your data — nothing is looked up outside your device.",
  "faq.q11": "Does it work on the phone?",
  "faq.a11":
    "Yes. The site works in any browser, on computer and phone. Exporting the files can also be done from the phone — the guide at /exportar has a specific tab with the steps on the phone.",
  "faq.q12": "How much does it cost?",
  "faq.a12":
    "Nothing. The site is free and has no paid plan, subscription or third-party ads. We don't ask for payment for anything.",

  // ---- Privacy ----
  "privacy.back": "← Back to the analyzer",
  "privacy.badge": "Your lists never leave your device",
  "privacy.title": "Privacy Policy",
  "privacy.intro":
    "Effective as of September 29, 2026. In short: we collect nothing — no lists, no e-mails, no information about you.",
  "privacy.s1.title": "1. No data is sent to servers",
  "privacy.s1.p1":
    "The entire site works inside your own browser. The lists of followers and who you follow are read, compared and displayed locally, on your device. They are never transmitted to any server of ours or of third parties.",
  "privacy.s1.p2":
    "When you close or reload the page, everything you pasted is automatically erased — there is no database with your information.",
  "privacy.s2.title": "2. We don't ask for sign-up, login or e-mail",
  "privacy.s2.p1":
    "The site has no accounts, doesn't ask for your Instagram password and doesn't ask for your e-mail. No form of yours is stored anywhere.",
  "privacy.s3.title": "3. The files you upload",
  "privacy.s3.p1":
    "Instagram files (followers_1.json, following.json and similar) are opened only in your browser, to extract the usernames. That file is never sent to the internet — the reading happens entirely on your device.",
  "privacy.s4.title": "4. Cookies and tracking",
  "privacy.s4.p1":
    "The site doesn't use analytics, advertising or tracking cookies. We don't install third-party metrics tools that collect data about you.",
  "privacy.s5.title": "5. Sharing with third parties",
  "privacy.s5.p1":
    "Since no personal data is collected, there's also nothing to share, sell or pass on to anyone.",
  "privacy.s6.title": "6. Your rights",
  "privacy.s6.p1":
    "Since we don't collect or store personal data, there's no information of yours to consult, correct or delete — because nothing is kept. You keep full control: what you paste on the site exists only in your browser's memory and disappears when the page is closed.",
  "privacy.s7.title": "7. Changes to this policy",
  "privacy.s7.p1":
    "If the way the site works ever changes to the point of collecting data, this page will be updated and the new effective date will appear here.",
  "privacy.footer1": "Still have questions? Check the",
  "privacy.footerFaq": "frequently asked questions",
  "privacy.footerOr": "or read the",
  "privacy.footerTerms": "Terms of Use",

  // ---- Terms ----
  "terms.back": "← Back to the analyzer",
  "terms.badge": "Free and open use, with transparency about limits",
  "terms.title": "Terms of Use",
  "terms.intro":
    "Effective as of September 29, 2026. By using the site, you agree to what's described below.",
  "terms.s1.title": "1. What the site does",
  "terms.s1.p1":
    "The site compares two lists you provide yourself — who follows you and who you follow — and shows who's in one and not in the other. Everything happens in your browser, with no data sent. It also helps organize the list of still-pending follow requests.",
  "terms.s2.title": "2. Independent site",
  "terms.s2.p1":
    "This site is not affiliated with, sponsored by or endorsed by Instagram or Meta. \"Instagram\" is a Meta Platforms trademark, mentioned here only to indicate the origin of the analyzed files.",
  "terms.s3.title": "3. What the site doesn't do",
  "terms.s3.p1":
    "The site doesn't ask for your password, doesn't access your account, doesn't do automatic \"unfollow\" or follow, doesn't verify profiles in bulk and doesn't consult Instagram on your behalf. No action is taken on your account — we only analyze the files you upload.",
  "terms.s4.title": "4. Provided as is",
  "terms.s4.p1":
    "The tool is offered for free, \"as is\". We strive for accurate counts, but we don't guarantee error-free results — so before making any decision (like unfollowing someone), it's worth checking the profile by opening it on Instagram.",
  "terms.s5.title": "5. User responsibility",
  "terms.s5.p1":
    "Use of the site is at your own risk. You're responsible for the lists you upload and for how you use the results. Remember that who you decide to follow or unfollow is your choice — the site only points out the difference between the lists.",
  "terms.s6.title": "6. Limitation of liability",
  "terms.s6.p1":
    "To the maximum extent permitted by law, we're not liable for damages, losses or consequences arising from the use (or inability to use) of the site, including any limitations imposed by Instagram on those who make heavy use of opening profiles.",
  "terms.s7.title": "7. Changes",
  "terms.s7.p1":
    "We may update, change or discontinue the site at any time, and adjust these terms when necessary. Important changes will be reflected on this page with the new effective date.",
  "terms.footer1": "Have questions? See the",
  "terms.footerFaq": "frequently asked questions",
  "terms.footerOr": "or the",
  "terms.footerPrivacy": "Privacy Policy",

  // ---- Error / 404 ----
  "error.title": "This page didn't load",
  "error.body": "Something went wrong on our end. You can try refreshing or head back home.",
  "error.tryAgain": "Try again",
  "error.goHome": "Go home",
  "notfound.title": "Page not found",
  "notfound.body": "The page you're looking for doesn't exist or has been moved.",
  "notfound.goHome": "Go home",
};

export const messages: Record<"pt" | "en", Record<MessageKey, string>> = { pt, en };
