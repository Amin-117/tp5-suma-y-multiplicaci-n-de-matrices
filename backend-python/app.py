
from flask import Flask, request, jsonify
from flask_cors import CORS

app = Flask(__name__)
CORS(app)

@app.route('/calculate', methods=['POST'])
def calculate():
    data = request.json
    ma = data.get('matrixA')
    mb = data.get('matrixB')
    op = data.get('operation')

    try:
        rA, cA = len(ma), len(ma[0])
        rB, cB = len(mb), len(mb[0])

        if op == 'sum':
            if rA != rB or cA != cB:
                return jsonify({"error": "Dimensiones incompatibles para suma"}), 400
            res = [[ma[i][j] + mb[i][j] for j in range(cA)] for i in range(rA)]
        else:
            if cA != rB:
                return jsonify({"error": "Dimensiones incompatibles para multiplicación"}), 400
            res = [[0 for _ in range(cB)] for _ in range(rA)]
            for i in range(rA):
                for j in range(cB):
                    for k in range(cA):
                        res[i][j] += ma[i][k] * mb[k][j]
        
        return jsonify({"result": res})
    except Exception as e:
        return jsonify({"error": str(e)}), 400

if __name__ == '__main__':
    app.run(port=5000)