// -------- CONVERTIR --------
document.getElementById("convertBtn").addEventListener("click", () => {

    const usdAmount = document.getElementById("usd").value;

    if (!usdAmount || usdAmount <= 0) {
        alert("Ingrese un monto válido.");
        return;
    }

    const apiKey = "562e89fa51020b620ee5feb1";
    const url = `https://v6.exchangerate-api.com/v6/${apiKey}/latest/USD`;

    fetch(url)
        .then(res => res.json())
        .then(data => {
            const r = data.conversion_rates;

            document.getElementById("results").innerHTML = `
                <p>🇵🇾 Guaraníes: <strong>${(usdAmount * r.PYG).toLocaleString()} Gs</strong></p>
                <p>🇦🇷 Pesos Argentinos: <strong>${(usdAmount * r.ARS).toLocaleString()} ARS</strong></p>
                <p>🇧🇷 Reales: <strong>${(usdAmount * r.BRL).toLocaleString()} BRL</strong></p>
            `;
        })
        .catch(() => alert("Error al obtener cotización."));
});


// -------- MODO OSCURO / CLARO --------
const toggleBtn = document.getElementById("themeToggle");

toggleBtn.addEventListener("click", () => {
    const body = document.body;

    body.classList.toggle("light-mode");
    body.classList.toggle("dark-mode");

    toggleBtn.textContent = 
        body.classList.contains("light-mode") 
        ? "🌙 Modo Oscuro" 
        : "☀️ Modo Claro";
});
