# WEDATA

Plataforma de perfis de alunos desenvolvida com **React + Vite**. Cada aluno possui foto, nome, profissão, idade, descrição e um botão de curtir. O site tem duas páginas: **Meu perfil** e **Outros perfis**.

## Tecnologias

- React
- Vite
- JavaScript
- CSS
- React Router DOM

## Como executar

Pré-requisito: [Node.js](https://nodejs.org/) instalado.

```bash
# instalar as dependências
npm install

# rodar em modo de desenvolvimento
npm run dev

# gerar a versão de produção
npm run build

# verificar o código com o ESLint
npm run lint
```

Depois de rodar `npm run dev`, acesse o endereço mostrado no terminal (normalmente `http://localhost:5173`).

## Páginas

| Rota      | Página         | Descrição                                              |
| --------- | -------------- | ------------------------------------------------------ |
| `/`       | Meu perfil     | Perfil do aluno em destaque, em um card centralizado.  |
| `/perfis` | Outros perfis  | Grade com os perfis dos outros alunos.                 |

A grade de **Outros perfis** se adapta ao tamanho da tela: 3 colunas em computadores, 2 em tablets e 1 em celulares estreitos.

## Funcionalidades

- Navegação entre páginas sem recarregar (React Router DOM).
- Botão de curtir em cada card, com contador próprio.
  Ao clicar, a curtida é adicionada; ao clicar de novo, é removida.
- Layout responsivo para computadores, notebooks, tablets e celulares.
- Cabeçalho reutilizado nas duas páginas, com destaque na página atual.

## Estrutura do projeto

```
public/
├── logo-wedata.png
└── foto-aluno.jpg

src/
├── components/
│   ├── Header/
│   │   ├── Header.jsx
│   │   └── Header.css
│   └── ProfileCard/
│       ├── ProfileCard.jsx
│       └── ProfileCard.css
├── pages/
│   ├── MeuPerfil/
│   │   ├── MeuPerfil.jsx
│   │   └── MeuPerfil.css
│   └── OutrosPerfis/
│       ├── OutrosPerfis.jsx
│       └── OutrosPerfis.css
├── data/
│   └── alunos.js
├── App.jsx
├── App.css
├── index.css
└── main.jsx
```

## Como editar os dados

Todos os perfis ficam em `src/data/alunos.js`.

- **`meuPerfil`**: objeto com os dados da página *Meu perfil*.
- **`alunos`**: array com os perfis da página *Outros perfis*.

### Adicionar um novo aluno

Inclua um novo objeto no array `alunos`:

```js
{
  id: 6,
  nome: "Nome do Aluno",
  profissao: "Profissão",
  idade: 20,
  descricao: "Uma breve descrição.",
  curtidas: 0,
  foto: "/foto-novo-aluno.jpg",
}
```

- O `id` deve ser único.
- Coloque a imagem na pasta `public/` e use o caminho começando com `/`.
- Se o campo `foto` for `null`, o card mostra um avatar provisório com as iniciais do nome.

## Identidade visual

| Uso                         | Cor       |
| --------------------------- | --------- |
| Azul-marinho principal      | `#101936` |
| Azul profundo (cards)       | `#1C294F` |
| Azul de bordas e detalhes   | `#52648F` |
| Azul claro (textos)         | `#D0D9EE` |
| Branco                      | `#FFFFFF` |

As cores estão definidas como variáveis CSS em `src/index.css`. A fonte utilizada é a **Sora** (Google Fonts).

## Próximos passos

- Salvar as curtidas para que não reiniciem ao trocar de página.
- Adicionar as fotos reais dos alunos.
- Criar página de cadastro de novos perfis.