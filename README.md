# LP Clube de Afiliados — Template Vanilla

Template base em HTML, CSS e JavaScript puros (sem frameworks).
Pensado como ponto de partida para personalizar por cliente/loja.

## Estrutura

```
lp-afiliados/
├── index.html    # Marcação semântica e acessível
├── styles.css    # Design system via CSS variables (:root)
└── script.js     # Máscara CPF/CNPJ, validação, redirecionamentos
```

## Como personalizar

1. **Cores e tipografia**: edite as variáveis em `:root` no topo de `styles.css`
   (`--brand-500`, `--accent-500`, `--font-display` etc).
2. **Token da loja e URLs**: ajuste o objeto `CONFIG` em `script.js`:
   - `TOKEN_LOJA`: token único da loja para o cadastro
   - `URL_LOGIN`: destino do botão "Já faço parte"
   - `URL_REGISTER`: base do destino do botão "Quero fazer parte"
3. **Conteúdo**: textos, títulos e benefícios estão direto no `index.html`.

## Seções

1. Hero com consulta de saldo (CPF/CNPJ com máscara e validação real)
2. Como funciona (3 passos)
3. Como funciona o comissionamento (4 cards + fluxo)
4. Benefícios + Como utilizar resgates
5. CTA final com cadastro

## Acessibilidade

- Skip link, navegação semântica e landmarks (`header`, `main`, `nav`, `footer`)
- Estados de foco visíveis (`:focus-visible`) em toda interação
- Labels associadas, `aria-describedby`, `aria-invalid` e `role="alert"`
- Suporte a `prefers-reduced-motion`
- Alvos de toque com no mínimo 44px
- Contraste validado em texto e botões

## Como abrir

Basta abrir o `index.html` no navegador — sem build, sem dependências.
