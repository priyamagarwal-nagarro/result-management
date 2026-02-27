const results = [];

document.getElementById("resultForm").addEventListener("submit", function (e) {
    e.preventDefault();

    let isValid = true;

    const roll = document.getElementById("roll");
    const name = document.getElementById("name");
    const dob = document.getElementById("dob");
    const score = document.getElementById("score");

    // Reset previous errors
    document.querySelectorAll("small").forEach(s => s.classList.add("d-none"));
    document.querySelectorAll(".form-control").forEach(i => i.classList.remove("is-invalid"));

    if (roll.value === "") {
        showError(roll, "rollError");
        isValid = false;
    }

    if (name.value.trim() === "") {
        showError(name, "nameError");
        isValid = false;
    }

    if (dob.value === "") {
        showError(dob, "dobError");
        isValid = false;
    }

    if (score.value === "" || score.value < 0 || score.value > 100) {
        showError(score, "scoreError");
        isValid = false;
    }

    if (!isValid) return;

    results.push({
        roll: roll.value,
        name: name.value,
        dob: dob.value,
        score: score.value
    });

    document.getElementById("resultForm").reset();
});

function showError(input, errorId) {
    input.classList.add("is-invalid");
    document.getElementById(errorId).classList.remove("d-none");
}

function showResults() {
    const section = document.getElementById("resultSection");
    const table = document.getElementById("resultTable");

    table.innerHTML = "";

    results.forEach(r => {
        const row = `
            <tr>
                <td>${r.roll}</td>
                <td>${r.name}</td>
                <td>${r.dob}</td>
                <td>${r.score}</td>
            </tr>`;
        table.innerHTML += row;
    });

    section.classList.remove("d-none");
}
