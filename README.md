# 🍺 Colarinho — Cervejaria Artesanal

Site de vendas online da Cervejaria Colarinho, desenvolvido com HTML, CSS e JavaScript puro.

---

## Como rodar

O projeto é estático — não precisa de instalação nem servidor backend.

**Opção 1 — Live Server (recomendado)**

1. Instale a extensão [Live Server](https://marketplace.visualstudio.com/items?itemName=ritwickdey.LiveServer) no VS Code
2. Abra a pasta do projeto no VS Code
3. Clique com botão direito em `index.html` → **Open with Live Server**
4. O site abre automaticamente em `http://localhost:5501`

**Opção 2 — Direto no navegador**

Abra o arquivo `index.html` diretamente no navegador. Todas as funcionalidades funcionam, exceto a busca de CEP (bloqueada por CORS em `file://`).

---

## Estrutura de arquivos

```
cervejaria-colarinho/
├── assets/
│   └── logo-colarinho.jpeg   # Logo da cervejaria
├── index.html                # Estrutura da página
├── script.js                 # Lógica e interações
├── style.css                 # Estilização
└── .gitignore
```

---

## Funcionalidades

### Catálogo de produtos
- Listagem das cervejas disponíveis com nome, descrição e preço
- Busca em tempo real por nome ou descrição

### Carrinho de compras
- Adicionar e remover produtos
- Controle de quantidade por item
- Total calculado automaticamente
- Carrinho salvo no `localStorage` (persiste ao recarregar a página)

### Cadastro e login
- Modal com formulário de cadastro do cliente
- Campos: nome, e-mail, WhatsApp, CPF e endereço completo
- Busca de endereço automática pelo CEP via [ViaCEP](https://viacep.com.br)
- Dados salvos no `localStorage` para não precisar preencher novamente

### Finalização de pedido
- Resumo do pedido com dados do cliente, endereço e itens
- Confirmação envia o pedido direto pelo WhatsApp com mensagem formatada
- Número: (92) 99466-2077

### Outras
- Layout responsivo (mobile, tablet e desktop)
- Animações de entrada nos cards de produto
- Notificações de feedback para ações do usuário

---

## Tecnologias

- HTML5
- CSS3 (variáveis, grid, flexbox, animações)
- JavaScript (ES6+, Fetch API, localStorage, IntersectionObserver)
- [Font Awesome 6](https://fontawesome.com) — ícones
- [Google Fonts](https://fonts.google.com) — Playfair Display + Montserrat
- [ViaCEP](https://viacep.com.br) — API gratuita de consulta de CEP

---

## Contato

**WhatsApp:** (92) 99466-2077  
**E-mail:** contato.cervejariacolarinho@gmail.com
