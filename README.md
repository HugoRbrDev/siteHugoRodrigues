# Currículo Hugo Rodrigues

Site de currículo pessoal desenvolvido com HTML, CSS, JavaScript, Tailwind CSS e Vite.

## 🚀 Tecnologias

- **HTML5**
- **CSS3**
- **JavaScript (ES6+)**
- **Tailwind CSS**
- **Vite**

## 📋 Funcionalidades

- ✅ Posicionamento para vagas de BI e Dados (hero, case de BI em destaque, timeline)
- ✅ Todo o conteúdo em `src/content.js` — edite textos sem mexer no layout
- ✅ Tema claro/escuro (segue o sistema; escolha manual fica salva)
- ✅ Galeria de telas dos projetos em modal, com carregamento sob demanda
- ✅ Botão "Baixar currículo" aparece automaticamente ao colocar `public/curriculo-hugo-rodrigues.pdf`
- ✅ Responsivo, com menu mobile acessível

## 🛠️ Instalação

1. Instale as dependências:

```bash
npm install
```

2. Inicie o servidor de desenvolvimento:

```bash
npm run dev
```

3. Acesse no navegador:

```
http://localhost:3000
```

## 📦 Build para Produção

```bash
npm run build
```

Os arquivos serão gerados na pasta `dist/`.

## 📁 Estrutura do Projeto

```
CurriculoHugo/
├── index.html
├── package.json
├── vite.config.js
├── tailwind.config.js
├── postcss.config.js
├── src/
│   ├── main.js
│   ├── App.js
│   ├── style.css
│   ├── components/
│       └── Partes do sites componentizados
│   └── assets/
│       └──imagens públicas
│
└── README.md
```

## 🎨 Personalização

- Botão de troca de tema

## 📱 Responsividade

O site é totalmente responsivo e se adapta a:

- 📱 Mobile (< 768px)
- 📱 Tablet (768px - 1024px)
- 💻 Desktop (> 1024px)

## 📄 Licença

Este projeto é de uso pessoal.
