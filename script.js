const container = document.getElementById("surahs");
const search = document.getElementById("search");

let surahs = [];

async function loadSurahs() {
    try {
        const response = await fetch("https://api.alquran.cloud/v1/surah");
        const data = await response.json();

        surahs = data.data;
        displaySurahs(surahs);

    } catch (error) {
        console.error(error);
        container.innerHTML = "<h2>تعذر تحميل السور</h2>";
    }
}

function displaySurahs(list) {
    container.innerHTML = "";

    list.forEach((surah) => {
        container.innerHTML += `
            <div class="card" onclick="openSurah(${surah.number})">
                <h2>${surah.number}</h2>
                <h3>${surah.name}</h3>

                <p>📖 عدد الآيات: ${surah.numberOfAyahs}</p>

                <p>
                    ${surah.revelationType === "Meccan" ? "🕌 مكية" : "🕌 مدنية"}
                </p>

                <button onclick="event.stopPropagation(); addToFavorite(${surah.number}, '${surah.name}')">
                    ⭐ إضافة للمفضلة
                </button>
            </div>
        `;
    });
}

search.addEventListener("input", () => {
    const value = search.value.trim();

    const filtered = surahs.filter((surah) =>
        surah.name.includes(value)
    );

    displaySurahs(filtered);
});

function openSurah(id) {
    window.location.href = `surah.html?id=${id}`;
}

function addToFavorite(id, name) {

    let favorites = JSON.parse(localStorage.getItem("favorites")) || [];

    const exists = favorites.find(item => item.id === id);

    if (!exists) {

        favorites.push({
            id: id,
            name: name
        });

        localStorage.setItem("favorites", JSON.stringify(favorites));

        alert("✅ تمت إضافة السورة إلى المفضلة");

    } else {

        alert("⭐ السورة موجودة بالفعل في المفضلة");
    }
}

loadSurahs();
const continueBtn = document.getElementById("continueBtn");

const lastSurah = localStorage.getItem("lastSurah");

if (lastSurah) {
    continueBtn.style.display = "block";

    continueBtn.onclick = () => {
        window.location.href = `surah.html?id=${lastSurah}`;
    };
} else {
    continueBtn.style.display = "none";
}
if ("serviceWorker" in navigator) {
    window.addEventListener("load", () => {
        navigator.serviceWorker.register("./sw.js")
            .then(() => console.log("Service Worker تم تسجيله بنجاح"))
            .catch(error => console.error("خطأ:", error));
    });
}