document.getElementById('animeForm').addEventListener('submit', function(event) {
    event.preventDefault();
    const animeName = document.getElementById('animeName').value;
    const animeGenre = document.getElementById('animeGenre').value;
    const releaseDate = document.getElementById('releaseDate').value;

    let animes = JSON.parse(localStorage.getItem('animes')) || [];
    animes.push({ name: animeName, genre: animeGenre, releaseDate: releaseDate });
    localStorage.setItem('animes', JSON.stringify(animes));

    alert('Anime guardado exitosamente');
    document.getElementById('animeName').value = '';
    document.getElementById('animeGenre').value = '';
    document.getElementById('releaseDate').value = '';
    loadAnimes();
});

document.getElementById('searchBar').addEventListener('input', function() {
    const searchTerm = this.value.toLowerCase();
    const animeList = document.getElementById('animeList');
    const animes = animeList.getElementsByTagName('tr');

    Array.from(animes).forEach(anime => {
        const animeText = anime.textContent.toLowerCase();
        if (animeText.includes(searchTerm)) {
            anime.style.display = '';
        } else {
            anime.style.display = 'none';
        }
    });
});

function loadAnimes() {
    const animeList = document.getElementById('animeList');
    animeList.innerHTML = '';

    let animes = JSON.parse(localStorage.getItem('animes')) || [];
    animes.forEach((anime, index) => {
        const tr = document.createElement('tr');
        tr.innerHTML = `
            <th scope="row">${index + 1}</th>
            <td>${anime.name}</td>
            <td>${anime.genre}</td>
            <td>${anime.releaseDate}</td>
            <td><button class="button-delete" onclick="deleteAnime(${index})">Eliminar</button></td>
        `;
        animeList.appendChild(tr);
    });
}

function deleteAnime(index) {
    let animes = JSON.parse(localStorage.getItem('animes')) || [];
    animes.splice(index, 1);
    localStorage.setItem('animes', JSON.stringify(animes));
    loadAnimes();
}

document.addEventListener('DOMContentLoaded', loadAnimes);
