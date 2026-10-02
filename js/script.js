```javascript
document.addEventListener("DOMContentLoaded", function () {

    /* =========================
       ORDER POPUP
    ========================= */

    const orderModal = document.getElementById("orderModal");

    window.openOrder = function (flower, price) {

        if (!orderModal) {
            return;
        }

        orderModal.style.display = "block";

        // Reset all quantities first
        document.getElementById("lilyQty").value = 0;
        document.getElementById("roseQty").value = 0;
        document.getElementById("tulipQty").value = 0;
        document.getElementById("sunflowerQty").value = 0;
        document.getElementById("bouquetQty").value = 0;

        // Add the selected flower
        if (flower === "Lily") {
            document.getElementById("lilyQty").value = 1;
        }

        else if (flower === "Rose") {
            document.getElementById("roseQty").value = 1;
        }

        else if (flower === "Tulip") {
            document.getElementById("tulipQty").value = 1;
        }

        else if (flower === "Sunflower") {
            document.getElementById("sunflowerQty").value = 1;
        }

        else if (flower === "Flower Bouquet") {
            document.getElementById("bouquetQty").value = 1;
        }

        calculateTotal();
    };


    window.closeOrder = function () {

        if (orderModal) {
            orderModal.style.display = "none";
        }

    };


    /* =========================
       CALCULATE TOTAL
    ========================= */

    function calculateTotal() {

        const lilyInput =
            document.getElementById("lilyQty");

        const roseInput =
            document.getElementById("roseQty");

        const tulipInput =
            document.getElementById("tulipQty");

        const sunflowerInput =
            document.getElementById("sunflowerQty");

        const bouquetInput =
            document.getElementById("bouquetQty");


        if (
            !lilyInput ||
            !roseInput ||
            !tulipInput ||
            !sunflowerInput ||
            !bouquetInput
        ) {
            return;
        }


        const lily =
            Number(lilyInput.value) || 0;

        const rose =
            Number(roseInput.value) || 0;

        const tulip =
            Number(tulipInput.value) || 0;

        const sunflower =
            Number(sunflowerInput.value) || 0;

        const bouquet =
            Number(bouquetInput.value) || 0;


        const flowerTotal =
            (lily * 35) +
            (rose * 40) +
            (tulip * 45) +
            (sunflower * 50) +
            (bouquet * 350);


        let wrappingPrice = 0;

        const wrapping =
            document.querySelector(
                'input[name="wrapping"]:checked'
            );


        if (wrapping) {
            wrappingPrice =
                Number(wrapping.value) || 0;
        }


        const total =
            flowerTotal + wrappingPrice;


        const totalElement =
            document.getElementById("orderTotal");


        if (totalElement) {

            totalElement.textContent =
                "₱" + total.toFixed(2);

        }

    }


    /* =========================
       QUANTITY INPUTS
    ========================= */

    const quantityInputs =
        document.querySelectorAll(
            ".selection-item input"
        );


    quantityInputs.forEach(function (input) {

        input.addEventListener(
            "input",
            calculateTotal
        );

    });


    /* =========================
       WRAPPING OPTIONS
    ========================= */

    const wrappingOptions =
        document.querySelectorAll(
            'input[name="wrapping"]'
        );


    wrappingOptions.forEach(function (option) {

        option.addEventListener(
            "change",
            calculateTotal
        );

    });


    /* =========================
       PLACE ORDER
    ========================= */

    window.placeOrder = function () {

        const nameInput =
            document.getElementById("customerName");

        const serviceInput =
            document.getElementById("orderService");

        const orderMessage =
            document.getElementById("orderMessage");


        if (
            !nameInput ||
            !serviceInput ||
            !orderMessage
        ) {
            return;
        }


        const name =
            nameInput.value.trim();

        const service =
            serviceInput.value;


        if (name === "") {

            orderMessage.textContent =
                "Please enter your name.";

            return;
        }


        if (service === "") {

            orderMessage.textContent =
                "Please choose a service.";

            return;
        }


        const lily =
            Number(
                document.getElementById("lilyQty").value
            ) || 0;

        const rose =
            Number(
                document.getElementById("roseQty").value
            ) || 0;

        const tulip =
            Number(
                document.getElementById("tulipQty").value
            ) || 0;

        const sunflower =
            Number(
                document.getElementById("sunflowerQty").value
            ) || 0;

        const bouquet =
            Number(
                document.getElementById("bouquetQty").value
            ) || 0;


        const totalFlowers =
            lily +
            rose +
            tulip +
            sunflower +
            bouquet;


        if (totalFlowers === 0) {

            orderMessage.textContent =
                "Please choose at
```
