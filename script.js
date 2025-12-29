const defaultTeams = [
    { name: "Anakurangajar", match: 2, win: 2, lose: 0, score: 4 },
    { name: "Ordinary People", match: 2, win: 2, lose: 0, score: 4 },
    { name: "Happy Party", match: 2, win: 2, lose: 0, score: 4 },
    { name: "Dragsistem", match: 2, win: 1, lose: 1, score: 2 },
    { name: "Kadut Marugul", match: 2, win: 1, lose: 1, score: 2 },
    { name: "Sambelhejo", match: 2, win: 1, lose: 1, score: 2 },
    { name: "Tim Kamera Belakang", match: 2, win: 1, lose: 1, score: 2 },
    { name: "Anomali", match: 2, win: 0, lose: 2, score: 0 },
    { name: "Ashabulion", match: 2, win: 0, lose: 2, score: 0 },
    { name: "Wakanda Empire", match: 2, win: 0, lose: 2, score: 0 }
];

let teams = JSON.parse(localStorage.getItem('mlbb_data')) || defaultTeams;
const PASS_ADMIN = "Orangsukses0203";

function renderTable() {
    // Sortir otomatis berdasarkan skor
    teams.sort((a, b) => b.score - a.score || b.win - a.win);
    
    const tbody = document.getElementById('tableBody');
    const select = document.getElementById('teamSelect');
    tbody.innerHTML = '';
    
    teams.forEach((team, index) => {
        let rank = index + 1;
        let bracketClass = "";

        // LOGIKA BRACKET
        if (rank <= 4) {
            bracketClass = "upper-bracket";
        } else if (rank <= 8) {
            bracketClass = "lower-bracket";
        } else {
            bracketClass = "eliminated";
        }

        tbody.innerHTML += `
            <tr class="${bracketClass}">
                <td>${rank}</td>
                <td style="text-align:left; padding-left:25px;">${team.name}</td>
                <td>${team.match}</td>
                <td>${team.win}</td>
                <td>${team.lose}</td>
                <td class="pts">${team.score}</td>
            </tr>
        `;
    });

    // Update dropdown pilihan tim
    if(select.options.length <= 1) {
        teams.forEach(t => {
            let opt = document.createElement('option');
            opt.value = t.name; opt.textContent = t.name;
            select.appendChild(opt);
        });
    }
}

function checkAuth() {
    const pw = prompt("Masukkan Password Admin:");
    if(pw === PASS_ADMIN) { doUpdate(); } else { alert("Password Salah!"); }
}

function doUpdate() {
    const name = document.getElementById('teamSelect').value;
    const w = parseInt(document.getElementById('winAdd').value) || 0;
    const l = parseInt(document.getElementById('loseAdd').value) || 0;
    if(!name) return alert("Pilih tim!");

    const team = teams.find(t => t.name === name);
    team.win += w;
    team.lose += l;
    team.match += (w + l);
    team.score = (team.win * 2);

    localStorage.setItem('mlbb_data', JSON.stringify(teams));
    location.reload(); 
}

function resetData() {
    if(prompt("Password Admin:") === PASS_ADMIN) {
        if(confirm("Reset semua data?")) {
            localStorage.removeItem('mlbb_data');
            location.reload();
        }
    }
}

// Jalankan fungsi saat halaman dimuat
renderTable();