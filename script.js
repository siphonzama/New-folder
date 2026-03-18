//alert('Welcome to the calculator!');
console.log('Calculator script loaded successfully.');

document.querySelectorAll('.button').forEach (button => {
    button.addEventListener('click', () => {
        const value = button.textContent;
        const display = document.querySelector('#display');
        if (value === 'C') {
            display.textContent = '';
        } else if (value === '=') {
            try {
                display.textContent = eval(display.textContent);
            } catch (error) {
                display.textContent = 'Error';
            }
            } else {
                display.textContent += value;
            }
    });
});

console.log('ended');
