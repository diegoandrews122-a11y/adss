from flask import Flask, render_template, jsonify
import os

app = Flask(__name__)

PHOTOS = [
    {"file": "foto_01.jpg", "caption": "Você nesse lugar lindo. Gosto de guardar registros seus também, meu bem."},
    {"file": "foto_02.jpg", "caption": "Uma selfie nossa que eu gosto muito. ❤️"},
    {"file": "foto_03.jpg", "caption": "Um registro seu, Diego. Essa lembrança também faz parte da nossa história."},
    {"file": "foto_04.webp", "caption": "Uma lembrança de infância."},
    {"file": "foto_05.jpg", "caption": "Uma foto sua pequenininha. Que lembrança especial!"},
    {"file": "foto_06.jpg", "caption": "Mais uma foto nossa para deixar guardada."},
    {"file": "foto_07.webp", "caption": "A gente no espelho. Gosto muito desse registro nosso."},
    {"file": "foto_08.webp", "caption": "Um momento nosso que merece ficar guardado."},
    {"file": "foto_09.jpg", "caption": "Nós dois juntinhos. Essa foto merece estar aqui."},
    {"file": "foto_10.webp", "caption": "Mais uma lembrança nossa para esse livro."}
]

@app.route("/")
def home():
    return render_template("index.html", has_music=os.path.exists(os.path.join(app.static_folder, "audio", "eu-voce-o-mar-e-ela.mp3")))

@app.route("/historia")
def historia():
    return render_template("historia.html")

@app.route("/album")
def album():
    return render_template("album.html", photos=PHOTOS)

@app.route("/jogo")
def jogo():
    return render_template("jogo.html")

@app.route("/final")
def final():
    return render_template("final.html")

@app.route("/health")
def health():
    return jsonify(ok=True)

if __name__ == "__main__":
    app.run(debug=True)
