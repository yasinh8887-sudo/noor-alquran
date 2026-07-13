const params = new URLSearchParams(window.location.search);
const id = params.get("id");
// حفظ آخر سورة
localStorage.setItem("lastSurah", id);

const title = document.getElementById("surahName");
const ayahs = document.getElementById("ayahs");

async function loadSurah() {
    try {
        const response = await fetch(`https://api.quran.gading.dev/surah/${id}`);
        const result = await response.json();

        title.innerText = result.data.name.short;
        const player = document.getElementById("player");

player.src = `https://download.quranicaudio.com/quran/mishaari_raashid_al_3afaasee/${String(id).padStart(3, "0")}.mp3`;

        result.data.verses.forEach((verse) => {
    ayahs.innerHTML += `
        <div class="ayah">
            <p>
                ${verse.text.arab} ۝ ${verse.number.inSurah}
            </p>

            <div class="ayah-buttons">
    <button onclick="copyAyah('${verse.text.arab.replace(/'/g, "\\'")}')">
        📋 نسخ
    </button>

    <button onclick="shareAyah('${verse.text.arab.replace(/'/g, "\\'")}')">
        📤 مشاركة
    </button>
</div>
        </div>
    `;
});
        

    } catch (error) {
        ayahs.innerHTML = "<h2>حدث خطأ أثناء تحميل السورة</h2>";
        console.error(error);
    }
}

const reciter = document.getElementById("reciter");

async function loadAudio() {
    try {
        const reciterId = reciter.value;

        const response = await fetch(
            `https://api.quran.com/api/v4/chapter_recitations/${reciterId}/${id}`
        );

        const data = await response.json();

        document.getElementById("player").src = data.audio_file.audio_url;
    } catch (error) {
        console.error(error);
    }
}

reciter.addEventListener("change", loadAudio);

loadSurah();
loadAudio();
function copyAyah(text) {
    navigator.clipboard.writeText(text);

    alert("✅ تم نسخ الآية");
}async function shareAyah(text) {

    if (navigator.share) {

        await navigator.share({
            title: "نور القرآن",
            text: text
        });

    } else {

        alert("المتصفح لا يدعم المشاركة المباشرة");
    }

}