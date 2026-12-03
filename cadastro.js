async function cadastrarNotas(nomeAluno, nota1, nota2, nota3, nota4, media) {

    const resultado = document.getElementById('resultado');

    try {

        const resposta = await fetch('http://localhost:3000/cadNotas', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },

            body: JSON.stringify({
                nome: nomeAluno,
                nota1: nota1,
                nota2: nota2,
                nota3: nota3,
                nota4: nota4,
                media: media
            })
        });

        const dados = await resposta.json();

        if (resposta.ok) {
            console.log("Cadastro realizado com sucesso. Id:", dados.id);

            resultado.innerHTML += '<br>✔ Salvo no banco de dados';

        } else {
            console.warn(`❗ Erro ${resposta.status}:`, dados.error);
            resultado.innerHTML += `<br>✖ Não salvou: ${dados.error}`;
        }

    } catch (erro) {
        console.error('🚫 Erro ao tentar falar com a API:', erro.message);
        resultado.innerHTML += '<br>✖ Não foi possível conectar à API (ela está ligada?)';
    }
}

const form = document.getElementById('formNotas');

form.addEventListener("submit", function(event){

    event.preventDefault();

    const nomeAluno = document.getElementById('nome').value;
    const nota1 = Number(document.getElementById('nota1').value);
    const nota2 = Number(document.getElementById('nota2').value);
    const nota3 = Number(document.getElementById('nota3').value);
    const nota4 = Number(document.getElementById('nota4').value);

    const media = (nota1 + nota2 + nota3 + nota4) / 4;

    document.getElementById('resultado').textContent =
        `Aluno: ${nomeAluno} | Média: ${media.toFixed(1)}`;

    cadastrarNotas(nomeAluno, nota1, nota2, nota3, nota4, media);
});
