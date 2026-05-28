from flask import Flask, request, jsonify
from flask_cors import CORS
import requests
app = Flask(__name__)

CORS(app)

# 1. Renombramos la variable a 'usuarios_db' para evitar conflictos
# 2. Ponemos las contraseñas entre comillas para que sean texto (strings)


url = 'https://6a1868f11878294b597d0ef3.mockapi.io/api/login/usuarios'

@app.route('/api/data', methods=['POST'])
def login():

    # Hacemos una solicitud GET a la API para obtener los usuarios
    response = requests.get(url)
    usuarios_db = response.json()

    data = request.get_json()
    username = data.get('username')
    password = str(data.get('password')) # Nos aseguramos de que sea texto

    # Iteramos sobre 'usuarios_db', no sobre 'data'
    for user in usuarios_db:
        if username == user['name'] and password == user['password']:
            return jsonify({
                'success': True,
                'name': user['name'],
                'message': 'Login successful'
            }), 200

    return jsonify({
        'success': False, 
        'message': 'Invalid credentials'
    }), 401

if __name__ == '__main__':
    app.run(debug=True)