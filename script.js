document.addEventListener("DOMContentLoaded", () => {

    //filtering for Cats & Menu pages
    const filterButtons = document.querySelectorAll(".filter-btn");
    const filterCards = document.querySelectorAll(".filter-card");

    if (filterButtons.length > 0 && filterCards.length > 0) {
        filterButtons.forEach((Button) => {
            Button.addEventListener("click", () => {
                filterButtons.forEach((btn) => btn.classList.remove("active"));
                Button.classList.add("active");

                const selectedFilter = Button.getAttribute("data-filter");

                filterCards.forEach((card) => {
                    const itemTags = card.getAttribute("data-tags").split(" ");
                    if (selectedFilter === "all" || itemTags.includes(selectedFilter)) {
                        card.style.display = "flex";
                    }
                    else {
                        card.style.display = "none";
                    }
                });
            });
        });
    }

    //lounge reservation form
    const bookingForm = document.getElementById("booking-form");
    const dateInput = document.getElementById("date");
    const confirmMsg = document.getElementById("confirmation-msg");

    if(dateInput) {
        const today = new Date().toISOString().split("T")[0];
        dateInput.setAttribute("min", today);
    }

    if (bookingForm) {
        bookingForm.addEventListener("submit", (event) => {
            event.preventDefault();

            const name = document.getElementById("full-name").value.trim();
            const email = document.getElementById("email").value.trim();
            const date = document.getElementById("date").value;
            const timeSlot = document.getElementById("time-slot").value;
            const guests = parseInt(document.getElementById("guests").value, 10);

            //Blocks monday since cafe is closed
            const chosenDay = new Date(date + "T00:00:00").getDay();
            if (chosenDay === 1) {
                confirmMsg.style.color = "red";
                confirmMsg.textContent =
                    "Sorry! Kit-Tea is closed on Mondays. Please select Tuesday-Sunday.";
                return;
            }

            const totalCost = guests * 12;

            confirmMsg.style.color = "green";
            confirmMsg.innerHTML = `
                <strong>Reservation Confirmed!</strong><br>
                Thank you, ${name}.<br>
                We have reserved <strong>${guests}</strong> spot(s) on <strong>${date}</strong> at <strong>${timeSlot}</strong>.<br>
                Estimated Cost: <strong>${totalCost}</strong> (pay upon entry).<br>
                A receipt has been sent to <em>${email}</em>.
            `;

            bookingForm.reset();
        });
    }

    //adoption button message
    const adoptButtons = document.querySelectorAll(".adopt-btn");

    adoptButtons.forEach((btn) => {
        btn.addEventListener("click", () => {
            const catName = btn.getAttribute("data-cat");
            alert(
                `Intrested in adopting ${catName}?\n\nAsk any Kit-Tea staff member during your visit for an adoption application!`
            );
        });
    });

    const newsletterFrom = document.getElementById("newsletter-form");
    const newsletterFeedback = document.getElementById("newsletter-feedback");

    if (newsletterFrom) {
        newsletterFrom.addEventListener("submit", (event) => {
            event.preventDefault();
            const emailInput = document.getElementById("newsletter-email");
            newsletterFeedback.textContent = `Subscribed! Updates will be sent to ${emailInput.value}.`;
            emailInput.value = "";
        });
    }

});