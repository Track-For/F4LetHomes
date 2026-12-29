# 4Let Homes · Etapa final · Alterações de 21/11/2026

Tudo aplicado direto no painel da Stays e conferido no site público (www.f4let.com) logo depois de salvar.

## 1. SEO técnico

Auditoria de título, description, H1 e canonical das 26 URLs do sitemap, nos 3 idiomas (78 páginas). Script em `scratchpad/seo.py`.

| Item | Antes | Depois |
|---|---|---|
| Grupo PK01J (Residencial Santo Antônio, Praia Grande) | Página sem `<title>` e com H1 vazio em PT/EN/ES | "4let Residencial Santo Antônio" nos 3 idiomas |
| Títulos EN/ES de 9 anúncios | "Standard - 01/02/03", "4let - Chalés Sonho de Verão - Standard" (4 iguais), "4let Pousada Colina Standard 03", Verano sem código | Iguais ao PT: VA05I, WU01I, WX01I, HZ01J (Colina), ZJ01I, ZJ02I, ZJ04I, ZJ06I (Chalés), VA09I (Verano T1905) |
| Política de Cancelamento EN/ES | Texto em português nas 3 línguas; título ES em português | Texto traduzido para inglês e espanhol, mesma formatação e imagem; títulos "Cancellation Policy" e "Política de Cancelación" |
| Termos e Condições EN/ES | `<title>` e H1 em português | "Terms and Conditions" e "Términos y Condiciones" |
| Política de Privacidade EN/ES | `<title>` e H1 em português | "Privacy Policy" e "Política de Privacidad" |
| Meta description de Cancelamento, Termos e Privacidade | Vazia | Escrita nos 3 idiomas |

Textos das traduções da Política de Cancelamento: `paginas/cancelamento-en.html` e `paginas/cancelamento-es.html`.

Já tinham description antes desta rodada: home (3 idiomas), Sobre nós, anúncios e grupos.

## 2. Não dá para corrigir pelo painel (limitação da Stays)

- **Sitemap e robots.txt** são gerados pela Stays. A URL `/pt/home` (vazia) entra no sitemap automaticamente.
- **Sobre nós** tem um `<h1>` vazio vindo do modelo da página, além do H1 do conteúdo. Efeito pequeno; corrigir exige reescrever o HTML do bloco. Fica para a modernização visual.
- **Contato** não tem campo de SEO (página do sistema).

## 3. Pendente, mas sem depender do Lucio

- **DNS GoDaddy (SPF + DKIM Mandrill):** registros prontos em `marco-intermediario/correcoes-2026-11-19.md`. Falta o login na GoDaddy (feito pelo Luiz no navegador).
- **Texto de Termos e Privacidade em EN/ES:** os títulos já estão traduzidos, o corpo segue em português. Termos só depois de corrigir o "88h".
- **Sobre nós** usa foto hospedada no Unsplash (link externo). Trocar por foto da biblioteca da Stays na modernização.

## 4. Nova home (visual do protótipo) montada na Stays, ainda inativa

- **Hotsite novo:** "Nova home (prévia do protótipo)", ID `6b02434e7bd7fe01b0baa537`, URL `/nova-home-previa`. Está **inativo**: o público recebe 404. A home atual não foi tocada.
- **Conteúdo:** um único bloco "HTML - Inserção de código" com abertura (4 fotos que se alternam), busca, faixa de cidades, edição de verão, 5 destinos, "como funciona", destaque da serra, diário "Viva a Experiência", chamada para proprietários e créditos das fotos. Textos em PT/EN/ES, trocados pelo `lang` da página.
- **Busca:** envia para a busca oficial da Stays (`/{idioma}/search` com `groups[]`, `from`, `to`, `persons`). Testado: datas AAAA-MM-DD funcionam, e campos vazios mostram todos os 6 empreendimentos.
- **Fotos:** 10 imagens otimizadas na pasta `NovaHome2026` do Gerenciador de mídias (`/media/<id>`). Originais em `nova-home/img/`.
- **Código:** `nova-home/bloco-final.html` (é o que está no ar no hotsite). CSS restrito a `#h4l`. O bloco de ajustes no final compensa o `html{font-size:10px}` e o `.row` do Bootstrap da Stays.
- **Diferenças em relação ao protótipo:** o cabeçalho e o rodapé são os da Stays (não dá para trocar só nesta página); a área do proprietário com dados fictícios ficou de fora; a chamada para proprietários leva à página de Contato até o formulário do Anexo I existir.
- **Para publicar:** ativar o hotsite para revisão por link e, depois da aprovação, trocar a home (mover o bloco para o hotsite Homepage ou definir este como página inicial).

## 5. Identidade visual aplicada no site inteiro (no ar)

- **Onde:** Editor do site → Editar HTML → `head_section` (antes vazio). Código em `identidade/head_section.html`; a versão de teste fica em `identidade/head_section-modo-teste.html`.
- **O que muda:** fonte Jost, fundo creme (#fcfaf6), texto e botões em marrom-escuro (#2b231d), menu em caixa alta espaçada, cantos retos em botões, campos, cartões e janelas, rodapé escuro, ícones e etiquetas na paleta. Disposição das páginas intacta.
- **Testado antes de ligar:** home, busca com datas, página de anúncio com painel de reserva, etapa de identificação do checkout.
- **Como desfazer:** apagar o conteúdo do `head_section` e salvar. Para ver o visual antigo só no seu navegador: abrir qualquer página com `?id4l=0` (e `?id4l=1` para voltar).

## 6. Página para proprietários (no ar)

- **Endereço:** www.f4let.com/pt/proprietarios (também /en e /es). Hotsite "Proprietários", ID `6b0249551eab8c5e59953b36`, ativo, com SEO nos 3 idiomas.
- **Conteúdo:** abertura, "O que fazemos" (canais Airbnb/Booking.com/Decolar e site, Central de Reservas e concierge, documentação de check-in, manutenção), destinos, 3 passos e contato por WhatsApp (31) 99680-2468 e e-mail reservas.br@f4let.com. Só fatos do site, do painel e do texto "Sobre nós"; nada de comissão ou números.
- **Código:** `proprietarios/bloco-proprietarios.html`.
- **Falta:** o formulário do Anexo I (até 5 fotos, aviso de privacidade, envio ao e-mail do Lucio) precisa de um serviço externo que receba arquivos; a página ainda não está no menu; a chamada da nova home ainda aponta para Contato.

## 7. Nova home no ar (substitui a home antiga)

- Um bloco "HTML - Inserção de código" foi adicionado ao hotsite **Homepage** (o último da lista). Ele mostra a home do protótipo de ponta a ponta e esconde por CSS os 6 blocos antigos (`data-block-id` 60c0c603…, 6a6b5fb8…, 6abd0adb…, 6a6a4bcb…, 6a7f3a6b…, 6afee07c…), que continuam salvos.
- **Desfazer:** apagar esse último bloco HTML da Homepage; a home antiga volta inteira.
- Código: `nova-home/bloco-home-producao.html` (+ regra de largura total no fim). Botão de proprietários aponta para /proprietarios.
- Testado no ar: PT e EN, abertura de ponta a ponta, busca com destino (Gostoso → 2 unidades).

## 8. Cabeçalho e rodapé como no protótipo (no ar)

- No `head_section` (código em `identidade/head_section.html`; versão anterior em `head_section-v2-backup.html`).
- **Cabeçalho (computador):** largura total, menu à esquerda, logo oficial no centro, idioma/favoritos/chat/login à direita. Na home fica transparente sobre a foto, com logo branco, e ganha fundo claro ao rolar. No celular segue o menu da Stays.
- **Rodapé:** fundo claro, linha fina, títulos pequenos em caixa alta, marca "4LET HOMES" grande e linha de copyright.
- Conferido na home (topo e rolando) e na busca.
- Degradê preto suave (160 px) só no topo da home, atrás do cabeçalho transparente; some ao rolar. "HOME" ativo em branco sobre a foto; contador de favoritos sem o quadrado claro.

## 9. Cabeçalho novo em todas as larguras

- Antes, abaixo de 992 px (meia tela, tablet, celular) aparecia o cabeçalho da Stays. Agora: 768–991 px com o mesmo desenho compacto; celular com menu à esquerda, logo no centro, favoritos/chat à direita. Backup anterior em `identidade/head_section-v3-backup.html`.
- Não testado em tela estreita: a janela do Chrome não encolhe pelo controle remoto e o site bloqueia iframe.

## 10. "Buracos" na home (pedido do cliente)

- Causa: na "edição de verão" a foto grande era retrato 4:5 (cerca de 1000 px de altura, quase só céu) e o texto ao lado começava com recuo de 140 px, deixando um vazio grande.
- Ajuste no bloco da home (fim do código): foto grande em 3:2 com enquadramento na praia, texto e foto menor (16:9) centralizados ao lado. Só em telas acima de 860 px; no celular segue empilhado.

- Botão "Encontrar hospedagem" removido da abertura (hero) da home, a pedido.

## 11. Página de busca (lista de hospedagens) no visual da home

- **Onde:** fim do `head_section` (código em `identidade/head_section.html`; versão anterior em `identidade/head_section-v4-backup.html`). Vale só para a página de busca (`body.__page_search`); o funcionamento da Stays não mudou.
- **Layout:** página mais larga (até 1360 px), filtros num painel creme com campos em linha fina, fixos ao rolar (telas grandes).
- **Título:** "Encontramos X unidades" grande e leve, com a linha de noites em caixa alta pequena.
- **Cartões:** sem caixa, separados por linhas finas; foto maior (40% da largura) com zoom suave ao passar o mouse; nome em 26 px; tipo (Pousada, Chalé) em caixa alta pequena; etiqueta "quartos restantes" com borda fina em vez do verde; comodidades em cinza com ícones discretos; "Veja mais amenities" como link sublinhado.
- **Preço e botão:** preço em 30 px abaixo do texto; a seta virou o botão "Ver detalhes" ("View stay" / "Ver alojamiento" em EN/ES).
- **Ajustes após conferir:** o par "Veja mais/Veja menos" aparecia junto (corrigido) e o botão ocupava a largura toda (agora do tamanho do texto).
- **Conferido no ar:** busca com todos os destinos (6 unidades), PT.
- **Não testado:** celular (a janela do Chrome não encolhe pelo controle remoto) e a busca com datas preenchidas.

## 12. Pauta do café com o Lucio (27/11)

1. **Tarifas a partir de 15/12/2026.** 12 anúncios ficam sem diária e somem da busca um dia depois da entrega prevista. Lista em `marco-intermediario/revalidacao-stays.md`. Maior urgência.
2. **Mercado Pago em modo teste.** Credenciais TEST- e só cartão. Sem credenciais de produção não há venda direta. Perguntar também se querem Pix.
3. **Termos:** horário correto no lugar de "88h".
4. **Pedra Baleia:** calendário bloqueado até out/2027. Quais datas podem abrir? E o nome: "Single" em PT, "Double/Duplo" em EN/ES. Qual é o certo?
5. **Rio das Ostras:** quando entra o anúncio e uma foto da cidade.
6. **Cerro Corá:** o mini banner usa a foto da piscina do Verano (Natal). Pedir foto da serra.
7. **Área do proprietário:** o plano Stays inclui acesso do proprietário (extrato e calendário)?
8. **Entrega final:** confirmar 14/12/2026 (data do pedido P00001 no Odoo) e as 3 propriedades + datas para o teste de busca (Anexo I, item b).
9. **Extra opcional:** tracking com GTM + GA4, fora do contrato. Antes, confirmar se a Stays aceita a tag no site inteiro.

## 13. Páginas de anúncio e de empreendimento no visual da home (22/11)

- **Onde:** fim do `head_section` (código em `identidade/reserva.css`; versão anterior em `identidade/head_section-v5-backup.html`). Vale para `/apartment/...` e `/building/...`; o funcionamento da reserva não mudou.
- **Galeria:** fotos mais altas (até 580 px) e setas em círculo claro, sem a fileira de pontinhos. Quando há uma foto só (caso do Residencial Santo Antônio), ela ocupa a largura do conteúdo em vez de deixar metade da tela vazia.
- **Colunas:** conteúdo até 1360 px, texto à esquerda e painel de reserva de 400 px à direita, fixo ao rolar.
- **Empreendimento:** "Escolha a unidade" logo abaixo do título, com cartões no estilo da busca (foto, tipo, comodidades, preço e botão "Ver detalhes"); painel "Consulte datas e preços" à direita. Textos em PT/EN/ES.
- **Anúncio:** título grande e leve, características em etiquetas com borda fina, descrição mais legível, regras em lista com "sim" em verde-claro e "não" em terracota, comodidades com marcador discreto, camas em cartões retos.
- **Painel de reserva:** preço grande, campos com linha fina, botão "Reserve já" em destaque, subtotal alinhado, E-mail/Chat discretos e comparação com Airbnb/Expedia em cinza.
- **Conferido no ar:** PK01J (PT), ZI01I (EN) e PK03J com datas preenchidas (subtotal e "Reserve já").
- **Não testado:** celular e tablet (a janela do Chrome não encolhe pelo controle remoto).

## 14. Busca: cartões reorganizados (22/11)

- **Onde:** fim do `head_section` (código em `identidade/busca-v2.css`; versão anterior em `identidade/head_section-v6-backup.html`).
- **Antes:** o preço caía para baixo do texto, a coluna de texto ficava estreita (comodidades quebrando em 3 linhas) e a foto esticava até ~530 px de altura.
- **Agora (telas a partir de 1200 px):** foto (36%) | informações | preço e "Ver detalhes" numa coluna de 200 px separada por linha fina, alinhados embaixo. Comodidades em 2 colunas; endereço menor. Cartões com ~290 px de altura.
- **768–1199 px:** foto e informações lado a lado, preço e botão em linha embaixo do texto. Celular: igual ao anterior (empilhado).
- **Conferido no ar:** busca com datas (PT), incluindo "Veja mais / Veja menos amenities".
- **Não testado:** tablet e celular.

## 15. Rodapé reorganizado (22/11)

- **Onde:** fim do `head_section` (código em `identidade/rodape-v2.css`; versão anterior em `identidade/head_section-v7-backup.html`). Vale para o site inteiro.
- **Causa do Instagram deslocado:** o modelo da Stays tem 4 colunas e a 2ª está vazia, empurrando o ícone para o meio da tela, sem título.
- **Agora:** 3 colunas alinhadas: Menu | Contatos | Redes sociais + Pagamento (títulos em PT/EN/ES). Instagram virou botão quadrado com "@4lethomes" ao lado, que escurece ao passar o mouse. Formas de pagamento em selos do mesmo tamanho; o logo da Cielo, antes branco e invisível, agora aparece. Ícones de contato alinhados. Linha de copyright com espaço para o botão do WhatsApp não cobrir o "powered by".
- **Celular:** colunas empilhadas, alinhadas à esquerda (não testado).
- **Conferido no ar:** PK01J (PT).

## 16. Sobre nós e Contato no visual do site (22/11)

**Sobre nós** (Editor do site → Páginas → Sobre nós, conteúdo PT/EN/ES reescrito; CSS no `head_section`)
- Antes: bloco com estilos fixos no texto (azul, Arial, cantos arredondados, faixas coloridas) e foto do Unsplash.
- Agora: mesmos textos, no visual da home: abertura com título grande e foto da piscina do Verano Ponta Negra; faixa com 3 dados (2018 · São Paulo/SP · Site e Booking.com); bloco "Cuidamos de toda a jornada do hóspede" com foto da Pousada Colina; 4 etapas numeradas (Reservas, Check-in, Suporte, Check-out); frase de fechamento com botões "Ver acomodações" e "Fale conosco".
- Fotos: dos próprios anúncios na Stays (`/image/d235/...`), sem link externo nem exigência de crédito.
- Código: `sobre/sobre-pt.html`, `sobre-en.html`, `sobre-es.html`. Conteúdo antigo: `sobre/backup-sobre-{pt,en,es}.html`.

**Contato** (só CSS; página do sistema)
- Título "Fale com a 4let" (EN "Get in touch", ES "Hable con nosotros") com subtítulo, no lugar de "ENTRE EM CONTATO CONOSCO!".
- Painel "Atendimento" à esquerda com as duas perguntas e "Prefere falar agora?" com WhatsApp e e-mail; formulário à direita com campos em linha fina e botão "Enviar mensagem" largo.

- CSS em `identidade/sobre-contato.css`; versão anterior do head_section em `identidade/head_section-v8-backup.html`.
- Conferido no ar: Sobre nós PT/EN/ES e Contato PT. Não testado no celular.

## 17. Proprietários: correções de layout (22/11)

- **Onde:** fim do `head_section` (código em `identidade/proprietarios-v2.css`; versão anterior em `identidade/head_section-v9-backup.html`). O bloco do hotsite não foi alterado.
- **Bug corrigido:** o título "Vamos conversar sobre o seu imóvel" (bloco escuro final) estava invisível: a regra antiga `[id^=C] h2` do head_section pintava o título de marrom sobre fundo marrom.
- **Layout:** a página saía numa caixa de ~1110 px (contêiner do hotsite). Agora ocupa a largura total como a home: abertura mais alta (até 820 px) e alinhada a 1360 px, bloco escuro de ponta a ponta, bloco de destinos mais compacto (1280 px, texto com menos recuo), títulos no peso leve do site.
- **Conferido no ar:** PT. Não testado no celular.

## 18. Checkout no visual da home (22/11)

- **Onde:** fim do `head_section` (código em `identidade/checkout.css`; versão anterior em `identidade/head_section-v10-backup.html`). Vale para `/customer/{idioma}/booking` (`body.__page_booking`). Só CSS: campos, validação e pagamento da Stays não mudaram.
- **Título** "Finalize sua reserva" (EN "Complete your booking", ES "Finalice su reserva").
- **Formulário:** painéis brancos com borda fina e numeração automática (01 Dados pessoais, 02 Hóspedes; os blocos seguintes numeram sozinhos), rótulos em caixa alta pequena, campos de 48 px no padrão do site, seleções sem caixa dupla, campos travados em creme. Aviso de erro em terracota discreto (antes verde forte). Botão "Continuar" grande, à direita.
- **Resumo da reserva:** cartão fixo ao rolar (400 px), foto, nome, datas e hóspedes, valores alinhados e "Total da reserva" em destaque (32 px).
- Também: o texto das seleções (bootstrap-select) deixou de sair em caixa alta no site inteiro (corrige o "EMAIL" da página de Contato).
- **Conferido no ar:** etapa de dados pessoais e hóspedes, PT, logado. Testado antes com CSS temporário na aba.
- **Não testado:** etapa de pagamento (exige preencher e enviar os dados), versão deslogada, EN/ES e celular.

## 19. Proprietários: imóvel em qualquer cidade (22/11)

- Seção de destinos reescrita (PT/EN/ES) no bloco do hotsite Proprietários: "Onde já estamos" · "Seu imóvel pode estar em qualquer cidade", texto dizendo que a 4let abre novas cidades, lista das cidades atuais com a linha final "Sua cidade · Novo destino" e botão "Cadastrar imóvel em outra cidade" (leva ao bloco de contato).
- Descrição de SEO do hotsite trocada nos 3 idiomas (antes citava só Natal, Gostoso, Cerro Corá, BH e Praia Grande).
- Código: `proprietarios/bloco-proprietarios.html`; versão anterior em `proprietarios/bloco-proprietarios-v1-backup.html`. Conferido no ar (PT).

## 20. Acomodações abrem na mesma aba (22/11)

- A Stays abre os cartões da busca e as unidades do empreendimento em nova aba (`target="_blank"`). Um script no fim do `head_section` (`identidade/mesma-aba.html`) faz o clique comum abrir na mesma aba, mantendo o endereço (com datas e hóspedes). Ctrl/Cmd+clique continua abrindo em nova aba. Vale só para links internos de `/apartment/` e `/building/`.
- Versão anterior do head_section: `identidade/head_section-v11-backup.html`.
- Conferido no ar: busca → empreendimento e empreendimento → unidade, ambos na mesma aba.

## 21. Home: nova disposição da "edição de verão" (22/11)

- **Onde:** fim do `head_section` (código em `identidade/home-edicao-v2.css`; versão anterior em `identidade/head_section-v12-backup.html`). O bloco da home não foi alterado; a regra só vale acima de 860 px (celular segue empilhado).
- **Antes:** foto grande à esquerda; título, texto e foto menor empilhados à direita, o que deixava espaços vazios.
- **Agora:** linha de abertura com "Temporada 2026/27 / A edição de verão" à esquerda e o texto + "Ver todas as acomodações" à direita; abaixo, as duas fotos lado a lado com a mesma altura (Gostoso 2/3, Forte dos Reis Magos 1/3), legendas mantidas.
- **Desfazer:** apagar o último bloco `<style>` do head_section (volta a versão do item 10).
- Cópia do HTML da home no ar antes da mudança: `nova-home/home-no-ar-2026-11-22.html` (o arquivo `bloco-home-producao.html` não tem o ajuste do item 10, feito direto no painel).

## 22. Home: animações de entrada e parallax (22/11)

- **Onde:** fim do `head_section` (código em `identidade/home-efeitos.html`; versão anterior em `identidade/head_section-v13-backup.html`). Só roda na home (`body.__page_index`).
- **Entrada:** título, textos, cartões de destinos, passos, diário e chamada para proprietários aparecem com fade + deslize de baixo para cima ao entrar na tela, em sequência (110 ms entre itens do mesmo grupo). As fotos da edição de verão e da serra se revelam com uma faixa da cor do fundo que se recolhe.
- **Parallax:** a foto do topo se move a 35% da rolagem e o título do topo sobe e esmaece ao rolar; as fotos da edição de verão, da serra e dos cartões de destinos deslizam levemente dentro da moldura.
- **Acessibilidade:** quem tem "reduzir movimento" ligado no sistema vê a página parada; sem JavaScript, tudo aparece normalmente (as classes só são aplicadas pelo script).
- **Correção no mesmo dia:** a classe `in` usada pela animação coincidia com `.hero .in` da home e sobrepôs o título e a linha "Hospedagem por temporada" por alguns minutos; corrigido com uma regra no fim do head_section.
- **Desfazer:** apagar os blocos `<style>`, `<script>` e `<style>` finais do head_section (os três marcados "home: animação de entrada e parallax" e "corrige colisão").
- Conferido no ar (computador, PT). Não testado no celular.

---

## 22/11/2026 (tarde) · Formulário do proprietário (Anexo I, item f)

- **Onde:** hotsite Proprietários (`/i/content-managment/hotsite/6b0249551eab8c5e59953b36`), seção "Cadastro de imóvel" (`#p4l-contato`). Código em `proprietarios/form-cadastro.html`; bloco completo em `proprietarios/bloco-proprietarios-v3.html`. Backup do bloco anterior: `proprietarios/bloco-proprietarios-v3-antes-backup.html`.
- **Campos:** nome, e-mail, telefone/WhatsApp, cidade/UF, endereço ou região, tipo de imóvel, quartos, capacidade de hóspedes, descrição, até 5 fotos (JPG/PNG/WEBP, até 5 MB cada) e aceite do aviso de privacidade (link para `/politica-de-privacidade`). PT/EN/ES.
- **Validação:** campos obrigatórios destacados, e-mail conferido, mensagem de erro e de sucesso ("Cadastro enviado", ao voltar com `?enviado=1`).
- **Envio:** FormSubmit (gratuito, sem conta) para `lucio.risi@vallues.co`, com confirmação automática ao proprietário (`_autoresponse`), modelo em tabela, proteção anti-spam (honeypot + reCAPTCHA do FormSubmit).
- **Fotos:** o FormSubmit limita 10 MB por envio. O formulário reduz cada foto no navegador para JPEG de até 1600 px (~250–400 KB) antes de enviar.
- **Testado no site:** validação com campos vazios; seleção de 3 fotos de 3000×2000 px reduzidas para ~253 KB cada e colocadas nos campos de envio. O envio real foi interceptado, nada foi mandado.
- **Ajuste visual:** espaçamento do campo "Tipo de imóvel" corrigido e publicado (o CSS da Stays zerava o padding do select).
- **Pendente:**
  - **Ativação do FormSubmit:** o primeiro envio dispara um e-mail de confirmação para o Lucio. Até ele clicar, os cadastros ficam retidos (30 dias, sem as fotos). Depois da ativação, trocar o e-mail no `action` pelo código aleatório que o FormSubmit envia.
  - **Aprovação do Lucio:** o Anexo I pede que o serviço de envio seja aprovado por ele, e que o aviso de privacidade seja fornecido por ele.
  - Fazer um envio de teste real depois da aprovação.

## 22/11/2026 (tarde) · Outros itens sem depender do Lucio

### Links internos (Anexo I, item a)
- Varredura de 94 páginas em PT/EN/ES (home, busca, proprietários, privacidade, anúncios, empreendimentos e o que elas linkam) com script próprio.
- **Nenhum link interno quebrado.** Os únicos 404 eram endereços inventados como ponto de partida do teste e um trecho de código lido como link por engano.

### Responsividade (Anexo I, item g)
- Teste em 390 e 768 px (1440 é a tela de trabalho) de: home, busca, empreendimento, anúncio, Contato, Sobre nós, Proprietários e Política de Privacidade. Como o site bloqueia ser aberto em quadro (`X-Frame-Options: DENY`), cada página foi carregada como conteúdo direto (`srcdoc`) num quadro da largura certa.
- **Problema achado e corrigido:** nas páginas de texto (Privacidade, Termos, Cancelamento) o menu móvel fechado da Stays fica fora da tela à direita e criava rolagem lateral (421 px a mais em 390 px). Corrigido com `html.id4l,html.id4l body{overflow-x:clip}` no head_section (`identidade/overflow-fix.html`). Depois disso, nenhuma página rola para o lado nas duas larguras.
- Formulário do proprietário conferido visualmente em 390 px: uma coluna, campos legíveis.
- **Ainda vale** abrir o site num celular de verdade (iPhone e Android) para conferir toque, teclado e o fluxo de reserva.

### GEO básico (cláusula 2.2)
- Dados estruturados JSON-LD (Organization + WebSite) no head_section, em todas as páginas: nome, site, logo, descrição, ano de início (2018), e-mail, telefone, Instagram (@4lethomes), as 5 cidades atendidas e idiomas de atendimento. Código em `identidade/geo-telefones.html`.

### Telefones clicáveis
- No rodapé (e no Contato, quando o número aparece como texto): o (31) 99680-2468 abre o WhatsApp e o (11) 95347-1786 abre a ligação. Conferido no site.

### Menu principal
- Item "Proprietários" / "Owners" / "Propietarios" adicionado ao "Menu Asuperior padrão", apontando para o hotsite Proprietários. Conferido nas três línguas.

### Backups desta etapa
- head_section antes do JSON-LD/telefones: `identidade/head_section-v19-backup.html`; antes da correção de rolagem: `identidade/head_section-v20-backup.html`.

## O que falta do contrato (situação em 22/11/2026, fim da tarde)

**Depende do Luiz:**
- DNS na GoDaddy (SPF/DKIM do Mandrill): fazer o login e aplicar os registros de `marco-intermediario/correcoes-2026-11-19.md`. Depois, testar login e recuperação de acesso (Anexo I, item e).
- Conferir o site num celular de verdade.
- Documentação técnica final para a entrega (este registro serve de base).

**Depende do Lucio:**
- Aprovar o FormSubmit e clicar na ativação; fornecer ou validar o aviso de privacidade do formulário.
- Tarifas a partir de 15/12/2026 (12 anúncios ficam sem diária).
- Credenciais de produção do Mercado Pago (e se quer Pix), para o teste de pagamento (item d).
- Corrigir o "88h" nos Termos; calendário e nome do Pedra Baleia.
- Indicar 3 propriedades e datas para o teste de busca (item b).
- Acesso ao Perfil da Empresa no Google (cláusula 2.2), ou registro de que não é elegível.
- Homologação final por escrito. Depois: cobrar R$ 1.000 e emitir a NF; começam a mensalidade de R$ 200 e a garantia de 30 dias.
- Registrar por escrito o novo prazo (14/12?) e as suspensões por pendências de terceiros (cláusula 4.1).

## 22/11/2026 (noite) · Mercado Pago de produção

- **Risco conferido:** a página de checkout (`/customer/pt/booking`) ainda expõe o access token do Mercado Pago no campo `signature` do `paymentMethods` (hoje `TEST-`, 72 caracteres). O Luiz decidiu não acionar a Stays. Cuidados combinados: registrar com o Lucio que o risco é conhecido, ativar alertas de estorno/pagamento no Mercado Pago e renovar o Access Token em caso de movimento estranho.
- **Conta certa:** as credenciais precisam ser da conta **VALLUESCO LTDA**, não da conta pessoal do Luiz (o dinheiro das reservas vai para a conta dona da aplicação).
- **Bloqueio atual:** na conta Valluesco, o acesso do Luiz (colaborador) não abre a área de integrações/credenciais (erro "Estamos com um problema"). O Luiz vai pedir ao Lucio a permissão de Integrações/Credenciais.
- **Próximos passos quando liberar:** Luiz copia a Public Key e o Access Token de produção e cola em Stays → App Center → Mercado Pago; depois tokenização = Não (aguardando ok), decisão sobre o acréscimo de 4,98%, verificar Pix e testar até a tela de pagamento (Anexo I, item d).

## 22/11/2026 (noite, continuação) · Mercado Pago em produção

- **Feito:** o Lucio liberou o acesso; o Luiz ativou as credenciais de produção da aplicação **VLC-F4LET** (nº 7596280370215606, conta VALLUESCO) e colou Public Key e Access Token na Stays (App Center → Mercado Pago → canal → Configurações de API). O checkout já usa `APP_USR-`.
- **Como está no ar:** só cartão de crédito, até 3x, com acréscimo de 4,98%. O canal da Stays não oferece Pix. Redirecionamento ao ambiente do Mercado Pago = Sim (testei "Não", não mudou nada e voltei).
- **Risco em aberto:** o access token de **produção** aparece no HTML público da página de reserva (campo `signature`). Não há ajuste no painel da Stays nem restrição no Mercado Pago que resolva. O Luiz não quer acionar a Stays.
- **Saídas levantadas (decisão adiada pelo Luiz):**
  - A) Ativar a API Externa da Stays (R$ 95/mês), cobrar por uma função na Vercel que guarda o token, com Checkout Pro (Pix + cartão) e webhook marcando a reserva paga. Em seguida, desativar o canal MP na Stays e renovar as credenciais.
  - B) Desativar o canal MP e cobrar por link de pagamento manual.
- **Teste de pagamento (item d):** chegou ao formulário de dados do hóspede. Falta preencher e clicar em Continuar para ver a tela de pagamento.

## 22/11/2026 (noite) · DNS na GoDaddy (SPF + DKIM do Mandrill)

- O Luiz fez o login na GoDaddy; eu apliquei os registros em Domínios → f4let.com → DNS. O backup do estado anterior está em `dns-godaddy-backup-2026-11-22.md`.
- **SPF (TXT @, editado):** `v=spf1 include:spf.protection.outlook.com include:spf.em.secureserver.net include:spf.mandrillapp.com ~all` (antes: `v=spf1 include:spf.em.secureserver.net ?all`).
- **CNAME criado:** `mte1._domainkey` → `dkim1.mandrillapp.com`.
- **CNAME criado:** `mte2._domainkey` → `dkim2.mandrillapp.com`.
- **Conferido:** os três aparecem no Google DNS (8.8.8.8) e no servidor da GoDaddy (ns23) logo após salvar. Nenhum outro registro foi alterado.
- **Próximo:** testar o código de login e a recuperação de acesso do site (Anexo I, item e) com um Gmail e um Outlook. O código deve chegar na caixa de entrada com `spf=pass` e `dkim=pass`.

## 22/11/2026 (noite) · Calendário da página do imóvel

- **Problema:** na página do imóvel (/apartment), o calendário de datas abria para cima e ficava atrás das fotos da galeria.
- **Causa:** o painel de reserva (`#panelBook`) é *sticky* e prendia o calendário numa camada abaixo da galeria.
- **Correção:** `html.id4l #panelBook{z-index:30}` no fim do head_section. O cabeçalho (z 50) continua por cima. Conferido no site público (4let Verano Ponta Negra).
- **Arquivos:** código em `identidade/calendario-fix.html`; backup anterior em `identidade/head_section-v21-backup.html`.

## 22/11/2026 (noite) · Acesso próprio do Luiz à Stays

- **Problema relatado pelo Lucio:** os usuários que ele criava ("Criar Acesso Básico") não apareciam na lista; com o Gmail do Luiz dava "O Login já pertence a outro usuário!".
- **Causa:**
  - O Gmail já existia como cadastro de **hóspede**, criado nos testes de reserva.
  - A lista de Usuários abre filtrada por administradores (`?admins=1`), e o acesso básico nasce sem permissão. Os usuários existiam, só não apareciam nesse filtro.
- **Feito pelo Luiz,** com o login master, porque o Claude Code bloqueia o assistente de conceder permissão de administrador:
  - Liberou `fhellippe04092001@gmail.com` (e `contato@trackfor.com.br`, se as permissões foram salvas) como **Administrador do sistema**, sem cartão de crédito e sem Financeiro.
- **Teste:** login com o Gmail em janela anônima às 17h55 entrou no painel.
- **A fazer:**
  - Confirmar o acesso ao Editor do site e ao App Center com o usuário próprio.
  - Testar o login do `contato@trackfor.com.br`.
  - Mandar a mensagem ao Lucio pedindo o ok por escrito.
  - No fim do projeto, o Lucio reduz ou remove esses acessos.

## O que falta do contrato (situação em 22/11/2026, noite)

Substitui a lista "fim da tarde" acima.

**Feito hoje à noite (sai da lista):**
- Credenciais de produção do Mercado Pago: aplicadas, o checkout usa `APP_USR-`.
- DNS da GoDaddy (SPF + DKIM do Mandrill): aplicado e conferido no DNS público.
- Calendário sobreposto pelas fotos: corrigido.
- Acesso próprio do Luiz à Stays: liberado.

**Depende do Luiz:**
- **Item e (login e recuperação de acesso):** no site, pedir o código de login de hóspede e a recuperação de senha com um Gmail e um Outlook. Conferir se chega na caixa de entrada com `SPF: PASS` e `DKIM: PASS`. Se não chegar com o DNS certo, o próximo suspeito é a verificação do domínio no Mandrill, que só a Stays faz.
- **Item d (pagamento):** preencher os dados do hóspede no checkout e ir até a tela do Mercado Pago, sem pagar. O teste parou no formulário.
- **Mercado Pago, decisão adiada:**
  - O access token de produção fica exposto no HTML do checkout.
  - Saída A: API Externa da Stays (R$ 95/mês) + função na Vercel + Checkout Pro com Pix.
  - Saída B: desativar o canal e cobrar por link manual.
  - Enquanto isso, ativar os alertas no Mercado Pago da Valluesco e decidir se mantém o acréscimo de 4,98% no cartão.
- Conferir o site num celular de verdade.
- Documentação técnica final para a entrega (este registro serve de base).
- Mandar ao Lucio a mensagem sobre os acessos à Stays.

**Depende do Lucio:**
- Confirmar por escrito os acessos de administrador liberados ao Luiz.
- Aprovar o FormSubmit e clicar na ativação; fornecer ou validar o aviso de privacidade do formulário.
- Tarifas a partir de 15/12/2026 (12 anúncios ficam sem diária).
- Decidir sobre o Pix (o canal da Stays só oferece cartão) e sobre o token exposto (saídas A ou B).
- Corrigir o "88h" nos Termos; calendário e nome do Pedra Baleia.
- Indicar 3 propriedades e datas para o teste de busca (item b).
- Acesso ao Perfil da Empresa no Google (cláusula 2.2), ou registro de que não é elegível.
- Homologação final por escrito. Depois: cobrar R$ 1.000 e emitir a NF; começam a mensalidade de R$ 200 e a garantia de 30 dias.
- Registrar por escrito o novo prazo (14/12?) e as suspensões por pendências de terceiros (cláusula 4.1).

## 22/11/2026 (noite) · Checkout preenche o endereço pelo CEP

- **Pedido do Luiz:** ao digitar o CEP no checkout, preencher o resto do endereço sozinho.
- **Como funciona:** quando o CEP tem 8 dígitos, um script no head_section consulta o ViaCEP (serviço gratuito, sem chave) e preenche Endereço, Bairro, Cidade, País (Brasil), Estado e UF. Depois o cursor vai para o Número. Se o país escolhido não for o Brasil, ou se o CEP não existir, o script não faz nada.
- **Detalhe técnico:** a Stays recarrega a lista de estados depois de trocar o país e apagava o estado escolhido. Por isso o script reaplica o estado durante 4 s.
- **Conferido no site público:** 59090-100 (Natal/RN), 30130-010 (Belo Horizonte/MG) e 01310-100 (São Paulo/SP).
- **Arquivos:** código em `identidade/cep-autofill.html`; backup anterior em `identidade/head_section-v22-backup.html`. Desfazer = apagar a última linha do head_section.

## 22/11/2026 (noite) · Botão "Aplicar" do código promocional

- **Problema:** no checkout, o botão "Aplicar" ficava estreito (a Stays limita a largura a 60 px), com o texto vazando para fora da borda, e desalinhado do campo.
- **Correção:** o campo e o botão ficam lado a lado e alinhados embaixo. O botão tem a mesma altura do campo (48 px), é preenchido em grafite com texto branco e não tem mais o limite de largura. O botão "×" (remover cupom aplicado) segue o mesmo estilo.
- **Arquivos:** `identidade/cupom-fix.css` (última linha do head_section); backup anterior em `identidade/head_section-v23-backup.html`.

## 22/11/2026 (noite) · Testes do Luiz: todos passaram

- **Item e (login e recuperação de acesso):** OK. O código chega por e-mail com o SPF e o DKIM novos.
- **Item d (pagamento):** OK. O fluxo chega à tela do Mercado Pago (sem pagamento real).
- **Celular de verdade:** OK.
- Também conferidos no fluxo real: o endereço preenchido pelo CEP e o botão "Aplicar" do cupom.

**O que ainda falta (situação em 22/11/2026, fim da noite):**
- Luiz: decidir o token exposto do Mercado Pago (A ou B) e o acréscimo de 4,98%; ligar os alertas no MP; documentação técnica final.
- Lucio: ativar o FormSubmit; tarifas a partir de 15/12; "88h" nos Termos e Pedra Baleia; foto do mini banner de Cerro Corá; 3 imóveis e datas para o item b; Perfil da Empresa no Google; confirmar os acessos de administrador; prazo por escrito; homologação final (depois: NF de R$ 1.000).

## 22/11/2026 (fim da noite) · Token do Mercado Pago retirado da Stays

- O Luiz tirou o access token de produção da Stays (guardou fora) e colocou um valor aleatório no lugar. O token deixa de aparecer no HTML do checkout.
- **Em aberto:**
  - O token antigo ficou público desde a ativação e continua válido até ser renovado no painel do Mercado Pago (app VLC-F4LET → Credenciais de produção).
  - Com o valor aleatório, o canal MP segue ativo, mas o pagamento falha no fim do checkout. Decidir: desativar o canal e cobrar por link (saída B) ou desligar a reserva instantânea até a saída A.

## 22/11/2026 (fim da noite) · Pagamento: decisão pelo checkout transparente e pesquisa da API da Stays

- **Decisão do Luiz:** checkout transparente do Mercado Pago (Payment Brick com cartão e Pix), numa página própria (`pagamento.f4let.com/<reserva>`) na Vercel, fora do checkout da Stays.
- **API Externa da Stays (https://stays.net/external-api/): é viável.**
  - `GET /external/v1/booking/reservations/{id}`: devolve `price._f_total`, `stats._f_totalPaid` e `type` (`reserved` = pré-reserva, `booked` = confirmada).
  - `POST .../reservations/{id}/payments`: lança o pagamento (`type: credit`, `status: completed`, `_f_val`, `paymentDate`, `_f_fee`).
  - `PATCH .../reservations/{id}`: muda `type` para `booked`. `DELETE` cancela.
  - Webhooks `reservation.created/modified/canceled`, assinados com RSA SHA256, com 3 tentativas. A resposta esperada é `{succeed:true}`.
  - Autenticação: Basic `client_id:client_secret`. As credenciais e a URL do webhook são pedidas ao suporte da Stays.
- **A confirmar:** sem o canal MP, se a reserva do site nasce como `reserved` e se a página final mostra o código (para redirecionar pelo head_section). Precisa de uma reserva de teste.
- **Pendências:** renovar o token de produção do MP; credenciais de teste do MP; pedir a API Externa à Stays (pelo Lucio); regras de parcelas, acréscimo, desconto no Pix e prazo de cancelamento; orçamento fora do contrato.
- **22/11/2026 ~21h:** o Luiz renovou as credenciais de produção da aplicação VLC-F4LET no Mercado Pago. O token que ficou público deixou de valer. O token novo não foi colado na Stays (o canal MP sai de lá) e vai só para a Vercel quando o transparente estiver pronto.
- **22/11/2026 ~21h15:** canal Mercado Pago marcado como **Não conectado** na Stays (App Center → Pagamento e Segurança → Mercado Pago; a mudança pede um código por e-mail, que o Luiz validou). O app MP continua "Ativo", e o canal pode ser reconectado no mesmo lugar. No checkout público, todos os `paymentMethods` estão vazios e nenhum token aparece no HTML. O app **Link de pagamento** já está ativo na Stays, para cobrar manualmente.
- **Falta ver:** o que o hóspede vê depois de "Continuar" sem canal de pagamento (se a reserva nasce como pré-reserva e qual é a tela final). Precisa de uma reserva de teste, a cancelar depois.

## 22/11/2026 (noite) · Checkout transparente desenvolvido (pasta `pagamento/`)

- **O que é:** página própria `pagamento.f4let.com/r/<código>` (Vercel) com o Payment Brick do Mercado Pago (cartão até 3x, débito e Pix), no visual do site, em PT/EN/ES. O valor vem da reserva na Stays. Com o pagamento aprovado, a função lança o pagamento na reserva e muda a reserva de `reserved` para `booked`.
- **Segurança:** o Access Token e as credenciais da Stays ficam só nas variáveis da Vercel. O webhook confere a assinatura do MP e reconsulta o pagamento. A confirmação não duplica (testado com chamadas simultâneas). A página não mostra dados pessoais do hóspede.
- **Testes:** 12 testes automatizados passando (`npm test`), com a Stays e o MP simulados; página conferida no navegador com reservas falsas (a pagar, já paga, em inglês).
- **Ligação com a Stays:** script `pagamento/integracao-stays/head_section-pagamento.html` (página de confirmação → página de pagamento). **Não instalado**; só depois do teste real.
- **Para ligar:** publicar na Vercel, criar o CNAME `pagamento` na GoDaddy e cadastrar `MP_PUBLIC_KEY`, `MP_ACCESS_TOKEN`, `MP_WEBHOOK_SECRET`, `STAYS_CLIENT_ID` e `STAYS_CLIENT_SECRET`. Passo a passo em `pagamento/README.md`.

## 22/11/2026 (noite) · De volta ao Checkout Pro da Stays (transparente guardado)

- **Decisão do Luiz:** por enquanto, usar o canal Mercado Pago da Stays com redirecionamento ao MP (Checkout Pro), porque ainda não há reservas pelo site. O checkout transparente fica guardado em `pagamento/` (commit 1ad36b2).
- Canal reconectado na Stays às ~21h40, com o redirecionamento em "Sim". **As credenciais novas ainda não foram coladas:** a chave pública continua a `APP_USR-71584742…` e o token é o valor provisório. O Luiz vai falar com o Lucio antes de colar.
- **Atenção:** enquanto o token for o provisório e o canal estiver conectado, o pagamento falha no fim do checkout.

## 23/11/2026 · Lucio escolheu o checkout próprio

- Depois da mensagem do Luiz com as 3 opções, o **Lucio escolheu a opção 2**: o checkout transparente próprio (`pagamento/`, cartão e Pix), no lugar da integração MP da Stays.
- **Próximos passos:** o Lucio pede a API Externa ao suporte da Stays (R$ 95/mês), que envia o `client_id` e o `client_secret`; sem custo extra do Luiz (decisão de 23/11); deploy na Vercel; CNAME `pagamento`; variáveis `MP_*` e `STAYS_*`; webhook do MP; teste com credenciais de teste e depois com uma reserva real; instalar o script do head_section.
- **Atenção:** o canal MP da Stays continua conectado com o token provisório. O certo é desconectá-lo (App Center, com código por e-mail) até o checkout próprio entrar no ar.
- **Onde parou (23/11):** nenhum passo de implantação foi feito. O Luiz pediu para fazer tudo pelo Chrome, mas a extensão Claude in Chrome não estava conectada na sessão. Para retomar: conectar o Chrome (`/chrome`) e seguir a ordem: desconectar o canal MP na Stays → deploy na Vercel → domínio + CNAME → webhook do MP → variáveis MP_* → teste simulado. Checklist completo (Lucio x Luiz) na memória `checkout-proprio-4let`.
- **23/11 (retomada pelo Chrome):** canal Mercado Pago **desconectado** na Stays (App Center → Mercado Pago → "Não conectado", código por e-mail digitado pelo Luiz; "Salvo com sucesso"). Até o checkout próprio entrar no ar, cobrar por link de pagamento. Próximo: deploy de `pagamento/` na Vercel.
- **23/11:** checkout publicado na Vercel via GitHub (projeto `f4lethomes-pagamento`, Root Directory `pagamento`) → https://f4lethomes-pagamento.vercel.app. Corrigida a rota `/r/CODIGO` (404 por causa do cleanUrls; commit 59f72fd). CNAME `pagamento` → `cname.vercel-dns.com` criado na GoDaddy (já resolvendo). Falta: adicionar `pagamento.f4let.com` em Settings → Domains do projeto, variáveis `MP_*` + `MOCK_STAYS=1`, webhook do MP.
- **23/11 (tarde):** domínio `pagamento.f4let.com` ligado na Vercel (HTTPS ok). Variáveis `MOCK_STAYS=1`, `MP_PUBLIC_KEY`, `MP_ACCESS_TOKEN` cadastradas (por ora credenciais de produção; trocar pelas de teste antes do teste simulado). Webhook do MP cadastrado no app VLC-F4LET: `https://pagamento.f4let.com/api/webhook-mp` (teste e produção), evento "Pagamentos (legacy)" (= `payment`, usado pela API `/v1/payments`). Falta: `MP_WEBHOOK_SECRET` na Vercel + redeploy, teste simulado, e tudo que depende da API Externa da Stays.

## 28/11/2026 · Varredura de links (Anexo I, item a)

- **Como:** rastreio automático a partir das home pages PT/EN/ES e do sitemap: 154 páginas abertas e 1.939 destinos testados (links, imagens, scripts e folhas de estilo, inclusive externos). Âncoras `#` conferidas nas páginas principais.
- **Corrigido:** no menu superior, "Properties" (EN) e "Alojamientos" (ES) abriam a busca com as datas fixas de 01 a 31/08/2026, que já passaram. Agora apontam para `/en/search` e `/es/search`, como o PT.
- **Corrigido depois, no mesmo dia (Termos e Condições):** o link `http://www.f4let.com;` (ponto e vírgula dentro do endereço) virou `https://www.f4let.com`; "Oline" → "Online"; "pelow" → "pelo"; WhatsApp "99680-22468" → "99680-2468". As abas EN e ES do conteúdo estão vazias, e o site mostra o texto em PT nos três idiomas, então a correção vale para todos. Conferido no site público. O "88h" continua com o Lucio. Backup do texto anterior: `paginas/termos-pt-backup-2026-11-28.html`; versão no ar: `paginas/termos-pt.html`.
- **Não é defeito:** o submenu "Extranet do proprietário" (`fletho.stays.net/i/`) responde 403 para robôs, mas abre a tela de login no navegador.
- **Restante:** todas as páginas responderam 200, e nenhum link interno está quebrado.
- **Extranet:** o Luiz decidiu manter o submenu "Extranet do proprietário" apontando para o painel da Stays (`https://fletho.stays.net/i/`). Cada dono precisa de um usuário do painel para entrar.
- **Teste (b), busca comparada a 3 imóveis/datas:** o Luiz decidiu EXCLUIR esse teste da homologação (28/11/2026). Como é critério do Anexo I, registrar a exclusão por escrito com o Lucio (cláusula 12.3; WhatsApp ou e-mail servem).
- **Extranet, revisto à tarde (28/11/2026):** o Lucio ajustou a extranet com o suporte da Stays. O dono entra pelo login normal do site (perfil cadastrado como proprietário), e a extranet aparece com o design do site. A pedido dele, por WhatsApp ("aquele menu adicional e o link por trás, pode sacar fora"), o item "Extranet do proprietário" e o link para `fletho.stays.net/i/` foram REMOVIDOS do menu superior (PT/EN/ES). Em "Proprietários" fica só "Cadastrar imóvel". Conferido no site público: o link para o painel não aparece mais nos três idiomas.

## 29/11/2026 · FormSubmit ativado (Anexo I, item f)
- Quarentena do Microsoft 365 (Defender) conferida: nenhum e-mail do FormSubmit nos últimos 30 dias. Só há um phishing "BANCO DO BRASIL" (21/11), mantido retido.
- Novo envio de teste pelo formulário de /pt/proprietarios (dados fictícios, sem fotos, e-mail do proprietário = reservas.br@f4let.com). O FormSubmit respondeu "Check Your Email".
- O e-mail de ativação (submissions@formsubmit.co) chegou em 12h48 no **Lixo Eletrônico** do reservas.br@f4let.com, não na quarentena. Link de ativação clicado: "Form Activated" para https://www.f4let.com/.
- Código aleatório do FormSubmit para trocar o e-mail no `action`: `5688824728fd43ad0e65709bbe18b570` (opcional; esconde o e-mail de robôs).
- FormSubmit marcado como "Não é lixo eletrônico" no Outlook do reservas.br (a ativação e os 2 e-mails do 1º teste foram para a Caixa de Entrada).
- Formulário passou a usar o código aleatório: `action="https://formsubmit.co/5688824728fd43ad0e65709bbe18b570"` (bloco do hotsite Proprietários; código em `proprietarios/bloco-proprietarios-v5.html`, anterior em `bloco-proprietarios-v4.html`; `form-cadastro.html` atualizado). "Hotsite salvo com sucesso"; conferido no site público em PT/EN/ES.
- **2º envio de teste** (12h52, com o código): o FormSubmit pede o reCAPTCHA ("Almost There", marcado pelo Luiz), volta para `/pt/proprietarios?enviado=1` com "Cadastro enviado", e o e-mail "Novo cadastro de imóvel - 4let Homes" chegou às 12h54 **direto na Caixa de Entrada** do reservas.br, com todos os campos.
- **3º envio de teste** (página em inglês, /en/proprietarios): reCAPTCHA marcado pelo Luiz, volta com `?enviado=1`, e o e-mail "Novo cadastro de imóvel (EN) - 4let Homes" chegou às 12h56 na Caixa de Entrada, com `Idioma = en` e todos os campos.
- **Teste (f):** envio e recebimento OK (PT e EN). Falta só o Lucio fornecer ou aprovar o aviso de privacidade do formulário.
- **CEP obrigatório (pedido do Luiz, 29/11):** o campo CEP passou a ser obrigatório ("CEP *", `required`), e o envio só passa com 8 números. A dica deixou de dizer "Opcional" ("Preenche estado, cidade e endereço."; EN: "Brazilian postal code; fills in state, city and address."; ES: "Completa estado, ciudad y dirección."). CEP vazio → campo em vermelho e "Preencha os campos destacados."; CEP incompleto → "Informe o CEP com 8 números." (EN/ES traduzidos). Código em `proprietarios/bloco-proprietarios-v6.html` (anterior: v5). "Hotsite salvo com sucesso"; conferido no site público (vazio e incompleto bloqueiam, nada foi enviado).

## 29/11/2026 (tarde) · Revisão final de testes antes da entrega

- **(f) Formulário com 5 fotos:** envio pela página PT com 5 fotos JPG (1,7 MB no total) e CEP 59090-100. O CEP preencheu estado, cidade e endereço sozinho; as 5 miniaturas apareceram; reCAPTCHA marcado pelo Luiz; mensagem de sucesso. O e-mail chegou às 13h10 na Caixa de Entrada do reservas.br com **5 anexos (1 MB, fotos reduzidas pelo formulário)** e os campos `foto_1` a `foto_5`. Com isso o item (f) está completo, faltando só o aviso de privacidade do Lucio.
- **(a) Links, nova varredura:** 155 páginas e 1.927 destinos, **nenhum erro** (depois da remoção do submenu e do formulário v6).
- **(h) SEO, nova checagem (84 URLs: sitemap + páginas principais, PT/EN/ES):** title, description, canonical e H1 presentes em todas, com estas exceções:
  - `/pt|en|es/home`: sem title, description e H1. É a URL vazia que a Stays coloca no sitemap (limitação já registrada em 21/11).
  - `/contact`: sem description. Página do sistema, sem campo de SEO (limitação já registrada).
  - **Grupo PK01J (4let Residencial Santo Antônio, Praia Grande): description vazia nos 3 idiomas.** Corrigível no painel; precisa de um texto sobre o empreendimento.
  - **Corrigido no mesmo dia:** "Descrição do Endereço" do PK01J (`/i/building/PK01J/setup` → Conteúdo descritivo) preenchida em PT/EN/ES só com fatos do anúncio PK03J (Vila Mirim, poucos minutos a pé da praia, até 6 hóspedes, vaga de garagem, piscina no rooftop, churrasqueira elétrica na varanda, vista parcial para o mar). "Salvo com sucesso"; a meta description aparece no site público nos 3 idiomas.
    - PT: "4let Residencial Santo Antônio – Vila Mirim, Praia Grande (SP). Apartamento em condomínio residencial a poucos minutos a pé da praia, para até 6 hóspedes, com vaga de garagem, piscina no rooftop e churrasqueira elétrica na varanda, com vista parcial para o mar."
    - EN: "… Apartment in a residential condominium a few minutes' walk from the beach, for up to 6 guests, with a parking space, rooftop pool and electric barbecue on the balcony, with a partial sea view."
    - ES: "… Apartamento en un condominio residencial a pocos minutos a pie de la playa, para hasta 6 huéspedes, con plaza de garaje, piscina en la azotea y parrilla eléctrica en el balcón, con vista parcial al mar."
- **(g) Formulário v6 em 390 px:** uma coluna, rótulo "CEP *" e dica legíveis, botão de envio em largura total, sem rolagem lateral.
- **(c) Página do imóvel → motor da Stays:** coberto pelos testes de reserva de 24/11 (anúncio → datas → checkout da Stays → confirmação → pagamento.f4let.com/r/CODIGO) e pelo teste do Luiz de ponta a ponta (SC01J). Registrado aqui como evidência do item (c).

## 29/11/2026 (tarde) · Política de Privacidade, consentimento de marketing e aviso de cookies

Pedido do Luiz: a 4Let vai rodar anúncios para o site e usar os contatos para marketing. Prazo de guarda dos cadastros: 12 meses. Política traduzida para EN e ES. (O contrato diz que o aviso de privacidade é fornecido pela contratante; registrar o ok do Lucio por escrito.)

- **Política de Privacidade** (página `67eafb6ee3339c6d519fc2ab`, /politica-de-privacidade): mantido o texto do Lucio, com estes acréscimos/ajustes:
  - Seção 1: e-mail do encarregado corrigido para lucio.risi@vallues.co (estava "vallue.co").
  - 2.1: dados do cadastro de proprietários (campos do formulário e até 5 fotos). 2.2: cookies e pixels de publicidade (Meta e Google), só com consentimento.
  - 3: finalidade "analisar os cadastros de imóveis"; marketing passa a citar anúncios on-line, remarketing e envio de ofertas por e-mail/WhatsApp, com consentimento.
  - 4: execução de contrato e procedimentos preliminares (inclui o cadastro do proprietário); consentimento para marketing e cookies/pixels de publicidade.
  - 5: FormSubmit e plataformas de publicidade (só com aceite) como destinatários.
  - 7: cadastros sem parceria eliminados em até 12 meses; dados de marketing até a revogação do consentimento.
  - 9: reescrita com os 3 tipos de cookie (essenciais, análise, publicidade) e como mudar a escolha.
  - 10: FormSubmit e plataformas de publicidade entre os serviços que podem estar fora do Brasil.
  - Linha final "Última atualização: 29 de novembro de 2026". A primeira finalidade, que estava fora da lista, entrou na lista.
  - **EN e ES** (abas antes vazias; o site mostrava PT): tradução completa. Gerador e textos em `paginas/privacidade-gerar.py` e `paginas/privacidade-{pt,en,es}.html`; backup do PT anterior em `paginas/privacidade-pt-backup-2026-11-29.html`. "Página salva com sucesso"; conferido no site nos 3 idiomas.
- **Formulário de proprietários v7** (`proprietarios/bloco-proprietarios-v7.html`): caixa opcional e desmarcada "Quero receber novidades e ofertas da 4let Homes por e-mail e WhatsApp. (Opcional)" (EN/ES traduzidos), separada do aceite da política. Vai no e-mail como "Aceite de marketing: Sim/Não" (campo oculto atualizado pela caixa). "Hotsite salvo com sucesso"; conferido no site.
- **Aviso de cookies** (head_section): texto passa a citar publicidade. PT: "Usamos cookies para o site funcionar, para entender como ele é usado e para mostrar anúncios da 4let. Você escolhe se aceita os cookies de análise e de publicidade." (EN/ES traduzidos). Backup em `identidade/head_section-v27-backup.html`; fonte em `identidade/cookies.html`. "Template saved successfully"; conferido nos 3 idiomas.
- **Fora do escopo do contrato:** instalar o pixel da Meta/Google (Web Analytics e GA4/GTM estão excluídos). O aviso de cookies já envia o evento `cookie_consent` ao dataLayer, então o pixel pode respeitar a escolha quando for instalado.

## 29/11/2026 (tarde) · Documentação técnica de entrega

- Documento "4let Homes · Documentação técnica de entrega" no Claude Docs: https://claude.ai/artifact/H3Lnn4WtKYqA4yFjmdUtnD (visão geral, páginas, reserva e pagamento, área do proprietário, privacidade, SEO/e-mail, testes do Anexo I, manutenção, pendências).
- 11 prints em `etapa-final/prints/` (site: home, busca, anúncio, proprietários, formulário, e-mail de cadastro, política EN, aviso de cookies; painel: head_section, hotsite Proprietários, menu), todos no documento. Documento ampliado: arquitetura (diagrama), contas e acessos, detalhes por página, componentes do head_section, checkout por dentro, campos do formulário, extranet, DNS, método dos testes, passo a passo de manutenção, limitações, histórico e glossário.

## 29/11/2026 (tarde) · Google Tag Manager instalado (GTM-KZJXDS2W)

- **Pedido do Luiz** (fora do escopo original do contrato, que excluía GA4/GTM). Contêiner `GTM-KZJXDS2W`, no topo do `head_section` (logo depois do comentário da linha 1), em todas as páginas do site.
- **Modo de Consentimento do Google:** antes de carregar o GTM, o site define o consentimento padrão. Sem escolha ou com "Só os essenciais": `ad_storage`, `ad_user_data`, `ad_personalization` e `analytics_storage` = `denied` (e `ads_data_redaction` ligado). Com `ck4l=all` (visitante já aceitou): `granted`. Ao clicar em "Aceitar todos" no aviso de cookies, o script do aviso envia `gtag('consent','update', … granted)`. O evento `cookie_consent` continua indo para o `dataLayer`.
- Usado o snippet padrão do GTM, não o `gtag('js', …)` enviado (esse é do gtag.js/GA4 direto). O `<noscript>` do GTM (iframe no `<body>`) não foi instalado: a Stays só oferece o cabeçalho.
- **Conferido:** o código aparece em PT/EN/ES; no navegador, `google_tag_manager['GTM-KZJXDS2W']` carregado, ordem no `dataLayer`: consent default → gtm.js → cookie_consent. Simulação do consentimento padrão: sem cookie e "essential" → denied; "all" → granted.
- **Para quem configurar as tags no GTM:** usar as configurações de consentimento nativas das tags do Google (GA4, Google Ads); para o pixel da Meta e outras tags de terceiros, exigir consentimento adicional (`ad_storage`) ou disparar no evento `cookie_consent` com `consent = all`.
- **Arquivos:** `identidade/gtm.html`; backup anterior em `identidade/head_section-v28-backup.html`. Desfazer = remover as 4 linhas do GTM no topo do head_section e o trecho `if(window.gtag){…}` do aviso de cookies.

## 29/11/2026 (tarde) · GTM também no checkout (pagamento.f4let.com) e evento de compra

- **Verificação anterior:** GTM presente em 160 das 162 páginas checadas (todas as do site PT/EN/ES, login de hóspede e de proprietário, favoritos, busca com datas). Faltava só pagamento.f4let.com, que fica na Vercel e não usa o head_section.
- **Aviso de cookies (head_section e `identidade/cookies.html`):** a escolha `ck4l` passa a ser gravada para `.f4let.com` (vale em www e em pagamento). Quem já tinha escolhido tem a escolha regravada no domínio inteiro na próxima visita ao site.
- **Checkout (`pagamento/public/index.html`):** mesmo bloco do GTM com Modo de Consentimento (lê `ck4l`; sem escolha = negado). Não há aviso de cookies no checkout: vale a escolha feita no site.
- **Evento de compra (`pagamento/public/app.js`):** ao aprovar um pagamento nesta página, `dataLayer.push({event:'purchase', ecommerce:{transaction_id:<id do pagamento MP>, value, currency:'BRL', payment_type:'pix'|'card', items:[{item_id:<código da reserva>, item_name:<acomodação>, price, quantity:1}]}})`. Valor com o desconto do Pix quando for Pix. Dispara uma vez por pagamento (marca no `localStorage`) e não dispara ao abrir uma reserva já paga.
- Testes do checkout: todos passando (`npm test`).

## 29/11/2026 (tarde) · Arquivos de SEO e imagem de compartilhamento

- **Conferido:** sitemap.xml (27 URLs, cada uma com hreflang PT/EN/ES, gerado pela Stays; inclui /proprietarios e a /home vazia), robots.txt (bloqueia só áreas privadas e aponta o sitemap), hreflang + x-default nas páginas, title/description/canonical/H1 (exceções /home e Contato), JSON-LD, Open Graph.
- **Imagem de compartilhamento (og:image):** faltava na home, em Proprietários e nas institucionais (link no WhatsApp sem foto). A Stays não tem campo de imagem por hotsite/página; o campo global é Gerenciar Site e Templates → Editar HTML → **Imagens personalizadas → fb_main** (`/i/customimages`), que estava vazio. Carregada a imagem `etapa-final/seo/4let-compartilhamento-1200x630.jpg` (Ponta Negra / Morro do Careca, da abertura da home). Resultado: 155 de 155 páginas com og:image; 29 usam essa imagem padrão e os anúncios/empreendimentos seguem com a própria foto.
- **llms.txt:** não existe e não pode ser publicado na raiz pela Stays (o www é servido por ela; não há upload de arquivo na raiz). Decisão: não fazer. Não é padrão do Google nem item do contrato; GEO coberto por JSON-LD, descrições e páginas em 3 idiomas. Alternativas, se um dia quiserem: pedir à Stays ou colocar um proxy (ex.: Cloudflare) na frente do domínio.
- **29/11/2026:** o Luiz confirmou que as fotos de Cerro Corá na home ficam como estão. Item retirado das pendências do Lucio e da documentação.

## 01/12/2026 · Menu "Cadastrar Imóvel" e e-mail de recuperação do Lucio

- **Menu (pedido do Lucio):** em Editor do site → Menus → Menu Asuperior padrão, o item "Proprietários" (tipo hotsite → página Proprietários) foi renomeado para **"Cadastrar Imóvel"** / "List your property" / "Registrar inmueble", e o subitem "Cadastrar imóvel" (link para /<lang>/proprietarios#p4l-contato) foi removido. O menu agora leva direto para /<lang>/proprietarios. Conferido no site nas três línguas.
- **Recuperação de senha que não chega (Lucio):** a conta dele na Stays (6807c8358acdc61747f708b2, login lucio.risi@vallues.co) já existe e é a mesma do painel: Hóspede Sim, Proprietário Sim, extranet Sim. Por isso o cadastro no checkout diz "e-mail já existe". Não há e-mail duplicado entre contas. O DNS de f4let.com continua certo (SPF com Mandrill, DKIM mte1/mte2). O domínio vallues.co recebe pelo Microsoft 365, o mesmo locatário que já segurou em quarentena os e-mails do formulário (24/11). Os testes de 22/11 com Gmail e Outlook chegaram. Causa provável: filtro ou quarentena do M365 da Vallues. Saídas: entrar no site com a mesma senha do painel; o Lucio, que é admin do M365, conferir a quarentena (security.microsoft.com/quarantine) e liberar o remetente.
- **Menu quebrando em duas linhas (01/12, tarde):** com "Cadastrar Imóvel" (mais longo que "Proprietários"), os 5 itens não cabiam na coluna esquerda do cabeçalho entre ~1000 e ~1440 px, e "Sobre nós" e "Cadastrar Imóvel" quebravam com um vão grande. Correção numa linha nova no FIM do head_section (`identidade/menu-nowrap.html`; desfazer = apagar a última linha): itens sem quebra de linha; entre 992 e 1599 px a grade do cabeçalho vira `auto 1fr auto` (menu à esquerda, logo no espaço restante); entre 992 e 1199 px fonte 10,5 px e espaçamento menor. Testado em 390 a 1920 px, PT/EN/ES: nada quebra, sem rolagem lateral, folga mínima de 57 px entre o menu e o logo. Acima de 1600 px e no celular nada muda. A cópia local do head_section estava atrás do que está no ar (82.673 × 81.708 caracteres): antes de colar o arquivo inteiro, baixar a versão do painel.
- **Logo centralizado (01/12, a pedido do Luiz):** a linha do menu no fim do head_section foi trocada. A grade volta a ser `1fr auto 1fr` (logo no centro exato da tela) e, em vez de deslocar o logo, o menu fica menor nas telas médias: 1400–1599 px espaçamento 24 px; 1200–1399 px fonte 11 px e margens laterais de 24 px; 992–1199 px fonte 10 px, logo 40 px. O espanhol (nomes mais longos) tem ajuste próprio em 992–1199 (9,5 px) e 1200–1699 (10,5 px). Conferido no ar, PT/EN/ES, de 1024 a 1920 px: logo com desvio 0, nenhum item quebra, sem rolagem lateral, folga mínima de 35 px. No tablet (768–991 px) o desenho continua o de antes, com o logo um pouco à direita (já era assim). O menu ES mostra "Contato" (em português) no lugar de "Contacto".

## 08/12/2026 · Retorno do Lucio: senha recuperada e reserva de teste concluída

- **Recuperação de senha:** o Lucio conseguiu recuperar usando o e-mail corporativo da Vallues; com o e-mail pessoal não chegava. Bate com o diagnóstico de 01/12: a conta dele na Stays tem o login lucio.risi@vallues.co. O e-mail pessoal não está cadastrado em nenhuma conta, e por isso a Stays não manda o link de recuperação. Não é problema de envio nem de filtro. Item encerrado.
- **Reserva de teste:** o Lucio fez uma reserva completa. Ele achou alguns ajustes pontuais no meio do processo ("não são grandes problemas") e vai mandar um documento com a lista depois de revisar (previsto para 09/12). Pendente: receber o documento e corrigir item por item.

## 14/12/2026 · Pré-reserva expira em 15 minutos (pedido do Lucio, 13/12)

- **Pedido do Lucio (WhatsApp, 13/12):** as datas ficam presas só enquanto o hóspede está reservando; pagas, ficam bloqueadas; sem pagamento, caem; prazo máximo de 15 minutos. Estornos: política de cancelamento; cartão de crédito na hora (a operadora credita na fatura), Pix e débito em até 24 h.
- **Stays (`/i/settings/reserve#prebooking`):** "Processos de reserva não finalizados no site" e "Reservas em que o hóspede escolheu pagar via boleto ou depósito bancário" (vale para o canal do checkout) mudados de 1 dia para **0 d 0 h 15 min**. Conferido depois de recarregar a página.
- **Limitação:** a Stays verifica as pré-reservas vencidas a cada 15 minutos, então a reserva cai entre 15 e 30 min depois de criada.
- **Pendente no checkout:** Pix vencendo em 15 min (hoje `PIX_EXPIRATION_MINUTES` = 30), contador na tela e devolução automática de pagamento que chegue depois que a reserva caiu. Aguardando o relatório do Lucio.
- **E-mail "res. confirmação transf. bancária"** (`booking_confirmation_bank_transfer`, /i/emailtemplates), PT/EN/ES: novo parágrafo acima do botão, "**Você tem 15 minutos para pagar.** Depois disso, a pré-reserva é cancelada automaticamente e as datas voltam a ficar disponíveis para outros hóspedes." Assunto: "{{agency_name}} | Pague em até 15 minutos para garantir a reserva {{reserve_id}}" (EN "Pay within 15 minutes to secure booking…", ES "Paga en hasta 15 minutos para garantizar la reserva…"). Cada idioma é salvo à parte (a aba muda o `lang` da URL). "Salvo com sucesso" nos 3; conferido após recarregar. Arquivos em `emails/`; versão anterior em `*-backup-2026-12-14.*`.
- **Política de Cancelamento** (página `6a76bb54693dd40759d57741`), PT/EN/ES: acrescentados no fim "Prazo para pagamento" (15 minutos; pagamento aprovado depois do cancelamento é devolvido integralmente) e "Prazos de devolução" (cartão de crédito imediato, com crédito na fatura no prazo da operadora; Pix e cartão de débito em até 24 h). Texto anterior intacto. Conferido no site nos 3 idiomas. Textos em `paginas/cancelamento-acrescimo-{pt,en,es}.html`; desfazer = apagar esses parágrafos no editor. Atenção: o summernote só salva a aba de idioma aberta; abrir cada aba antes de mudar o conteúdo.
- **Compromisso a cumprir no checkout:** a política promete devolver pagamento aprovado depois do cancelamento; enquanto o estorno automático não existir, fazer à mão no Mercado Pago. O checkout não aceita débito (linha mantida porque o Lucio citou).

## 14/12/2026 · Checkout com o prazo de 15 minutos (branch `checkout-pix-15min`, sem deploy)

- **Limite do Mercado Pago:** o vencimento do Pix só pode ficar entre 30 minutos e 30 dias ([documentação](https://www.mercadopago.com.br/developers/pt/docs/checkout-api-payments/integration-configuration/integrate-pix)). Pix de 15 min não existe; o prazo de 15 min fica no nosso lado.
- **Contador na página** ("Tempo para pagar", PT/EN/ES), amarelo nos 2 últimos minutos. A Stays só informa a data de criação da reserva (sem hora), então o contador começa quando o hóspede abre a página de pagamento. Ao zerar: o pagamento some, aparece o aviso e o botão "Voltar ao site".
- **Pix pendente com a reserva cancelada pela Stays:** o Pix é cancelado no Mercado Pago (o QR Code deixa de valer).
- **Pagamento que chega com a reserva já cancelada:** devolução integral automática, como promete a Política de Cancelamento. Nada é lançado na Stays.
- **Pago depois dos 15 min mas antes de a Stays cancelar** (ela confere a cada 15 min): a reserva é confirmada.
- **Testes:** 21 de 21 passando (6 novos). Página conferida em celular e computador (contador, aviso dos 2 minutos, prazo esgotado, inglês).
- **Para ir ao ar:** aprovação do dono, `vercel deploy --prod` e um teste real de Pix (gerar, deixar a Stays cancelar e ver o Pix cancelado).
- **No ar (14/12, 07:45):** push na `main` publicou o checkout (commit `902d2d2`). Produção conferida: `/api/config` com `paymentWindowMinutes: 15` e contador na página.
- **Teste real (14/12):** pré-reserva **UR01J** (Colina Flamboyant Single, 17–19/02/2027, R$ 366) criada pelo site com a conta do Luiz. A página abriu com o contador em 15:00 e gerou o Pix de R$ 347,70, que não foi pago. O Luiz também criou a **VA01J** (mesmo quarto, 26–28/02/2027, R$ 565). As duas foram **canceladas no painel da Stays às 07:55**, a pedido dele ("Cancelar", não "Apagar"; comentário "Reserva de teste do checkout"). A API do checkout passou a responder `unavailable` para as duas.
- **Lacuna encontrada:** o cancelamento do Pix pendente só acontece enquanto a página de pagamento está aberta e consultando. Como a aba foi fechada antes, o Pix da UR01J não foi cancelado pela página e vence sozinho por volta de 08:20. Se alguém pagar antes disso, o webhook devolve o valor inteiro, porque a reserva está cancelada.

## 14/12/2026 · Revisão e pagamento na mesma tela (branch `checkout-revisao-junto`, sem deploy)

- **Antes:** depois das telas da Stays (dados, "Revisar total da reserva", "Criar pré-reserva"), o checkout abria em "Revise sua reserva" e só mostrava Pix e cartão depois de "Continuar para pagamento". Eram três revisões seguidas e um clique a mais com o contador de 15 min já correndo.
- **Agora:** a página abre com as instruções de check-in e o link da política no topo, e Pix e cartão logo abaixo. O conteúdo revisado é o mesmo (item 4 da lista de testes do Lucio, "Revisão antes do pagamento"); sai só o clique. Depois de pagar, o bloco de instruções some e fica só o status.
- **Verificado:** 21 de 21 testes; página local com o formulário real do Mercado Pago carregando, no celular e no computador.
- **Observado no navegador do Luiz (07:59):** as telas da Stays mostravam os rótulos padrão ("Continuar", "Reservar") e o quadro vazio, sem os ajustes do `head_section`. No mesmo momento, os ajustes apareciam em outra aba. Provável aba carregada antes; conferir de novo se voltar a acontecer.

## 18/12/2026 · Situação com o Lucio (WhatsApp)

- **Enviado ao Lucio:** resumo do que está no ar (bloqueio das datas ao seguir para o pagamento, confirmação automática na Stays ao aprovar, prazo de 15 min com relógio, verificação da Stays a cada 15 min, devolução automática de pagamento atrasado, prazos de estorno na Política de Cancelamento em PT/EN/ES e aviso de 15 min no e-mail).
- **Resposta do Lucio:** vai concluir hoje os testes finais de pagamento. Se estiver tudo certo, o projeto é finalizado e segue-se para o **contrato de manutenção**.
- **Pendente:** o relatório do Lucio com os outros pontos (corrigir item por item) e a proposta do contrato de manutenção.
- **Conferências de 18/12 para a entrega:** 21 de 21 testes do checkout passando; produção com `paymentWindowMinutes: 15`, Pix 5% e credenciais `APP_USR-`; UR01J responde `unavailable`. Na Stays, as duas regras de pré-reserva estão em 0 d 0 h 15 min. O código de confirmação bate com a documentação da API Externa (POST de pagamento com `type`, `_f_val` e `expirationDate` obrigatórios; o código curto da reserva é aceito). O que nunca foi visto em uso real é o lançamento do pagamento e a passagem de `reserved` para `booked`: isso fica para o teste do Lucio.
- **Diárias depois de 15/12:** a busca mostra preço em março e maio de 2027 para 5 empreendimentos (Colina, Verano, BH Del Rey, Chalés, Santo Antônio). De 21/12 a 14/01 só aparecem 3, porque BH e Praia Grande não aparecem (podem estar ocupados ou sem diária). O Pedra Baleia não aparece em nenhuma data (pendência do Lucio).
- **Documentação de entrega atualizada:** prazo de 15 min no lugar de 24 h (regras, configurações, manutenção e glossário), seção sobre o relógio e a devolução automática, 21 testes, a lacuna do Pix com a página fechada e a linha de 14/12 no histórico.

## 25/12/2026 · Correções do relatório de check-out do Lucio (branch `checkout-relatorio-lucio`, sem deploy)

Relatório: reserva UW01J, Pix aprovado, saldo de R$ 157,00 pendente na Stays. Às 13h de 25/12 a API ainda mostrava pago R$ 0,00.

- **NC-02 (baixa):** o checkout lançava o pagamento usando o código curto da reserva. A documentação da Stays só garante o código curto nas leituras. Uma resposta 404 era tratada como "não existe" e passava em silêncio, e a reserva era confirmada sem a baixa. **Conferido no painel da Stays:** o histórico da UW01J mostra a "API Externa + MCP" mudando a reserva de pré-reserva para reserva em 25/12 às 10:20:38, sem nenhuma transação antes ou depois. No código antigo, isso só acontece se o lançamento for recusado em silêncio. O motivo da recusa (o código curto) é a explicação mais provável; a Vercel não guarda os registros do dia. A chave da API não tem limite de permissão no painel. Agora a escrita usa o identificador longo, erro de escrita é erro, e só há confirmação depois de ler o lançamento de volta. Se falhar, as datas ficam guardadas e o Mercado Pago tenta de novo.
- **NC-01 e NC-03 (prazo e meios de pagamento):** a página consulta o Mercado Pago e a Stays ao abrir, ao pagar e antes de dizer que expirou. Aprovado: some o contador e as formas de pagamento. Só pré-reserva tem contador. Uma cobrança em aberto por vez.
- **NC-04 (e-mail):** a reserva só vira "confirmada", que é o que dispara o e-mail, depois da baixa. Exceção: baixa falhando, em que a prioridade é segurar as datas.
- **NC-05 (desconto):** duas linhas na Stays, o valor pago e o "Desconto Pix". O resumo da página também mostra os dois.
- **NC-06 (cancelamento):** o erro é da própria Stays. O bloco novo em `integracao-stays/area-hospede-pagamento.html` troca o aviso em inglês por uma explicação no idioma do hóspede e abre o WhatsApp da Central com a reserva preenchida. **A permissão em si continua a investigar:** a conta do teste é a do hóspede da reserva, mas também está marcada como Proprietário na Stays. Repetir com uma conta que seja só de hóspede. Se o erro continuar, abrir chamado na Stays.
- **Segurança:** abrir a página de reserva cancelada não devolve dinheiro; baixa feita à mão não é lançada de novo nem devolvida sozinha.
- **Testes:** 32 de 32 (11 novos) e a página no navegador com Mercado Pago simulado: pago no prazo, +16 min, recarregar, não pago, pago nos últimos segundos, baixa falhando e voltando, erro de cancelamento em PT/EN/ES.
- **Publicado em 25/12.** Commits 94aca9c, fdd7b77 e ccc4595.
- **Causa real da NC-02 (corrige a explicação acima):** a Stays recusou o lançamento com "Payment provider 'undefined' is not found": faltava informar a conta financeira. O checkout agora acha a conta "Checkout 4let (cartão/Pix)" pelo nome e falha se não achar exatamente uma. Se a conta for renomeada na Stays, preencher `STAYS_PAYMENT_PROVIDER_ID` na Vercel.
- **UW01J conferida na Stays:** R$ 149,15 + R$ 7,85 (desconto Pix), pago R$ 157,00, em aberto R$ 0,00.
- **Aviso de cancelamento:** `pagamento/public/cancelamento.js`, chamado pela última linha do head_section (limite de 100.000 caracteres; dois comentários antigos encurtados). Simulado no site em PT/EN/ES. Desfazer = apagar essa linha.
- **Falta:** reteste do Lucio com reserva nova e o e-mail de pré-reserva expirada.
- **Outras reservas do Lucio com saldo aberto e já passadas:** SH03J (17 a 19/12, R$ 47) e SC02J (12 a 14/12, R$ 25). Se foram pagas no Pix, abrir a página de cada uma depois da publicação lança a baixa.
- **Falta (painel da Stays):** e-mail avisando que a pré-reserva expirou por falta de pagamento (recomendação do relatório).

## Redes sociais no rodapé: Facebook e LinkedIn (26/12)

- **Links:** Editor do site → Hotsites → Homepage → Rodapé → Redes Sociais. Facebook `https://www.facebook.com/4lethomes/` e LinkedIn `https://www.linkedin.com/company/4let-homes/`. Vale para o site inteiro, em PT/EN/ES.
- **Visual (head_section):** três ícones lado a lado, com o mesmo espaço dos selos de pagamento. O texto "@4lethomes" saiu porque o endereço do LinkedIn é outro; o nome da rede continua disponível para leitor de tela. A lista empilhada com nomes foi testada e recusada pelo Luiz.
- **Dados estruturados:** `sameAs` da Organization com as três redes.
- **Tamanho do head_section:** 99.622 caracteres (limite de 100.000). A cópia local `identidade/head_section.html` está atrás da versão no ar; editar sempre a do painel.
- **Backup:** `identidade/pagina-no-ar-2026-12-26-backup.html`. Desfazer = apagar os dois links no Rodapé e voltar `ul.social a::after` para `content:"@4lethomes";color:var(--muted)`.
- **Pendente com o Lucio:** a página do Facebook aponta para o Instagram @f4lethomes, que não existe. O certo é @4lethomes.

## Favicon (26/12)

- **Antes:** a imagem de teste da Stays ("placeholder") cortada, que aparecia como "acel" na aba.
- **Agora:** o símbolo do logo da 4let, redesenhado com traço mais grosso para ser legível em 16 px. Arquivos: `identidade/favicon-4let.svg` e `identidade/favicon-4let.png` (512 px). Anterior em `identidade/favicon-anterior-placeholder.png`.
- **Onde:** painel da Stays → Imagens personalizadas (`/i/customimages`) → Favicon.
- **Conferido no ar:** ícones PNG (16 a 192 px) e o do iPhone, em PT/EN/ES. O endereço antigo `/favicon.ico` ainda devolvia a imagem velha logo depois da troca (cache de 24 h da Stays); conferir em 27/12.
- **Mesma tela, ainda com imagem de teste:** logo da empresa, versão mobile, telas internas e impressos (contrato, fatura, recibos). Não foram alterados.

## E-mail de pré-reserva expirada (26/12)

- **Pedido:** relatório do Lucio de 25/12, linha "Pix não pago" ("recomenda-se enviar e-mail informando que a reserva expirou por falta de pagamento").
- **Onde:** Stays → `/i/emailtemplates` → `client_cancel_notify`, PT/EN/ES. A Stays não tem modelo nem gatilho só para expiração (conferido também em Mensagens → Automação). Este modelo serve para **todo** cancelamento ou exclusão de reserva, por isso o texto também vale para reserva já paga e para reserva de outros sites.
- **Texto:** motivo (15 minutos sem pagamento), nada foi cobrado, não usar o Pix já gerado, botão para reservar de novo (`{{apartment_front_href}}`), devolução de pagamento atrasado, link da Política de Cancelamento e WhatsApp da Central. O espanhol estava vazio.
- **Envio (já estava ligado):** Configurações → E-mails → Reserva → "Exclusão de reservas" e "Cancelamento de reservas" em Sempre, com "Notificar hóspedes".
- **O que se sabe do disparo:** a expiração é uma **exclusão** feita pela StaysBot (TS01J, 18/12: criada 23:03, deletada 23:19). Pré-reserva apagada à mão dispara este e-mail (SH02J, 10/12, recebido). **Falta provar** que a exclusão automática também dispara: o histórico da Stays não registra este e-mail nem quando ele sai.
- **Se não disparar:** pedir à Stays ou enviar pelo checkout, o que exige um serviço de e-mail.
- **Arquivos:** `emails/client_cancel_notify-{pt,en,es}.*`; texto anterior em `emails/client_cancel_notify-backup-2026-12-26.txt`. Desfazer = "Carregar modelo padrão" (PT/EN).
- **Visto e não alterado:** ao reservar, o hóspede recebe dois e-mails. O padrão "Confirme sua reserva conosco!" (`booking_confirmation_status`) sai sem link de pagamento, sem telefone ("contato conosco pelo e informe") e diz só a data do prazo, sem os 15 minutos.

## Degradê do topo também no celular (28/12)

- **Antes:** o cabeçalho transparente com degradê sobre a foto só existia a partir de 992 px. No celular e no tablet era uma faixa creme acima da foto.
- **Agora:** mesmo visual em todas as larguras: transparente com degradê no topo, creme ao rolar. Só na home. O menu lateral do celular continua creme com texto escuro.
- **Como (head_section):** as regras que já existiam saíram de dentro do `@media (min-width:992px)` (linhas 36 a 44 e 88 a 90) e entrou uma regra para o `#mobile-menu` até 767 px. Não foi duplicado nada por causa do limite.
- **Tamanho do head_section:** 99.821 caracteres (limite de 100.000). **Restam 179:** a próxima mudança precisa antes liberar espaço.
- **Backup:** `identidade/pagina-no-ar-2026-12-28-backup.html`. Desfazer = voltar essas linhas para dentro do `@media (min-width:992px)`.

## Cadastro obrigatório do hóspede principal (28/12, branch `campos-obrigatorios`, no ar)

- **Pedido do Lucio:** nome, endereço com CEP, profissão, nascimento, sexo, documento, telefone, e-mail e horários previstos obrigatórios para o hóspede principal. Acompanhantes continuam opcionais.
- **Formulário da reserva (Stays):** telefone, e-mail, nascimento, documento e endereço com CEP já eram obrigatórios para quem não tem conta. Nome e sobrenome passaram a ser marcados como obrigatórios pelo `cancelamento.js`, que o site já carrega. Nenhuma configuração da Stays mudou e o head_section não foi tocado.
- **Página de pagamento:** profissão, sexo e horários previstos (a Stays não tem esses campos no formulário) são pedidos antes das formas de pagamento. Quem já tem conta e está sem endereço ou nascimento também preenche ali.
- **Onde fica:** sexo, nascimento e endereço no cadastro do hóspede; profissão, sexo e horários na observação interna da reserva, numa linha que começa com "Dados do hóspede (site)". Só preenche o que está vazio e não apaga a observação que já existia. O horário previsto não muda o horário oficial da reserva.
- **Se a Stays falhar ao gravar,** o pagamento segue e o log mostra "CONFERIR: cadastro do hóspede não gravado".
- **Limites:** a Stays aceita CPF, CNPJ ou passaporte no formulário; RG não aparece como opção. A política de privacidade não cita o campo "sexo".
- **Testes:** 39 automáticos e conferência no navegador em PT/EN/ES, com reservas simuladas. **Falta** uma reserva real para ver a gravação na Stays.
- **Publicação:** `vercel deploy --prod` de uma cópia só com a pasta `pagamento` (o projeto usa Root Directory `pagamento`). **A `main` ainda não tem esta mudança:** juntar a branch antes do próximo push na `main`, senão a publicação automática volta à versão anterior.
- **Desfazer:** promover na Vercel a publicação de 25/12 (`dpl_DzLVqSu5du6D1v9pvKYigkHeqRHo`).

## Cancelamento pelo hóspede (28/12, branch `cancelamento-pelo-site`, SEM publicar)

- **O que faz:** em `/cancelar/CODIGO`, o hóspede confirma com o e-mail e o telefone da reserva; a reserva é cancelada na Stays e lida de volta antes de dizer que deu certo. O aviso que hoje manda para o WhatsApp passa a levar a essa página.
- **Não devolve dinheiro:** a página diz que o reembolso segue a Política de Cancelamento e que a equipe confirma o valor. Pix gerado e não pago deixa de valer.
- **Ficam com a equipe:** reserva de outro canal, no dia do check-in ou depois, e pagamento ainda sendo lançado.
- **Desligado por padrão:** só funciona com `CANCEL_ENABLED=1` na Vercel.
- **Testes:** 45 automáticos e tela em PT/EN/ES, com reservas simuladas. **Falta** provar com uma reserva real que a Stays libera as datas.
- **Decidir com o Lucio antes de publicar:** prazo de devolução do Pix (a política promete até 24 h; em 28/12 ele falou em até 5 dias).

## Reserva real TO02J (28/12, 22:18) e correções no ar

- **Conferido na Stays:** Pix de R$ 70,30 pago, desconto de R$ 3,70, saldo zero, reserva confirmada; profissão, sexo e horários gravados; e-mails do prazo, do Pix e da confirmação recebidos.
- **Defeito 1:** a página aceitou a data de hoje como nascimento. Agora exige 18 anos, e uma data de menor de idade já gravada é pedida de novo.
- **Defeito 2:** para quem já tem conta, o documento digitado no formulário da Stays não é guardado. Agora a página de pagamento pede CPF, RG ou passaporte quando falta, com conferência do CPF.
- **Falta** ver o documento gravado numa pré-reserva real (não precisa pagar). O cadastro usado na TO02J ficou com nascimento em 2026.
- O painel da Stays tem um campo "Profissão" no perfil, mas a API não o documenta; por isso a profissão fica na observação da reserva.

## Cancelamento pelo site provado com a TO02J (28/12, 22:30), fora do ar de novo

- **Ligado por cerca de 10 minutos** só para o teste (`vercel deploy --prod -e CANCEL_ENABLED=1`) e retirado em seguida. No ar está a branch `campos-obrigatorios`.
- **Resultado:** e-mail errado foi recusado; com os dados certos, a reserva foi cancelada, 19 a 21/01 voltaram ao calendário do site, o painel mostra "Cancelado pelo hóspede no site" e o e-mail de cancelamento chegou.
- **Botão "Pedir cancelamento" da Stays:** só manda um pedido para a equipe e deixa a reserva ativa. Na branch `cancelamento-pelo-site`, o clique passou a abrir o aviso que leva à página nova (testado só no ambiente simulado).
- **Dinheiro:** nada é devolvido sozinho. O Pix de R$ 70,30 precisa ser devolvido no Mercado Pago.
- **Se o prazo do Pix mudar,** trocar também no e-mail `client_cancel_notify` (PT/EN/ES), que hoje diz 24 horas.

## Cancelamento pelo site publicado (28/12, noite)

- **No ar para todos os hóspedes**, com o OK do dono: branch `cancelamento-pelo-site` e variável `CANCEL_ENABLED` em Production na Vercel. Prazo do Pix: até 24 horas, como na política.
- **Conferido no ar:** página em PT/EN/ES, recusa com dados errados e o aviso ao clicar em "Pedir cancelamento" (com um botão simulado na página real, porque a TO02J já estava cancelada).
- **Desligar:** apagar `CANCEL_ENABLED` e publicar de novo, ou voltar à publicação anterior na Vercel.
- **A `main` continua sem as mudanças de 28/12:** juntar a branch antes de qualquer push nela.

## Seis ajustes no site e no painel (28/12, noite, com o OK do Luiz)

- **Home, card do Réveillon:** venceria em 29/12. Agora é "Férias de janeiro · Verão em Natal", sem data fixa, para não vencer nem cair em busca vazia (Natal tinha 0 ou 1 acomodação livre nos períodos de janeiro testados). Editor do site → Hotsites → Homepage, último bloco HTML. Backup: `nova-home/home-no-ar-2026-12-28-backup.html` (página inteira).
- **Home, campo de destino:** "Todos os destinos · All · Todos" passou a sair só no idioma da página (atributos `data-en`/`data-es` e uma linha no script do bloco).
- **Página de contato:** é do sistema e não tem campo de SEO. A descrição (PT/EN/ES) entra por `pagamento/public/cancelamento.js`, porque o head_section só tem 179 caracteres livres. Vale para quem executa JavaScript, como o Google; a prévia de link no WhatsApp continua sem texto.
- **Política de Privacidade (PT/EN/ES):** "sexo" na lista de dados do hóspede principal; data de atualização 28/12/2026.
- **E-mail "hósp. reserva incompleta"** (`booking_confirmation_status`): reescrito em PT/EN/ES, com botão de pagamento, 15 minutos e WhatsApp. Também sai para pré-reserva criada pela equipe, por isso cita "outro prazo combinado". **Cada idioma é salvo separadamente** (abrir a aba e clicar em Salvar). Desfazer = "Carregar modelo padrão". Arquivos: `emails/booking_confirmation_status-{pt,en,es}.*`.
- **Logo dos impressos** (`/i/customimages`): logo da 4let no lugar da imagem de teste. Arquivo `identidade/logo-4let-impressos.png`; anterior em `identidade/logo-impressos-anterior-placeholder.png`.
- **Ainda com imagem de teste na mesma tela:** logo da empresa, versão mobile e telas internas.
- **GTM vazio:** o contêiner `GTM-KZJXDS2W` está no site sem nenhuma tag, então nada vai para o GA4. Fora do contrato.
