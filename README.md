# Daniel Tambon · Portfólio

Portfólio de Daniel Tambon, desenvolvedor de Salvador (BA) focado em automação e IA (n8n, Python, APIs).
O site é inspirado num dojo japonês à noite: cada seção é um passo do caminho (道), guiado pela rolagem.

## Destaques

- **Cenas guiadas pela rolagem.** Os vídeos do hero, dos portões e do samurai avançam quadro a quadro com o scroll.
- **Portões em pergaminho (kakemono).**
  - No desktop, o pergaminho se desenrola e vai para o lado com o vídeo vertical inteiro.
  - No celular, ele vira tela cheia.
- **O corte (斬).** O samurai corta "o trabalho manual" ao meio, e as palavras se partem no ângulo da lâmina.
  - Na tela em pé, uma câmera virtual percorre o vídeo 16:9.
- **6 idiomas:** português, inglês, espanhol, italiano, alemão e japonês, com rotas `/`, `/en/`, `/es/`, `/it/`, `/de/` e `/ja/`.
- **Tema claro e escuro.** A troca é feita com uma revelação circular (View Transitions), e o site lembra a escolha.
- **Contato por modal.** O formulário envia direto por e-mail via Web3Forms.
  - Sem a chave, ele abre o app de e-mail da pessoa já preenchido.
- **Desempenho.**
  - Os vídeos só baixam perto da tela, e o hero espera a abertura terminar.
  - A fonte dos kanji carrega sem bloquear a primeira pintura.
  - Com "economia de dados" ligada, o site mostra só os pôsteres.
- **Acessibilidade.**
  - Com movimento reduzido, as cenas aparecem prontas, sem animação.
  - Há link para pular ao conteúdo.
  - O menu e o modal funcionam pelo teclado.

## Tecnologias

[Astro](https://astro.build) (site estático), [GSAP](https://gsap.com) (ScrollTrigger e SplitText), [Lenis](https://lenis.darkroom.engineering) (rolagem suave), TypeScript e CSS puro.

## Rodando localmente

Requer Node 22 ou mais recente.

```sh
npm install
npm run dev        # desenvolvimento em http://localhost:4321
npm run build      # gera o site em dist/
npm run preview    # serve o build
```

### Formulário de contato

Crie um arquivo `.env` na raiz com a chave pública do [Web3Forms](https://web3forms.com):

```
PUBLIC_WEB3FORMS_KEY=sua-chave
```

No deploy (Vercel), cadastre a mesma variável em *Settings → Environment Variables*.

## Estrutura

```
src/
  components/   seções do site (Hero, Gate, Cut, Impact, Method, Journey, Projects, Stack, Contact…)
  i18n/         dicionários dos 6 idiomas (pt.ts é o modelo)
  data/         dados neutros de idioma (contatos, projetos, stack, ícones)
  scripts/      main.ts: animações, rolagem, tema, idiomas e formulário
  styles/       global.css: tokens, tipografia e temas
public/media/   vídeos e pôsteres já comprimidos
```
