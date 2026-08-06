function getRecommendation() {

    let distance = document.getElementById("distance").value;
    let curve = document.getElementById("curve").value;
    let results = document.getElementById("results");

    let type;
    let throwType;

    if (distance < 200) type = "Putter";
    else if (distance < 350) type = "Midrange";
    else type = "Driver";

    if (curve.includes("left")) throwType = "Backhand";
    else throwType = "Forehand";

    let scored = discs.map(d => {

        let score = 0;

        if (type === "Putter" && d.speed <= 3) score += 3;
        if (type === "Midrange" && d.speed > 3 && d.speed <= 6) score += 3;
        if (type === "Driver" && d.speed > 6) score += 3;

        if (curve === "sharp-left" && d.fade >= 3) score += 3;
        if (curve === "gradual-left" && d.fade === 2) score += 2;
        if (curve === "straight" && d.turn === 0) score += 3;
        if (curve === "gradual-right" && d.turn <= -2) score += 2;
        if (curve === "sharp-right" && d.turn <= -3) score += 3;

        return { ...d, score };
    });

    let best = scored.sort((a, b) => b.score - a.score).slice(0, 3);

    let html = `<h2 style="margin-bottom:10px;">${type} • ${throwType}</h2>`;

    best.forEach(d => {

        let image = `images/${d.name}_${throwType}.jpeg`;

        html += `
        <div class="result-card">
            <img src="${image}" class="disc-img">

            <div class="result-info">
                <h3>${d.name}</h3>
                <div class="flight-numbers">
                    <span class="speed">${d.speed}</span> /
                    <span class="turn">${d.turn}</span> /
                    <span class="fade">${d.fade}</span>
                </div>
            </div>
        </div>
        `;
    });

    results.innerHTML = html;
}