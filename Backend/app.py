from flask import Flask, request, jsonify
from flask_cors import CORS

app = Flask(__name__)

CORS(app)

# 1. Renombramos la variable a 'usuarios_db' para evitar conflictos
# 2. Ponemos las contraseñas entre comillas para que sean texto (strings)
usuarios_db = [
    {
        'name': 'Fabrizio',
        'password': '1234'
    },
    {
        'name': 'Jane Doe',
        'password': '5678'
    }
]

@app.route('/api/data', methods=['POST'])
def login():
    # 'data' ahora solo representa el JSON que viene de React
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