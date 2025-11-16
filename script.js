const display = document.getElementById('display');
const nums = document.querySelectorAll('.nums_btn');
const ops = document.querySelectorAll('.op_btn');

let currentInput = '';

nums.forEach(btn => {
    btn.addEventListener('click', () => {
        currentInput += btn.id;
        display.value = currentInput;
    });
});

ops.forEach(btn => {
    btn.addEventListener('click', () => {
        const op = btn.id;

        if(op === 'igual') {
            try {
                currentInput = eval(currentInput).toString();
                display.value = currentInput;
            } catch {
                display.value = 'Error';
                currentInput = '';
            }
        } else if(op === 'eliminar_todo') {
            currentInput = '';
            display.value = '';
        } else {
            currentInput += op;
            display.value = currentInput;
        }
    });
});