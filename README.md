# PARADOX: Tiny Things! — Prototype v0.1

Primeira base jogável do projeto.

## Incluído

- Menu principal separado (`index.html`)
- Arena separada (`pages/battle.html`)
- Phaser 4.2.1 via CDN
- Dois jogadores locais
- Movimento horizontal
- Salto
- Gravidade
- Colisões
- Plataformas
- Estrutura preparada para assets e novos sistemas

## Controlos

Player 1:
- A / D — mover
- W — saltar

Player 2:
- Setas esquerda / direita — mover
- Seta para cima — saltar

## Testar localmente

Como o Phaser vem de CDN, basta servir a pasta com um servidor HTTP.

### VS Code
Podes usar a extensão Live Server e abrir `index.html`.

### Python
Na pasta do projeto:

```bash
python -m http.server 8000
```

Depois abre:

http://localhost:8000

## GitHub Pages

Podes colocar estes ficheiros no repositório e ativar GitHub Pages para a branch principal.

## Próxima versão sugerida

v0.2:
- salto duplo
- fast fall
- dash
- percentagem de dano
- primeiro ataque
- knockback
