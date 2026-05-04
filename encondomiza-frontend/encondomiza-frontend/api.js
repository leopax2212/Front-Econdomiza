const API_URL = "https://jsonplaceholder.typicode.com";

/* ================= LOGIN ================= */
export async function login(email, password) {
    const response = await fetch(`${API_URL}/posts`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({ email, password })
    });

    const data = await response.json();

    // simulação de validação
    if (email === "admin@email.com" && password === "123456") {
        return {
            token: "fake-jwt-token",
            user: { nome: "Admin" }
        };
    } else {
        throw "Email ou senha inválidos";
    }
}

/* ================= REGISTER ================= */
export async function register(userData) {
    const response = await fetch(`${API_URL}/users`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(userData)
    });

    return await response.json();
}

/* ================= FORGOT PASSWORD ================= */
export async function forgotPassword(email) {
    const response = await fetch(`${API_URL}/posts`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({ email })
    });

    return { message: "Email de recuperação enviado!" };
}