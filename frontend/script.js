function generateMatrices() {
    const rA = document.getElementById('rowsA').value;
    const cA = document.getElementById('colsA').value;
    const rB = document.getElementById('rowsB').value;
    const cB = document.getElementById('colsB').value;

    createTable('containerA', 'A', rA, cA);
    createTable('containerB', 'B', rB, cB);
}

function createTable(containerId, name, rows, cols) {
    const container = document.getElementById(containerId);
    container.innerHTML = `<h3>Matriz ${name}</h3>`;
    const table = document.createElement('table');
    for (let i = 0; i < rows; i++) {
        const tr = document.createElement('tr');
        for (let j = 0; j < cols; j++) {
            const td = document.createElement('td');
            td.innerHTML = `<input type="number" class="mat-${name}" data-row="${i}" data-col="${j}">`;
            tr.appendChild(td);
        }
        table.appendChild(tr);
    }
    container.appendChild(table);
}

async function calculate(backend) {
    const op = document.getElementById('operation').value;
    const matrixA = getMatrixData('A', 'rowsA', 'colsA');
    const matrixB = getMatrixData('B', 'rowsB', 'colsB');

    const url = backend === 'node' ? 'http://localhost:3000/calculate' : 'http://localhost:5000/calculate';

    try {
        const response = await fetch(url, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ matrixA, matrixB, operation: op })
        });

        const data = await response.json();
        if (!response.ok) throw new Error(data.error || 'Error desconocido');
        
        displayResult(data.result);
    } catch (err) {
        alert("Error: " + err.message);
    }
}

function getMatrixData(name, rId, cId) {
    const rows = parseInt(document.getElementById(rId).value);
    const cols = parseInt(document.getElementById(cId).value);
    let matrix = [];
    const inputs = document.querySelectorAll(`.mat-${name}`);
    
    let k = 0;
    for (let i = 0; i < rows; i++) {
        let row = [];
        for (let j = 0; j < cols; j++) {
            const val = inputs[k++].value;
            if (val === "") throw new Error(`Faltan valores en la Matriz ${name}`);
            row.push(Number(val));
        }
        matrix.push(row);
    }
    return matrix;
}

function displayResult(res) {
    const div = document.getElementById('result');
    div.innerHTML = "<h3>Resultado:</h3>";
    const table = document.createElement('table');
    res.forEach(row => {
        const tr = document.createElement('tr');
        row.forEach(val => {
            const td = document.createElement('td');
            td.innerText = val;
            tr.appendChild(td);
        });
        table.appendChild(tr);
    });
    div.appendChild(table);
}