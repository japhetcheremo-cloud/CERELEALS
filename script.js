// Auto-fill all select dropdowns with 1-10kg
document.querySelectorAll("select").forEach(select => {
    let options = '<option value="">Select Kgs</option>';
    for (let i = 1; i <= 10; i++) {
        options += `<option value="${i}">${i}kg</option>`;
    }
    select.innerHTML = options;
});

// Send WhatsApp order
function orderProduct(productNameId, productDisplayName) {
    const select = document.getElementById(productNameId);
    const quantity = select.value;

    if (!quantity) {
        alert("Please select quantity first.");
        return;
    }

    const message = `Hello, I want to order ${quantity}kg of ${productDisplayName}.`;
    const phoneNumber = "254701554431";
    const whatsappURL = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;

    window.open(whatsappURL, "_blank");
}

