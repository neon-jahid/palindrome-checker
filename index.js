const input = document.getElementById('input');

function reverseString(str) {
    return str.split('').reverse().join('');
}

function check() {
    const value = input.value;
    const reverse = reverseString(value);

    if (value === reverse) {
        document.getElementById('result').textContent = ' P A L I N D R O M E 😁';
    } else {
        document.getElementById('result').textContent = 'Not palindrome😒';
    }
}
