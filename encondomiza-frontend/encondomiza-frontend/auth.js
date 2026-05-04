import { login, register, forgotPassword } from './api.js';

function setLoading(button, isLoading) {
    if (isLoading) {
        button.dataset.originalText = button.innerText;
        button.innerText = "Carregando...";
        button.disabled = true;
    } else {
        button.innerText = button.dataset.originalText;
        button.disabled = false;
    }
}

function showMessage(msg, type = "success") {
    let msgBox = document.getElementById("msg-box");

    if (!msgBox) {
        msgBox = document.createElement("div");
        msgBox.id = "msg-box";
        document.body.appendChild(msgBox);
    }

    msgBox.innerText = msg;
    msgBox.className = `msg ${type}`;

    setTimeout(() => {
        msgBox.className = "msg";
    }, 3000);
}

/* ================= LOGIN ================= */
document.querySelector("#login-screen .btn-main")
.addEventListener("click", async (e) => {

    const email = document.querySelector("#login-screen input[type='email']").value;
    const password = document.querySelector("#login-screen input[type='password']").value;
    const btn = e.target;

    if (!email || !password) {
        return showMessage("Preencha todos os campos", "error");
    }

    setLoading(btn, true);

    try {
        const res = await login(email, password);

        localStorage.setItem("token", res.token);
        showMessage("Login realizado!");

        setTimeout(() => {
            window.location.href = "index.html";
        }, 1000);

    } catch (err) {
        showMessage(err, "error");
    }

    setLoading(btn, false);
});


/* ================= REGISTER ================= */
document.querySelector("#register-screen .btn-main")
.addEventListener("click", async (e) => {

    const inputs = document.querySelectorAll("#register-screen input");
    const data = {
        nome: inputs[0].value,
        email: inputs[1].value,
        senha: inputs[2].value
    };

    const btn = e.target;

    if (!data.nome || !data.email || !data.senha) {
        return showMessage("Preencha todos os campos", "error");
    }

    setLoading(btn, true);

    const res = await register(data);

    showMessage(res);
    setLoading(btn, false);

    showScreen("login-screen");
});


/* ================= FORGOT ================= */
document.querySelector("#forgot-screen .btn-main")
.addEventListener("click", async (e) => {

    const email = document.querySelector("#forgot-screen input").value;
    const btn = e.target;

    if (!email) {
        return showMessage("Digite seu email", "error");
    }

    setLoading(btn, true);

    const res = await forgotPassword(email);

    showMessage(res);
    setLoading(btn, false);

    showScreen("login-screen");
});


/* ================= TROCA DE TELAS ================= */
window.showScreen = function (screenId) {
    document.querySelectorAll('.form-screen').forEach(screen => {
        screen.classList.remove('active');
    });

    document.getElementById(screenId).classList.add('active');
}