# Mundo phpBB - BBCode Select

Agrupa apenas os **Custom BBCodes** do editor nativo do phpBB em um dropdown, sem trocar o editor e sem alterar o core.

## O que faz

- mantém o editor padrão do phpBB
- mantém os BBCodes nativos como estão
- move apenas os **Custom BBCodes** para um select
- usa JavaScript/CSS da extensão
- carrega traduções `en` e `pt_br`

## Instalação

1. Envie a pasta `mundophpbb/bbcodeselect` para `ext/`
2. Ative a extensão no ACP
3. Limpe o cache do phpBB

## Observações

- A extensão identifica BBCodes customizados pelo índice do botão renderizado no editor.
- O valor padrão do limiar está em `22`, adequado ao toolbar padrão do phpBB 3.3.
- Se algum estilo customizado reorganizar os botões drasticamente, pode ser necessário ajustar o seletor ou o limiar no arquivo `styles/all/template/event/overall_footer_after.html`.
- Esta versão adiciona o carregamento correto do arquivo de idioma via evento `core.user_setup`.
