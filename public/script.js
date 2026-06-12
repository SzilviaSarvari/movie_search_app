let FILMS = [];

window.addEventListener("DOMContentLoaded", function () {

    const xhr = new XMLHttpRequest();
    xhr.open("GET", "movies.json", true);
    
    const ratingSelect = document.getElementById("rating");
for (let r = 1; r <= 10; r++) {
    const opt = document.createElement("option");
    opt.value = r;
    opt.textContent = r;
    ratingSelect.appendChild(opt);
}

    xhr.onload = function () {
        if (xhr.status === 200) {
            FILMS = JSON.parse(xhr.responseText);

            const titleSelect = document.getElementById("title");
            FILMS.forEach(film => {
                const opt = document.createElement("option");
                opt.value = film.title;
                opt.textContent = film.title;
                titleSelect.appendChild(opt);
            });

            const yearSelect = document.getElementById("year");
            for (let y = 2025; y >= 1900; y--) {
                const opt = document.createElement("option");
                opt.value = y;
                opt.textContent = y;
                yearSelect.appendChild(opt);
            }
        } else {
            console.error("Nem sikerült betölteni a JSON-t.");
        }
    };

    xhr.send();
});

document.getElementById("searchForm").addEventListener("submit", function (e) {
    e.preventDefault();

    const title = document.getElementById("title").value;
    const year = document.getElementById("year").value;
    const genre = document.getElementById("genre").value;
    const rating = document.getElementById("rating").value;

    let filtered = FILMS.filter(film => {

    const selectedYear = year ? Number(year) : null;
    const selectedRating = rating ? Number(rating) : null;

        return (!title || film.title === title) &&
               (!selectedYear || Number(film.year) === selectedYear) &&
               (!genre || film.genre === genre) &&
               (!selectedRating || Number(film.rating) >= selectedRating);
    });

    const totalCount = filtered.length;
    document.getElementById("resultCount").innerText =
        `Találatok száma: ${totalCount}`;

    const limitedResults = filtered.slice(0, 10);

    const resultDiv = document.getElementById("results");
    //resultDiv.innerHTML = "";

    limitedResults.forEach(film => {
        const card = document.createElement("div");
        card.className = "col-md-4";

        card.innerHTML = `
            <div class="card shadow-sm h-100">
                <div class="card-body">
                    <img src="${film.poster || 'images/no-poster.png'}" class="mb-3 img-fluid" alt="${film.title}"
                        onerror="this.src='images/no-poster.jpg'"
                    >
                    <h5 class="card-title">${film.title}</h5>
                    <p class="card-text"><b>Év:</b> ${film.year}</p>
                    <p class="card-text"><b>Műfaj:</b> ${film.genre}</p>
                    <p class="card-text"><b>Értékelés:</b> ${film.rating}</p>
                </div>
            </div>
        `;

        resultDiv.appendChild(card);
    });
});

