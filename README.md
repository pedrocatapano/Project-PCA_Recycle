# Recicla.Rio

**Projeto universitário de front-end** sobre separação de resíduos e pontos de coleta na região metropolitana do Rio de Janeiro.

[Abrir a demonstração online](https://pedrocatapano.github.io/Project-PCA_Recycle/)

## O problema

Informações sobre o que separar e onde descartar resíduos nem sempre estão reunidas em um só lugar. O projeto organiza orientações básicas de reciclagem e apresenta uma lista de cooperativas e pontos de coleta em uma interface navegável.

## O que você pode explorar

| Página | O que mostra |
| --- | --- |
| [Início](index.html) | Categorias de resíduos e atalhos para as páginas do projeto. |
| [Sobre](about.html) | Orientações sobre redução, reutilização e reciclagem. |
| [Coleta](colect.html) | Lista pesquisável de pontos e cooperativas, com links para o mapa. |
| [Contato](contact.html) | Formulário demonstrativo com validação no navegador. |

## Como rodar

Clone o repositório e abra `index.html` no navegador. Não é necessário instalar dependências nem compilar. Se preferir usar um servidor local com Python 3:

```sh
git clone https://github.com/pedrocatapano/Project-PCA_Recycle.git
cd Project-PCA_Recycle
python -m http.server 8000
```

Abra `http://localhost:8000`.

## Implementação e limites

- **HTML e CSS** para navegação, conteúdo e layout. Imagens em `img/` e estilos em `style/`.
- **JavaScript** para a busca local em `src/coleta.js` e para a simulação do formulário em `src/Contato.js`. A demo não envia nem armazena mensagens.
- **Site estático**, sem API, banco de dados ou geolocalização. Confirme endereço, horário e materiais aceitos diretamente com o local antes de ir.

[Portfólio de Pedro Catapano](https://pedrocatapano.vercel.app/#work)
