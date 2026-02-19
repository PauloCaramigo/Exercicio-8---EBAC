const inputNome = document.getElementById("nome");
const inputSobrenome = document.getElementById("sobrenome");
const inputCep = document.getElementById("cep");
const inputLogradouro = document.getElementById("logradouro");
const inputBairro = document.getElementById("bairro");
const inputComplemento = document.getElementById("complemento");
const inputNumero = document.getElementById("numero");
const inputEstado = document.getElementById("estado");


//#region Insere os valores salvos no localStorage de volta ao formulario
inputNome.value = localStorage.getItem("Nome");
inputSobrenome.value = localStorage.getItem("Sobrenome");
inputCep.value = localStorage.getItem("CEP");
inputLogradouro.value = localStorage.getItem("Logradouro");
inputBairro.value = localStorage.getItem("Bairro");
inputComplemento.value = localStorage.getItem("Complemento");
inputNumero.value = localStorage.getItem("Numero")
inputEstado.value = localStorage.getItem("Estado");
//#endregion

//#region Salva os valores dos inputs do formulario no localStorage sempre que o input perde o foco
inputNome.addEventListener("blur", (event) => {
    localStorage.setItem("Nome", event.target.value);
})

inputSobrenome.addEventListener("blur", (event) => {
    localStorage.setItem("Sobrenome", event.target.value);
})

inputCep.addEventListener("blur", (event) => {
    localStorage.setItem("CEP", event.target.value);

    if (!(event.target.value.length === 8)) { return }

    fetch(`https://viacep.com.br/ws/${event.target.value}/json/`)
    .then(response => response.json())
    .then(data => {
        if (data.erro) { document.getElementById("errorCep").textContent = "CEP informado inválido, corrija-o e tente novamente."; return;}

        inputLogradouro.value = data.logradouro;
        localStorage.setItem("Logradouro", data.logradouro);

        inputBairro.value = data.bairro;
        localStorage.setItem("Bairro", data.bairro);

        inputEstado.value = data.estado;
        localStorage.setItem("Estado", data.estado);
    })
})

inputLogradouro.addEventListener("blur", (event) => {
    localStorage.setItem("Logradouro", event.target.value);
})

inputBairro.addEventListener("blur", (event) => {
    localStorage.setItem("Bairro", event.target.value);
})

inputComplemento.addEventListener("blur", (event) => {
    localStorage.setItem("Complemento", event.target.value);
})

inputNumero.addEventListener("blur", (event) => {
    localStorage.setItem("Numero", event.target.value);
})

inputEstado.addEventListener("blur", (event) => {
    localStorage.setItem("Estado", event.target.value);
})
//#endregion