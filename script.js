document.addEventListener("DOMContentLoaded", () => {
    const input = document.getElementById("pokemonInput");
    const boton = document.getElementById("buscarBtn");
    const resultado = document.getElementById("resultado");

    boton.addEventListener("click", () => {
        const nombre = input.value.trim().toLowerCase();
        if (!nombre) {
            mostrarError("Por favor ingresa un nombre o número de Pokémon.");
            return;
        }
        buscarPokemon(nombre);
    });

    async function buscarPokemon(nombre) {
        try {
            const respuesta = await fetch(`https://pokeapi.co/api/v2/pokemon/${nombre}`);
            
            if (!respuesta.ok) {
                throw new Error("Pokémon no encontrado");
            }

            const data = await respuesta.json();
            mostrarPokemon(data);
        } catch (error) {
            mostrarError(error.message);
        }
    }

    function mostrarPokemon(pokemon) {
        resultado.innerHTML = `
            <h2>${pokemon.name.toUpperCase()} (#${pokemon.id})</h2>
            <img src="${pokemon.sprites.front_default}" alt="${pokemon.name}">
            <p><strong>Altura:</strong> ${pokemon.height / 10} m</p>
            <p><strong>Peso:</strong> ${pokemon.weight / 10} kg</p>
            <p><strong>Tipo:</strong> ${pokemon.types.map(t => t.type.name).join(", ")}</p>
        `;
    }

    function mostrarError(mensaje) {
        resultado.innerHTML = `<p style="color:red;">${mensaje}</p>`;
    }
});