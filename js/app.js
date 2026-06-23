let selectedMenu = "";

const purchaseModal =
    document.getElementById("purchaseModal");

const successModal =
    document.getElementById("successModal");

document.querySelectorAll(".buy-btn")
    .forEach(button => {

        button.addEventListener("click", () => {

            selectedMenu =
                button.dataset.name;

            document.getElementById("menuName")
                .innerHTML = `<strong>${selectedMenu}</strong>`;

            purchaseModal.classList.add("active");
        });

    });

function closeModal() {
    purchaseModal.classList.remove("active");
}

function closeSuccessModal() {
    successModal.classList.remove("active");
}

function checkout() {

    const qty =
        document.getElementById("qty").value;

    if (qty < 1) {
        alert("Jumlah minimal 1");
        return;
    }

    purchaseModal.classList.remove("active");

    setTimeout(() => {
        successModal.classList.add("active");
    }, 300);
}

window.addEventListener("click", e => {

    if (e.target === purchaseModal) {
        closeModal();
    }

    if (e.target === successModal) {
        closeSuccessModal();
    }

});