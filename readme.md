# Gerador de QR Code e utilitários

Aplicação de terminal em Node.js que reúne pequenas ferramentas acessadas por um menu interativo.

## Ferramentas disponíveis
- **Gerador de QR Code:** cria um QR Code e o apresenta no terminal.
- **Gerador de senha:** executa a rotina de criação de senhas.
- **Criação de Gmail:** opção que chama o módulo correspondente do projeto.

## Como funciona
Ao iniciar a aplicação, um menu pergunta qual ferramenta o usuário deseja utilizar. A escolha direciona a execução para o serviço correspondente.

## Tecnologias
- Node.js com módulos ES.
- JavaScript.
- `prompt` para interação no terminal.
- `qrcode-terminal` para exibir QR Codes.
- `chalk` para estilização de texto no terminal.

## Como executar
1. Instale o Node.js.
2. Clone o repositório e abra a pasta no terminal.
3. Execute `npm install`.
4. Configure as variáveis de ambiente necessárias no arquivo `.env`.
5. Execute `npm start`.

> Projeto de estudo de módulos, organização por serviços e aplicações interativas no terminal.
