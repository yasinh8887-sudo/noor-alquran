const container = document.getElementById("favorites");

let favorites = JSON.parse(localStorage.getItem("favorites")) || [];

if (favorites.length === 0) {

    container.innerHTML = `
        <h2 style="text-align:center; margin-top:40px;">
            ⭐ لا توجد سور في المفضلة
        </h2>
    `;

} else {

    favorites.forEach((surah) => {

        container.innerHTML += `
            <div class="card" onclick="openSurah(${surah.id})">

                <h2>${surah.name}</h2>

                <button onclick="event.stopPropagation(); removeFavorite(${surah.id})">
                    🗑 حذف
                </button>

            </div>
        `;

    });

}

function openSurah(id) {
    window.location.href = `surah.html?id=${id}`;
}

function removeFavorite(id) {

    favorites = favorites.filter(item => item.id !== id);

    localStorage.setItem("favorites", JSON.stringify(favorites));

    location.reload();
}