// 1. Ouvir o evento de quando o usuário sair do campo CEP  
const campoCep = document.getElementById("cep");

if (campoCep) {
    campoCep.addEventListener("blur", (evento) => {
        const elemento = evento.target;
        
        // Remove qualquer caractere que não seja número
        const cepInformado = elemento.value.replace(/\D/g, ""); 

        // 2. Validar se o CEP tem exatamente 8 dígitos
        if (cepInformado.length !== 8) {
            if (cepInformado.length > 0) {
                alert("Por favor, informe um CEP válido com 8 dígitos.");
            }
            return;
        }

        // 3. Fazer busca no ViaCEP 
        fetch(`https://viacep.com.br/ws/${cepInformado}/json/`)
            .then(response => response.json())
            .then(data => {
                if (!data.erro) {
                    // Preenche os campos no HTML
                    if(document.getElementById('logradouro')) document.getElementById('logradouro').value = data.logradouro;
                    if(document.getElementById('bairro')) document.getElementById('bairro').value = data.bairro;
                    if(document.getElementById('cidade')) document.getElementById('cidade').value = data.localidade;
                    if(document.getElementById('estado')) document.getElementById('estado').value = data.uf;

                    // --- SALVANDO TUDO NO LOCALSTORAGE ---
                    localStorage.setItem("cep", cepInformado);
                    localStorage.setItem("logradouro", data.logradouro);
                    localStorage.setItem("bairro", data.bairro);
                    localStorage.setItem("cidade", data.localidade);
                    localStorage.setItem("estado", data.uf);

                } else {
                    alert("CEP não encontrado.");
                }
            })
            .catch(error => console.error("Erro ao buscar CEP:", error));
    });
}


document.addEventListener("DOMContentLoaded", () => {
    const cepSalvo = localStorage.getItem("cep");
    const logradouroSalvo = localStorage.getItem("logradouro");
    const bairroSalvo = localStorage.getItem("bairro");
    const cidadeSalvo = localStorage.getItem("cidade");
    const estadoSalvo = localStorage.getItem("estado");

    
    if (cepSalvo && document.getElementById("cep")) document.getElementById("cep").value = cepSalvo;
    if (logradouroSalvo && document.getElementById("logradouro")) document.getElementById("logradouro").value = logradouroSalvo;
    if (bairroSalvo && document.getElementById("bairro")) document.getElementById("bairro").value = bairroSalvo;
    if (cidadeSalvo && document.getElementById("cidade")) document.getElementById("cidade").value = cidadeSalvo;
    if (estadoSalvo && document.getElementById("estado")) document.getElementById("estado").value = estadoSalvo;
});