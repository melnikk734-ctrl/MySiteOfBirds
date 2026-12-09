const birdsData = [
    {
        id: "bird-001",
        name: { common_uk: "Дрохва", common_en: "Great Bustard", scientific: "Otis tarda" },
        conservation_status: { iucn_red_list: "VU", ukraine_red_book: "Зникаючий (Endangered)", population_trend: "decreasing" },
        morphology: {
            wingspan_cm: [210, 240],
            weight_kg: [4.0, 16.0],
            plumage_description: "Сіра голова та шия, каштаново-бура спина з чорними смугами. Самці мають помітні вуса-щетинки. Дрохва — це справжній степовий велетень, який за зовнішнім виглядом та поставою дещо нагадує індика. Самці значно більші за самок: їхня вага може досягати від 10 до 16–18 кг, тоді як самок — зазвичай 4–5 кг. Вони мають міцні ноги без заднього пальця, що ідеально пристосовані для бігу по землі, та строкато-руде захисне забарвлення.",
            dimorphism: true
        },
        habitats: [
            { region_name: "Steppe Zone", coordinates: { latitude: 47.1197, longitude: 33.3678 }, habitat_type: "Цілинні степи та агроценози" }
        ],
        threats: [
            { category: "Руйнування середовища", description: "Оранка цілинних степів та інтенсивне сільське господарство.", severity: "Критична" },
            { category: "Інфраструктура", description: "Зіткнення з лініями електропередач та сільгосптехнікою.", severity: "Висока" }
        ],
        media: { hero_image_url: "https://images.unsplash.com/photo-1555169062-013468b4f180" }
    },
    {
        id: "bird-002",
        name: { common_uk: "Чорний лелека", common_en: "Black Stork", scientific: "Ciconia nigra" },
        conservation_status: { iucn_red_list: "LC", ukraine_red_book: "Вразливий (Vulnerable)", population_trend: "stable" },
        morphology: {
            wingspan_cm: [145, 155],
            weight_kg: [2.5, 3.0],
            plumage_description: "Блискуче чорне оперення з зеленуватим та пурпуровим полиском, білий низ. Червоний дзьоб і ноги. За розмірами чорний лелека трохи поступається білому: його вага становить близько 3 кг, а розмах крил досягає 1,85–2 метрів. Птах має надзвичайно красиве забарвлення: майже все його оперення чорне із зеленуватим, фіолетовим та мідно-пурпуровим металевим відливом, і лише груди та черево залишаються сніжно-білими. Дзьоб, ноги та шкіра навколо очей у дорослих птахів мають яскраво-червоний колір.",
            dimorphism: false
        },
        habitats: [
            { region_name: "Polissya", coordinates: { latitude: 51.6748, longitude: 28.8452 }, habitat_type: "Старовікові ліси біля боліт та річок" },
            { region_name: "Carpathians", coordinates: { latitude: 48.4322, longitude: 24.5621 }, habitat_type: "Гірські лісові масиви" }
        ],
        threats: [
            { category: "Вирубка лісів", description: "Зрізання старих гніздових дерев та осушення водно-болотних угідь.", severity: "Висока" }
        ],
        media: { hero_image_url: "https://images.unsplash.com/photo-1578328819058-b69f3a3b0f6b" }
    },
    {
        id: "bird-003",
        name: { common_uk: "Орлан-білохвіст", common_en: "White-tailed Eagle", scientific: "Haliaeetus albicilla" },
        conservation_status: { iucn_red_list: "LC", ukraine_red_book: "Рідкісний (Rare)", population_trend: "increasing" },
        morphology: {
            wingspan_cm: [200, 240],
            weight_kg: [3.1, 6.9],
            plumage_description: "Великий хижий птах із широкими крилами та клиноподібним білим хвостом (у дорослих). Орлан-білохвіст вражає своїми масштабами: вага дорослого птаха становить від 3 до майже 7 кг, а розмах крил досягає вражаючих 2—2,5 метрів. Тіло має темно-буре забарвлення, масивний жовтий дзьоб та міцні жовті лапи. Свою назву він отримав за короткий клиноподібний хвіст, який у дорослих особин стає чисто білим.",
            dimorphism: true
        },
        habitats: [
            { region_name: "Azov-Black Sea Corridor", coordinates: { latitude: 46.1234, longitude: 32.5412 }, habitat_type: "Морські узбережжя, лимани та дельти річок" }
        ],
        threats: [
            { category: "Отруєння", description: "Вторинне отруєння свинцем від мисливських боєприпасів.", severity: "Критична" }
        ],
        media: { hero_image_url: "https://images.unsplash.com/photo-1613953831899-2a9d9e4a3769" }
    }
];

const map = L.map("map").setView([48.3794, 31.1656], 6);
L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
    attribution: "© OpenStreetMap contributors"
}).addTo(map);

const markersLayer = L.layerGroup().addTo(map);

function renderApp(filteredList) {
    const grid = document.getElementById("birdGrid");
    const countLabel = document.getElementById("resultCount");
    grid.innerHTML = "";
    markersLayer.clearLayers();

    countLabel.textContent = `${filteredList.length} вид${filteredList.length === 1 ? "" : filteredList.length < 5 ? "и" : "ів"}`;

    filteredList.forEach(bird => {
        const card = document.createElement("article");
        card.className = "bird-card";
        card.innerHTML = `
            <div>
                <div class="bird-card-media">
                    <img src="${bird.media.hero_image_url}" alt="${bird.name.common_en}">
                    <span class="status-tag">${bird.conservation_status.ukraine_red_book.split(" ")[0]}</span>
                </div>
                <div class="bird-card-body">
                    <h4 class="bird-card-title">${bird.name.common_uk}</h4>
                    <p class="bird-card-latin">${bird.name.scientific} (${bird.name.common_en})</p>
                    <p class="bird-card-desc">${bird.morphology.plumage_description}</p>
                </div>
            </div>
            <div class="bird-card-footer">
                <span class="region-tag">${bird.habitats.map(h => h.region_name).join(", ")}</span>
                <button type="button" onclick="openModal('${bird.id}')" class="detail-btn">Детальніше →</button>
            </div>
        `;
        grid.appendChild(card);

        bird.habitats.forEach(hab => {
            const marker = L.marker([hab.coordinates.latitude, hab.coordinates.longitude]);
            marker.bindPopup(`<b>${bird.name.common_uk}</b><br>${hab.region_name}<br><i>${hab.habitat_type}</i>`);
            markersLayer.addLayer(marker);
        });
    });
}

function filterBirds() {
    const selectedRegion = document.getElementById("regionFilter").value;
    if (selectedRegion === "all") {
        renderApp(birdsData);
    } else {
        const filtered = birdsData.filter(bird =>
            bird.habitats.some(h => h.region_name === selectedRegion)
        );
        renderApp(filtered);
    }
}

function openModal(birdId) {
    const bird = birdsData.find(b => b.id === birdId);
    if (!bird) return;

    const modalContent = document.getElementById("modalContent");
    modalContent.innerHTML = `
        <div class="modal-hero">
            <img src="${bird.media.hero_image_url}" alt="${bird.name.common_uk}">
            <div class="modal-hero-overlay">
                <div>
                    <span class="modal-status-badge">${bird.conservation_status.ukraine_red_book}</span>
                    <h2 class="modal-title">${bird.name.common_uk} <span class="modal-latin">(${bird.name.scientific})</span></h2>
                </div>
            </div>
        </div>
        <div class="modal-body">
            <div>
                <h3 class="modal-section-title">Морфологія та опис</h3>
                <p class="modal-text">${bird.morphology.plumage_description}</p>
                <div class="modal-stats">
                    <div><strong>Розмах крил:</strong> ${bird.morphology.wingspan_cm[0]}–${bird.morphology.wingspan_cm[1]} см</div>
                    <div><strong>Вага:</strong> ${bird.morphology.weight_kg[0]}–${bird.morphology.weight_kg[1]} кг</div>
                </div>
            </div>
            <div>
                <h3 class="modal-section-title">Основні загрози</h3>
                <div class="threats-list">
                    ${bird.threats.map(t => `
                        <div class="threat-item">
                            <div class="threat-header">
                                <span class="threat-category">${t.category}</span>
                                <span class="severity-badge ${t.severity === "Критична" ? "severity-critical" : "severity-high"}">${t.severity}</span>
                            </div>
                            <p class="threat-desc">${t.description}</p>
                        </div>
                    `).join("")}
                </div>
            </div>
        </div>
    `;
    document.getElementById("birdModal").classList.remove("is-hidden");
}

function closeModal() {
    document.getElementById("birdModal").classList.add("is-hidden");
}

function handleBackdropClick(event) {
    if (event.target.id === "birdModal") {
        closeModal();
    }
}

function openWelcomeModal() {
    const modal = document.getElementById("welcomeModal");
    if (modal) {
        modal.classList.remove("is-hidden");
    }
}

function closeWelcomeModal() {
    const modal = document.getElementById("welcomeModal");
    if (modal) {
        modal.classList.add("is-hidden");
    }
}

function handleWelcomeBackdropClick(event) {
    if (event.target.id === "welcomeModal") {
        closeWelcomeModal();
    }
}

document.addEventListener("keydown", function (event) {
    if (event.key === "Escape") {
        closeWelcomeModal();
        closeModal();
    }
});

window.addEventListener("DOMContentLoaded", function () {
    openWelcomeModal();
});

renderApp(birdsData);
document.addEventListener("click", function (event) {
    if (event.target.closest("#welcomeModal .modal-close") || event.target.closest(".welcome-btn")) {
        closeWelcomeModal();
    }
});
