
const revelarBtn = document.getElementById('revelar-btn');
const pokemonImg = document.getElementById('pokemon-img');
const pokemonNome = document.getElementById('pokemon-nome');
const pokemonTipo = document.getElementById('pokemon-tipo');
const pokemonInput = document.getElementById('pokemon-input');

const NOME_CORRETO = "pikachu";

revelarBtn.addEventListener('click', () => {

    pokemonImg.classList.remove('silhueta');
    
    pokemonNome.textContent = "Pikachu";
    pokemonTipo.textContent = "electric";

    const palpiteUsuario = pokemonInput.value.trim().toLowerCase();
    
    if (palpiteUsuario === NOME_CORRETO) {
        alert("Parabéns! Você acertou, é o Pikachu!");
    } else {
        alert("Errado! O Pokémon era o Pikachu ");
    }
});