document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('signupForm');
    const submitBtn = document.getElementById('submitBtn');
    const successMessage = document.getElementById('successMessage');
    const strengthList = document.querySelector('.password-strength');

    const inputs = {
        username: document.getElementById('username'),
        fullName: document.getElementById('fullName'),
        email: document.getElementById('email'),
        password: document.getElementById('password')
    };

    const setError = (input, msg) => {
        input.classList.add('invalid');
        input.nextElementSibling.textContent = msg;
    };

    const clearError = (input) => {
        input.classList.remove('invalid');
        input.nextElementSibling.textContent = '';
    };

    const validate = () => {
        let ok = true;

        const u = inputs.username.value.trim();
        const f = inputs.fullName.value.trim();
        const e = inputs.email.value.trim();
        const p = inputs.password.value;

        if (u.length < 3 || u.length > 15) {
            setError(inputs.username, 'Username must be 3–15 characters');
            ok = false;
        } else clearError(inputs.username);

        if (f.split(' ').length < 2) {
            setError(inputs.fullName, 'Enter full name');
            ok = false;
        } else clearError(inputs.fullName);

        if (!/^\S+@\S+\.\S+$/.test(e)) {
            setError(inputs.email, 'Invalid email');
            ok = false;
        } else clearError(inputs.email);

        strengthList.innerHTML = '';

        const rules = [
            { text: 'At least 8 characters', valid: p.length >= 8 },
            { text: 'Contains number or symbol', valid: /[0-9!@#$%^&*]/.test(p) }
        ];

        rules.forEach(rule => {
            const li = document.createElement('li');
            li.textContent = rule.text;
            li.className = rule.valid ? 'valid' : 'invalid';
            strengthList.appendChild(li);
            if (!rule.valid) ok = false;
        });

        submitBtn.disabled = !ok;
    };

    Object.values(inputs).forEach(input => {
        input.addEventListener('input', validate);
    });

    form.addEventListener('submit', (e) => {
        e.preventDefault();
        if (submitBtn.disabled) return;

        const output = {
            "نام کاربری": inputs.username.value.trim(),
            "نام کامل": inputs.fullName.value.trim(),
            "ایمیل": inputs.email.value.trim(),
            "رمز عبور": "********" 
        };

        console.log(output);

        successMessage.classList.add('show');
        form.reset();
        strengthList.innerHTML = '';
        submitBtn.disabled = true;

        setTimeout(() => {
            successMessage.classList.remove('show');
        }, 3000);
    });
});