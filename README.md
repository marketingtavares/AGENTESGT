# Agentes GT — Central de Agentes para Social Media

Um site simples que mostra, em cards, os agentes de IA (Custom GPTs) que você
criou para a social media das lojas. A pessoa da social media entra, vê o que
cada agente faz, escolhe o que precisa e clica para ir direto ao GPT
personalizado.

## Como é

- **`index.html`** — a página em si
- **`styles.css`** — a aparência (cores, cards, tema claro/escuro)
- **`app.js`** — a lógica (busca, filtros por categoria, montagem dos cards)
- **`agents.js`** — 👉 **é aqui que você mexe**: a lista dos seus agentes

Não precisa instalar nada. É um site estático.

## Como adicionar ou trocar um agente

Abra o arquivo **`agents.js`** e edite a lista. Cada agente é um bloco assim:

```js
{
  nome: "Criador de Legendas",
  descricao: "Gera legendas prontas para posts do feed...",
  categoria: "Conteúdo",
  emoji: "✍️",
  url: "https://chatgpt.com/g/SEU-GPT-AQUI",
  destaque: true,   // opcional — mostra o selo "Destaque"
},
```

- **`url`** → cole o link do seu Custom GPT. Enquanto não tiver o link, deixe
  `url: "#"` que o card mostra o botão como **"Em breve"**.
- **`categoria`** → o site cria os filtros automaticamente a partir das
  categorias que você usar.
- Para um **novo agente**, copie um bloco `{ ... }` inteiro e cole no fim da
  lista, lembrando da vírgula entre eles.

Salve e recarregue a página — pronto.

## Como testar no seu computador

É só abrir o `index.html` no navegador (duplo clique).
Se quiser rodar como um servidor local:

```bash
python3 -m http.server 8000
# depois acesse http://localhost:8000
```

## Como publicar de graça (GitHub Pages)

1. Suba estes arquivos para o repositório no GitHub.
2. No repositório: **Settings → Pages**.
3. Em **Source**, escolha a branch (ex.: `main`) e a pasta `/ (root)`.
4. Salve. Em alguns minutos o site fica no ar em um endereço
   `https://SEU-USUARIO.github.io/AGENTESGT/`.

Depois é só compartilhar esse link com o time das lojas.
