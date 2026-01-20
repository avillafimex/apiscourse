
# Consumir APIs Públicas Open Source con JavaScript

## Instalación (Opcional para Node.js)
```bash
npm install node-fetch
# O usar fetch nativo en Node.js 18+
```

## 1. REST Countries API - Información de Países
```javascript
async function obtenerPais(nombre) {
    const url = `https://restcountries.com/v3.1/name/${nombre}`;
    try {
        const response = await fetch(url);
        if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
        const datos = await response.json();
        
        const pais = datos[0];
        console.log(`País: ${pais.name.common}`);
        console.log(`Capital: ${pais.capital ? pais.capital[0] : 'N/A'}`);
        console.log(`Población: ${pais.population.toLocaleString()}`);
        console.log(`Región: ${pais.region}`);
        
        return datos;
    } catch (error) {
        console.error(`Error: ${error.message}`);
    }
}

// Ejemplo de uso
obtenerPais('colombia');
```

## 2. PokéAPI - Información de Pokémon
```javascript
async function obtenerPokemon(nombreOId) {
    const url = `https://pokeapi.co/api/v2/pokemon/${nombreOId}`;
    try {
        const response = await fetch(url);
        if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
        const pokemon = await response.json();
        
        console.log(`Nombre: ${pokemon.name.charAt(0).toUpperCase() + pokemon.name.slice(1)}`);
        console.log(`Altura: ${pokemon.height / 10} m`);
        console.log(`Peso: ${pokemon.weight / 10} kg`);
        console.log(`Tipos: ${pokemon.types.map(t => t.type.name).join(', ')}`);
        
        return pokemon;
    } catch (error) {
        console.error(`Error: ${error.message}`);
    }
}

// Ejemplo de uso
obtenerPokemon('pikachu');
```

## 3. Quotable API - Citas Aleatorias
```javascript
async function obtenerCita() {
    const url = 'https://api.quotable.io/random';
    try {
        const response = await fetch(url);
        if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
        const cita = await response.json();
        
        console.log(`Cita: "${cita.content}"`);
        console.log(`Autor: ${cita.author}`);
        console.log(`Etiquetas: ${cita.tags.join(', ')}`);
        
        return cita;
    } catch (error) {
        console.error(`Error: ${error.message}`);
    }
}

// Ejemplo de uso
obtenerCita();
```

## 4. CoinGecko API - Precios de Criptomonedas
```javascript
async function obtenerPrecioCrypto(moneda = 'bitcoin') {
    const url = `https://api.coingecko.com/api/v3/simple/price?ids=${moneda}&vs_currencies=usd,eur&include_24hr_change=true`;
    try {
        const response = await fetch(url);
        if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
        const datos = await response.json();
        
        if (datos[moneda]) {
            const precioInfo = datos[moneda];
            console.log(`\n${moneda.toUpperCase()}`);
            console.log(`Precio USD: $${precioInfo.usd.toLocaleString('en-US', {minimumFractionDigits: 2, maximumFractionDigits: 2})}`);
            console.log(`Precio EUR: €${precioInfo.eur.toLocaleString('en-US', {minimumFractionDigits: 2, maximumFractionDigits: 2})}`);
            console.log(`Cambio 24h: ${precioInfo.usd_24h_change.toFixed(2)}%`);
        }
        
        return datos;
    } catch (error) {
        console.error(`Error: ${error.message}`);
    }
}

// Ejemplo de uso
obtenerPrecioCrypto('bitcoin');
```

## 5. The Dog API - Imágenes Aleatorias de Perros
```javascript
async function obtenerImagenPerro() {
    const url = 'https://dog.ceo/api/breeds/image/random';
    try {
        const response = await fetch(url);
        if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
        const datos = await response.json();
        
        console.log(`Imagen: ${datos.message}`);
        console.log(`Status: ${datos.status}`);
        
        return datos;
    } catch (error) {
        console.error(`Error: ${error.message}`);
    }
}

// Ejemplo de uso
obtenerImagenPerro();
```

## 6. JSONPlaceholder - API de Prueba
```javascript
async function obtenerPosts() {
    const url = 'https://jsonplaceholder.typicode.com/posts/1';
    try {
        const response = await fetch(url);
        if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
        const post = await response.json();
        
        console.log(`Título: ${post.title}`);
        console.log(`Cuerpo: ${post.body}`);
        
        return post;
    } catch (error) {
        console.error(`Error: ${error.message}`);
    }
}

async function crearPost(titulo, cuerpo) {
    const url = 'https://jsonplaceholder.typicode.com/posts';
    const datos = {
        title: titulo,
        body: cuerpo,
        userId: 1
    };
    try {
        const response = await fetch(url, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(datos)
        });
        if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
        const resultado = await response.json();
        
        console.log(`Post creado con ID: ${resultado.id}`);
        
        return resultado;
    } catch (error) {
        console.error(`Error: ${error.message}`);
    }
}

// Ejemplo de uso
obtenerPosts();
crearPost('Mi Título', 'Mi contenido');
```

## 7. Open-Meteo - Datos Meteorológicos (Sin API Key)
```javascript
async function obtenerClima(latitud, longitud) {
    const url = `https://api.open-meteo.com/v1/forecast?latitude=${latitud}&longitude=${longitud}&current_weather=true`;
    try {
        const response = await fetch(url);
        if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
        const datos = await response.json();
        
        const clima = datos.current_weather;
        console.log(`Temperatura: ${clima.temperature}°C`);
        console.log(`Velocidad del viento: ${clima.windspeed} km/h`);
        console.log(`Dirección del viento: ${clima.winddirection}°`);
        
        return datos;
    } catch (error) {
        console.error(`Error: ${error.message}`);
    }
}

// Ejemplo de uso (Bogotá, Colombia)
obtenerClima(4.7110, -74.0721);
```

## Manejo de Errores Avanzado
```javascript
async function peticionRobusta(url, timeout = 5000) {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), timeout);
    
    try {
        const response = await fetch(url, { signal: controller.signal });
        clearTimeout(timeoutId);
        
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        
        return await response.json();
    } catch (error) {
        if (error.name === 'AbortError') {
            console.error('Error: La petición excedió el tiempo de espera');
        } else if (error.message.includes('Failed to fetch')) {
            console.error('Error: No se pudo conectar al servidor');
        } else if (error.message.includes('HTTP error')) {
            console.error(`Error HTTP: ${error.message}`);
        } else {
            console.error(`Error inesperado: ${error.message}`);
        }
        return null;
    }
}
```
```
