let count = 0;

const btn = document.getElementById("actionBtn");
const status = document.getElementById("status");
const resetBtn = document.getElementById("resetBtn");

function performAction() {

    count++;

    btn.classList.add("click-feedback");

    setTimeout(() => {
        btn.classList.remove("click-feedback");
    }, 200);

    status.textContent = `Processed ${count} time${count !== 1 ? "s" : ""}`;

    if (count >= 3) {
        btn.disabled = true;
        btn.classList.add("constrained","disabled-signifier");
        status.textContent = "Limit reached (3 clicks max)";
    }
}

resetBtn.addEventListener("click", resetAction);

function resetAction() {

    count = 0;

    btn.disabled = false;

    btn.classList.remove("constrained","disabled-signifier");

    status.textContent = "Status reset. Try again!";
}