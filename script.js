const passwordEl = document.getElementById('password');
const generateBtn = document.getElementById('generateBtn');
const uppercaseEl = document.getElementById('uppercase');
const lowercaseEl = document.getElementById('lowercase');
const numbersEl = document.getElementById('numbers');
const symbolsEl = document.getElementById('symbols');

const uppercaseChars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
const lowercaseChars = 'abcdefghijklmnopqrstuvwxyz';
const numbers = '0123456789';
const symbols = '!@#$%^&*()_+~`|}{[]:;?><,./-=';

function generatePassword() {
    let password = '';
    const passwordLength = 12; // Você pode ajustar o tamanho da senha aqui.
    let characters = '';

    if (uppercaseEl.checked) characters += uppercaseChars;
    if (lowercaseEl.checked) characters += lowercaseChars;
    if (numbersEl.checked) characters += numbers;
    if (symbolsEl.checked) characters += symbols;

    if (characters === '') {
        alert('Selecione pelo menos um tipo de caractere!');
        return;
    }

    for (let i = 0; i < passwordLength; i++) {
        const randomIndex = Math.floor(Math.random() * characters.length);
        password += characters[randomIndex];
    }

    passwordEl.value = password;
}

generateBtn.addEventListener('click', generatePassword);

// Gera uma senha inicial ao carregar a página
generatePassword();