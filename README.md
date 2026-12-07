# Um cantinho na internet para ela ❤️

Site feito só com HTML, CSS e JavaScript. Nada para instalar, nada de terminal.

## Estrutura
```
index.html   style.css   script.js   content.js   README.md
assets/fotos/   <- suas fotos ficam aqui
```
**Você só precisa mexer em `content.js` e na pasta `assets/fotos/`.**

## 1. Colocar as fotos
1. Copie suas fotos para `assets/fotos/` e nomeie: `foto-01.jpg`, `foto-02.jpg`...
2. Dica: use fotos de até ~300 KB cada (reduza em squoosh.app) para abrir rápido no celular.
3. A `foto-01.jpg` é a foto grande da primeira tela. Prefira uma vertical.
4. Enquanto uma foto não existir, o site mostra uma moldurinha rosa com o nome do arquivo esperado.

## 2. Adicionar uma foto nova
Em `content.js`, na lista `fotos`, copie uma linha e mude:
```js
{ src: "./assets/fotos/foto-07.jpg", caption: "Sua legenda aqui." },
```
(Mantenha a vírgula no fim de cada linha.)

## 3. Mudar textos, nomes e mensagens
Tudo está em `content.js`: seu nome (`meuNome`), o nome dela (`nomeDela`), frases, recados, poemas, a conversa do "Eu te amo / Eu te amo mais", a mensagem dos beijinhos e a carta. Troque só o texto entre aspas. Para a carta, cada parágrafo é um item da lista `paragrafos`.
Um recado com `oculto: "texto"` só aparece quando ela toca nele.

**Importante:** reescreva a carta e as legendas com as suas palavras e memórias. O que está lá é um ponto de partida.

## 4. Publicar no GitHub Pages
1. Crie um repositório no GitHub (ex.: `para-voce`).
2. Envie todos os arquivos (botão **Add file → Upload files**), mantendo a pasta `assets/fotos`.
3. Vá em **Settings → Pages**. Em *Branch*, escolha `main` e a pasta `/ (root)`, depois **Save**.
4. Em ~1 minuto o link aparece: `https://SEU-USUARIO.github.io/para-voce/`. Mande pelo WhatsApp.

Para atualizar: envie os arquivos alterados de novo. Se não aparecer, recarregue com Ctrl+F5.

Se o repositório for público, as fotos também ficam acessíveis a quem tiver o endereço.
