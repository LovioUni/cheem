from flask import Flask, render_template, request, jsonify, redirect, url_for
from entities.winner import Winner

app = Flask(__name__)

@app.route('/')
def index():
    return render_template('index.html')

@app.route('/winner', methods=['POST'])
def save_winner():
    data = request.get_json()

    winner = Winner(id=0, name=data['name'], email=data['email'], phrase=data['phrase'], intentos=data['intentos'])

    winner.save()
    if winner.id != 0:
        return jsonify({"success": True, "id": winner.id}), 201
    else:
        return jsonify({"success": False}), 500


@app.route('/winners', methods=['GET'])
def get_winners():
    winners = Winner.get_all_ordered()  
    return render_template('winners.html', winners=winners)


@app.route('/winner/<int:id>', methods=['POST'])
def delete_winner_route(id):
    success = Winner.delete(id)
    if success:
        return redirect(url_for('get_winners'))
    else:
        return "Error al eliminar", 500

if __name__ == '__main__':
    app.run(host='0.0.0.0', port=5002)