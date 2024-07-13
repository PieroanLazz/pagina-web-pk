document.getElementById('animeForm').addEventListener('submit', function(event) {
    event.preventDefault();
    const animeName = document.getElementById('animeName').value;
    const animeGenre = document.getElementById('animeGenre').value;

    let animes = JSON.parse(localStorage.getItem('animes')) || [];
    animes.push({ name: animeName, genre: animeGenre });
    localStorage.setItem('animes', JSON.stringify(animes));

    alert('Anime guardado exitosamente');
    document.getElementById('animeName').value = '';
    document.getElementById('animeGenre').value = '';
    loadAnimes();
});

document.getElementById('searchBar').addEventListener('input', function() {
    const searchTerm = this.value.toLowerCase();
    const animeList = document.getElementById('animeList');
    const animes = animeList.getElementsByTagName('li');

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
    animes.forEach(anime => {
        const li = document.createElement('li');
        li.textContent = `${anime.name} - Género: ${anime.genre}`;
        animeList.appendChild(li);
    });
}

document.addEventListener('DOMContentLoaded', loadAnimes);
