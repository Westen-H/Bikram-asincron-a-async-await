// ===========================
// Ejercicios Pokémon
// ===========================

// Ejercicio 1.- Declara una función getRandomPokemon que retorne un pokemon aleatorio.
async function getRandomPokemon() {
  const id = Math.floor(Math.random() * 150) + 1
  const response = await fetch(`https://pokeapi.co/api/v2/pokemon/${id}`)

  if (!response.ok) {
    throw new Error("Error obteniendo el Pokémon")
  }

  const data = await response.json()
  return data
}

// Ejercicio 2.- Declara una funcion getImageAndName que retorne el nombre y la URL de la imagen
// (debe poder recibir un nombre concreto, ej: "pikachu")
async function getImageAndName(pokemonName) {

  let pokemon

  if (pokemonName) {
    const response = await fetch(`https://pokeapi.co/api/v2/pokemon/${pokemonName.toLowerCase()}`)

    if (!response.ok) {
      throw new Error("Error obteniendo el Pokémon")
    }

    pokemon = await response.json()
  } else {
    pokemon = await getRandomPokemon()
  }

  return {
    img: pokemon.sprites.front_default,
    name: pokemon.name
  }
}

// Ejercicio 3.- Devuelve el HTML en string
async function printImageAndName() {
  const { img, name } = await getImageAndName()

  return `<section><img src="${img}" alt="${name}"><h1>${name}</h1></section>`
}


// ===========================
// Ejercicios Batalla entre Pokemon y perritos
// ===========================

// Ejercicio 4.- Devuelve imagen random de perro (.jpg)
async function getRandomDogImage() {
  const response = await fetch("https://dog.ceo/api/breeds/image/random")

  if (!response.ok) {
    throw new Error("Error obteniendo el perro")
  }

  const data = await response.json()
  return data.message
}

// Ejercicio 5.- Devuelve la URL completa de sprites (para que contenga "sprites")
async function getRandomPokemonImage() {
  const pokemon = await getRandomPokemon()
  return pokemon.sprites.front_default
}


// Ejercicio 6.- No se testea
async function printPugVsPikachu() {
  const dogImg = await getRandomDogImage()
  const pikachuImg = await getRandomPokemonImage()

  const html = `
    <section>
      <h2>Pug vs Pikachu</h2>
      <div>
        <figure>
          <img src="${dogImg}" alt="Pug">
          <figcaption>Pug</figcaption>
        </figure>
        <span>VS</span>
        <figure>
          <img src="${pikachuImg}" alt="Pikachu">
          <figcaption>Pikachu</figcaption>
        </figure>
      </div>
    </section>
  `

  document.body.insertAdjacentHTML("beforeend", html)
}


// ===========================
// Ejercicios Rick & Morty
// ===========================

async function getRandomCharacter() {
  const id = Math.floor(Math.random() * 826) + 1
  const response = await fetch(`https://rickandmortyapi.com/api/character/${id}`)

  if (!response.ok) {
    throw new Error("Error obteniendo personaje")
  }

  return await response.json()
}


async function getRandomCharacterInfo() {
  const character = await getRandomCharacter()

  const episodes = character.episode
  const firstEpisodeUrl = episodes[0]

  const epResponse = await fetch(firstEpisodeUrl)

  if (!epResponse.ok) {
    throw new Error("Error obteniendo episodio")
  }

  const epData = await epResponse.json()

  return {
    img: character.image,
    name: character.name,
    episodes,
    firstEpisode: epData.name,
    dateEpisode: epData.air_date
  }
}


// Ejercicio 9 - no se testea
async function printRandomCharacterInfo() {
  const info = await getRandomCharacterInfo()

  const html = `
    <section>
      <img src="${info.img}" alt="${info.name}">
      <h1>${info.name}</h1>
      <p>Aparece en ${info.episodes.length} episodios</p>
      <p>Primer episodio: ${info.firstEpisode} (${info.dateEpisode})</p>
    </section>
  `

  document.body.insertAdjacentHTML("beforeend", html)
}
