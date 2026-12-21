# Eu te amo — Diego & Vitória

Site em Flask com álbum em formato de livro, aventura em três fases e página de surpresa.

## Rodar no computador
```bash
pip install -r requirements.txt
python app.py
```
Abra http://127.0.0.1:5000.

## Publicar no Render
- Build Command: `pip install -r requirements.txt`
- Start Command: `gunicorn app:app`

## Adicionar a trilha sonora
1. Crie a pasta `static/audio` (ela já está incluída neste projeto).
2. Coloque nela um arquivo MP3 que você tenha direito de usar.
3. Renomeie o arquivo para `eu-voce-o-mar-e-ela.mp3`.
4. Envie a pasta `static/audio` para o GitHub e faça o commit.
5. O player aparece automaticamente na página inicial. Ele não toca sozinho; a pessoa aperta play.

Para a música comercial de Luan Santana, prefira um player/link oficial ou uma fonte autorizada. Não baixe nem publique uma cópia sem permissão.

## Sobre a mensagem surpresa
A caixa da página `/final` salva o texto no `localStorage` do navegador atual. Isso significa que fica guardado nesse aparelho/navegador, mas não aparece automaticamente para outra pessoa que abrir o link. Para a Vitória ler a mensagem no site publicado, escreva a declaração no HTML da página final (`templates/final.html`) e envie a alteração ao GitHub.
