# Chopp 070 — protótipo navegável

Site estático de demonstração para avaliação do cliente. Abra `index.html` para a landing page e `menu.html` para o cardápio.

## Demonstração

- Carrossel de três destaques com troca automática, controles e imagens locais.
- Painel demonstrativo de banners. As imagens ficam no `localStorage` do navegador atual.
- Filtros por categoria e painel visual de menu com usuário `demo` e senha `070`.
- Inclusão, edição e exclusão demonstrativas de itens, com imagens locais de referência.
- Formulário com confirmação visual. O envio não está conectado ao e-mail nesta versão estática.
- Links de WhatsApp, Instagram, e-mail, telefone e rota do Google Maps.

O login e as alterações do menu/banners não são seguros nem compartilhados entre visitantes. Na HostGator, o painel deverá ser substituído por autenticação no servidor e banco de dados. O feed social atual é uma composição de prévia; as publicações reais dependem da integração com as contas oficiais. O endereço do Facebook ainda precisa ser confirmado.

## Marca e imagens

A pasta `assets` contém as versões de logo fornecidas e as fotos enviadas pelo cliente. As fotos usadas nos cards do menu são ilustrativas e podem ser substituídas. A marca é usada sem redesenho.

## Referências aplicadas

- Paleta escura e âmbar do brand kit (`#E48B54`).
- Títulos em League Spartan, com fontes de fallback.
- Estrutura da landing page e da página de menu baseada nos wireframes 001a e 001b.
- HTML, CSS e JavaScript sem etapa de build, adequados para publicação estática no GitHub Pages e transferência para hospedagem PHP.
