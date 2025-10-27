const display = document.getElementById('display');
const buttons = document.querySelectorAll('.btn');
let currentInput = '';

buttons.forEach(btn => {
  btn.addEventListener('click', () => {
    const value = btn.getAttribute('data-value');

    if (btn.id === 'clear') {
      currentInput = '';
      display.value = '';
    } else if (btn.id === 'equals') {
      try {
        display.value = eval(currentInput);
        currentInput = display.value;
      } catch {
        display.value = 'Error';
      }
    } else {
      currentInput += value;
      display.value = currentInput;
    }
  });
});
