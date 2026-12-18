
const schoolData = [
    {
        category: "SMA Negeri",
        icon: "🎓",
        schools: [
            ["SMAN 5 BATAM", 35],
            ["SMAN 19 BATAM", 33],
            ["SMAN 17 BATAM", 32],
            ["SMAN 16 BATAM", 22],
            ["SMAN 1 BATAM", 17],
            ["SMAN 23 BATAM", 17],
            ["SMAN 18 BATAM", 11],
            ["SMAN 4 BATAM", 10],
            ["SMAN 8 BATAM", 10],
            ["SMAN 20 BATAM", 7],
            ["SMAN 22 BATAM", 6],
            ["SMAN 21 BATAM", 5],
            ["SMAN 24 BATAM", 5],
            ["SMAN 12 BATAM", 4],
            ["SMAN 25 BATAM", 4],
            ["SMAN 27 BATAM", 4],
            ["SMAN 3 BATAM", 4],
            ["SMAN 10 BATAM", 3],
            ["SMAN 13 BATAM", 3],
            ["SMAN 15 BATAM", 3],
            ["SMAN 2 BATAM", 3],
            ["SMAN 28 BATAM", 3],
            ["SMAN 11 BATAM", 2],
            ["SMAN 14 BATAM", 2],
            ["SMAN 7 BATAM", 1]
        ]
    },
    {
        category: "SMK Negeri",
        icon: "⚙️",
        schools: [
            ["SMKN 5 BATAM", 139],
            ["SMKN 1 BATAM", 70],
            ["SMKN 3 BATAM", 28],
            ["SMKN 8 BATAM", 12],
            ["SMKN 6 BATAM", 11],
            ["SMKN 7 BATAM", 10],
            ["SMKN 4 BATAM", 8],
            ["SMKN 10 BATAM", 2],
            ["SMKN 2 BATAM", 2],
            ["SMKN 13 BATAM", 1],
            ["SMKN 17 BATAM", 1],
            ["SMKN 9 BATAM", 1]
        ]
    },
    {
        category: "SMA Swasta",
        icon: "🤝",
        schools: [
            ["SMAS TUNAS BARU JIN SEUNG", 5],
            ["SMAS ISLAM TERPADU ULIL ALBAB", 3],
            ["SMA IT HIDAYATULLAH BATAM", 2],
            ["SMAS HARAPAN UTAMA", 2]
        ]
    },
    {
        category: "SMK Swasta",
        icon: "🔧",
        schools: [
            ["SMKS TELADAN BATAM", 10],
            ["SMKS MUHAMMADIYAH BATAM", 7],
            ["SMKIT DARUSSALAM BATAM", 3],
            ["SMKS HANG NADIM BATAM", 2],
            ["SMK AL-AZHAR BATAM", 1]
        ]
    }
];

// Membuat grafik ranking
function createRanking() {
    const container = document.getElementById("rankingContainer");

    container.innerHTML = "";

    schoolData.forEach((group) => {
        // Urutkan dari jumlah terbanyak
        const sortedSchools = [...group.schools].sort(
            (a, b) => b[1] - a[1]
        );

        const total = sortedSchools.reduce(
            (sum, school) => sum + school[1], 0
        );

        const maxValue = sortedSchools[0][1];

        const card = document.createElement("div");
        card.className = "ranking-card";

        const heading = document.createElement("div");
        heading.className = "card-heading";

        heading.innerHTML = `
            <div class="card-title">
                <div class="category-icon">${group.icon}</div>
                <h3>${group.category}</h3>
            </div>
            <span class="school-count">
                ${sortedSchools.length} Sekolah
            </span>
        `;

        const chartList = document.createElement("div");
        chartList.className = "chart-list";

        let previousValue = null;
        let previousRank = null;

        sortedSchools.forEach((school, index) => {
            const name = school[0];
            const value = school[1];

            // Peringkat seri menggunakan competition ranking
            const rank = value === previousValue
                ? previousRank
                : index + 1;

            previousValue = value;
            previousRank = rank;

            const width = (value / maxValue) * 100;

            let rankClass = "";

            if (rank === 1) rankClass = "first";
            else if (rank === 2) rankClass = "second";
            else if (rank === 3) rankClass = "third";

            const row = document.createElement("div");
            row.className = "chart-row";

            row.innerHTML = `
                <div class="rank-number ${rankClass}">
                    ${rank}
                </div>

                <div class="school-name" title="${name}">
                    ${name}
                </div>

                <div class="bar-background">
                    <div class="bar-fill"
                         style="width: ${width}%">
                    </div>
                </div>

                <div class="bar-value">${value}</div>
            `;

            chartList.appendChild(row);
        });

        const footer = document.createElement("div");
        footer.className = "card-footer";
        footer.textContent =
            `Total ${total} pendaftar · ${sortedSchools.length} sekolah`;

        card.appendChild(heading);
        card.appendChild(chartList);
        card.appendChild(footer);

        container.appendChild(card);
    });
}

// Menghitung ringkasan dari data kategori
function updateSummary() {
    const totalSchools = schoolData.reduce(
        (sum, group) => sum + group.schools.length, 0
    );

    const totalApplicants = schoolData.reduce(
        (sum, group) => sum + group.schools.reduce(
            (groupSum, school) => groupSum + school[1], 0
        ), 0
    );

    document.getElementById("totalSekolah").textContent =
        totalSchools;

    document.getElementById("totalPendaftar").textContent =
        totalApplicants;
}

// Jalankan website
updateSummary();
createRanking();
