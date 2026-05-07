// ================= EMAILJS =================

emailjs.init("JxsC1SXeUxXrlt_iO");


// ================= SIDEBAR =================

const sidebar = document.getElementById("sidebar");
const menuBtn = document.getElementById("menuBtn");
const menuIcon = document.getElementById("menuIcon");
const overlay = document.getElementById("overlay");

// Toggle Sidebar
function toggleSidebar() {

    // Open / Close Sidebar
    sidebar.classList.toggle("-translate-x-full");

    // Show / Hide Overlay
    overlay.classList.toggle("hidden");

    // Change Menu Icon
    if (sidebar.classList.contains("-translate-x-full")) {

        menuIcon.classList.remove("fa-xmark");
        menuIcon.classList.add("fa-bars");

    } else {

        menuIcon.classList.remove("fa-bars");
        menuIcon.classList.add("fa-xmark");

    }
}

// Sidebar Button Click
menuBtn.addEventListener("click", toggleSidebar);

// Overlay Click
overlay.addEventListener("click", toggleSidebar);



// ================= PAGE SWITCHING =================

function showPage(pageId) {

    // Hide all pages
    document.querySelectorAll(".page").forEach(page => {
        page.classList.add("hidden");
    });

    // Show selected page
    document.getElementById(pageId).classList.remove("hidden");



    // ================= ACTIVE MENU =================

    document.querySelectorAll(".menu-item").forEach(item => {

        // Remove active styles
        item.classList.remove(
            "bg-lime-600",
            "text-white",
            "shadow-lg"
        );

        // Add normal hover style
        item.classList.add(
            "hover:bg-lime-50"
        );

    });



    // Active Button
    const activeBtn = document.querySelector(
        `[data-page="${pageId}"]`
    );

    if (activeBtn) {

        activeBtn.classList.add(
            "bg-lime-600",
            "text-white",
            "shadow-lg"
        );

        activeBtn.classList.remove(
            "hover:bg-lime-50"
        );
    }



    // Close mobile sidebar
    if (window.innerWidth < 1024) {

        sidebar.classList.add("-translate-x-full");

        overlay.classList.add("hidden");

        menuIcon.classList.remove("fa-xmark");

        menuIcon.classList.add("fa-bars");
    }
}


// ================= REVENUE CHART =================

const revenueCanvas = document.getElementById("revenueChart");

if (revenueCanvas) {

    new Chart(revenueCanvas, {

        type: "line",

        data: {
            labels: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat"],

            datasets: [{
                label: "Revenue",
                data: [4200, 3900, 5100, 4700, 6200, 7600],
                borderColor: "#16a34a",
                backgroundColor: "rgba(22,163,74,0.15)",
                tension: 0.4,
                fill: true
            }]
        },

        options: {
            responsive: true,

            plugins: {
                legend: {
                    display: false
                }
            },

            scales: {
                y: {
                    beginAtZero: true
                }
            }
        }

    });

}



// ================= PRODUCT CHART =================

const productCanvas = document.getElementById("productChart");

if (productCanvas) {

    new Chart(productCanvas, {

        type: "bar",

        data: {
            labels: ["Rice", "Milk", "Bread", "Eggs", "Sugar"],

            datasets: [{
                data: [195, 180, 150, 130, 120],
                backgroundColor: "#f97316",
                borderRadius: 10
            }]
        },

        options: {
            responsive: true,
            indexAxis: "y",

            plugins: {
                legend: {
                    display: false
                }
            },

            scales: {
                x: {
                    beginAtZero: true
                }
            }
        }

    });

}



// ================= BILLING =================

let cart = [];


// ================= ADD PRODUCT =================

function addProduct(name, price) {

    const existing = cart.find(item => item.name === name);

    if (existing) {

        existing.qty++;

    } else {

        cart.push({
            name,
            price,
            qty: 1
        });

    }

    renderCart();
}



// ================= RENDER CART =================

function renderCart() {

    const invoiceItems = document.getElementById("invoiceItems");

    // Safety Check
    if (!invoiceItems) return;

    invoiceItems.innerHTML = "";

    let subtotal = 0;
    let totalItems = 0;

    cart.forEach((item, index) => {

        const total = item.price * item.qty;

        subtotal += total;

        totalItems += item.qty;

        invoiceItems.innerHTML += `

        <div class="border border-gray-300 rounded-2xl p-4">

            <div class="grid grid-cols-2 md:grid-cols-4 gap-4 items-center">

                <!-- Product -->
                <div>

                    <h3 class="font-semibold text-lg">
                        ${item.name}
                    </h3>

                </div>

                <!-- Quantity -->
                <div class="flex items-center gap-3">

                    <button 
                        onclick="decreaseQty(${index})"
                        class="w-8 h-8 rounded-full bg-gray-200 hover:bg-gray-300 transition">

                        -

                    </button>

                    <span class="font-bold text-lg">
                        ${item.qty}
                    </span>

                    <button 
                        onclick="increaseQty(${index})"
                        class="w-8 h-8 rounded-full bg-gray-200 hover:bg-gray-300 transition">

                        +

                    </button>

                </div>

                <!-- Price -->
                <div class="font-semibold text-lg">

                    ₹${item.price}

                </div>

                <!-- Total -->
                <div class="flex items-center justify-between">

                    <span class="font-bold text-lg">
                        ₹${total}
                    </span>

                    <button 
                        onclick="removeItem(${index})"
                        class="text-red-500 text-xl hover:scale-125 transition">

                        <i class="fa-solid fa-trash"></i>

                    </button>

                </div>

            </div>

        </div>

        `;
    });

    // GST Calculation
    const gst = subtotal * 0.05;

    // Grand Total
    const grandTotal = subtotal + gst;

    // Update Totals
    document.getElementById("subtotal").innerText = `₹${subtotal}`;

    document.getElementById("gst").innerText = `₹${gst.toFixed(2)}`;

    document.getElementById("grandTotal").innerText = `₹${grandTotal.toFixed(2)}`;

    document.getElementById("itemCount").innerText = `${totalItems} Items`;
}



// ================= INCREASE QUANTITY =================

function increaseQty(index) {

    cart[index].qty++;

    renderCart();
}



// ================= DECREASE QUANTITY =================

function decreaseQty(index) {

    if (cart[index].qty > 1) {

        cart[index].qty--;

    } else {

        cart.splice(index, 1);

    }

    renderCart();
}



// ================= REMOVE ITEM =================

function removeItem(index) {

    cart.splice(index, 1);

    renderCart();
}



// ================= INITIAL LOAD =================

renderCart();


// ================= pop up page PRODUCT MODAL =================

function openProductModal() {

    document.getElementById("productModal")
    .classList.remove("hidden");
}

function closeProductModal() {

    document.getElementById("productModal")
    .classList.add("hidden");
}



// ================= SAVE PRODUCT =================

function saveProduct() {

    // Get Values
    const name = document.getElementById("productName").value;

    const sku = document.getElementById("productSKU").value;

    const stock = document.getElementById("productStock").value;

    const price = document.getElementById("productPrice").value;

    const gst = document.getElementById("productGST").value;

    // Validation
    if (
        name === "" ||
        sku === "" ||
        stock === "" ||
        price === "" ||
        gst === ""
    ) {

        alert("Please fill all fields");

        return;
    }

    // Table Body
    const table = document.getElementById("productTableBody");

    // Add Row
    
    table.innerHTML += `

<div
class="product-row grid grid-cols-2 md:grid-cols-6 gap-4 md:gap-0 px-6 py-6 border-b border-gray-300 items-center hover:bg-gray-50 transition">

    <div class="font-semibold text-lg product-name">
        ${name}
    </div>

    <div class="text-lg product-sku">
        ${sku}
    </div>

    <div class="text-lg product-price">
        ₹${price}
    </div>

    <div class="text-lg product-stock">
        ${stock}
    </div>

    <div class="text-lg product-gst">
        ${gst}%
    </div>

    <div class="flex items-center gap-5 text-2xl">

        <!-- Edit -->
        <button
            onclick="editProduct(this)"
            class="text-green-700 hover:scale-125 transition">

            <i class="fa-solid fa-pen"></i>

        </button>

        <!-- Delete -->
        <button
            onclick="deleteProduct(this)"
            class="text-red-500 hover:scale-125 transition">

            <i class="fa-solid fa-trash"></i>

        </button>

    </div>

</div>

`;

    // Clear Inputs
    document.getElementById("productName").value = "";

    document.getElementById("productSKU").value = "";

    document.getElementById("productStock").value = "";

    document.getElementById("productPrice").value = "";

    document.getElementById("productGST").value = "";

    // Close Modal
    closeProductModal();
}


// ================= DELETE PRODUCT =================

function deleteProduct(button) {

    button.closest(".product-row").remove();
}

// ================= EDIT PRODUCT =================

function editProduct(button) {

    const row = button.closest(".product-row");

    // Get Existing Data
    const name = row.querySelector(".product-name").innerText;

    const sku = row.querySelector(".product-sku").innerText;

    const price = row.querySelector(".product-price")
        .innerText.replace("₹", "");

    const stock = row.querySelector(".product-stock").innerText;

    const gst = row.querySelector(".product-gst")
        .innerText.replace("%", "");

    // Fill Modal Inputs
    document.getElementById("productName").value = name;

    document.getElementById("productSKU").value = sku;

    document.getElementById("productPrice").value = price;

    document.getElementById("productStock").value = stock;

    document.getElementById("productGST").value = gst;

    // Open Modal
    openProductModal();

    // Delete Old Row
    row.remove();
}


// ================= CUSTOMER MODAL =================

function openCustomerModal() {

    document.getElementById("customerModal")
    .classList.remove("hidden");
}

function closeCustomerModal() {

    document.getElementById("customerModal")
    .classList.add("hidden");
}



// ================= SAVE CUSTOMER =================

function saveCustomer() {

    const name =
    document.getElementById("customerName").value;

    const phone =
    document.getElementById("customerPhone").value;

    const email =
    document.getElementById("customerEmail").value;

    if (name === "" || phone === "") {

        alert("Please fill required fields");

        return;
    }

    const table =
    document.getElementById("customerTableBody");

    table.innerHTML += `

    <div
    class="customer-row grid grid-cols-1 md:grid-cols-5 gap-4 px-6 py-6 border-b border-gray-300 items-center hover:bg-gray-50 transition">

        <div class="customer-name text-xl font-medium">
            ${name}
        </div>

        <div class="customer-phone">
            ${phone}
        </div>

        <div class="customer-email">
            ${email}
        </div>

        <div class="customer-total>
            ₹0
        </div>

        <div class="flex items-center md:justify-center gap-5 text-2xl">

            <!-- Edit -->
            <button
            onclick="editCustomer(this)"
            class="text-green-700 hover:scale-125 transition">

                <i class="fa-solid fa-pen"></i>

            </button>

            <!-- Delete -->
            <button
            onclick="deleteCustomer(this)"
            class="text-red-500 hover:scale-125 transition">

                <i class="fa-solid fa-trash"></i>

            </button>

        </div>

    </div>

    `;

    // Clear Inputs
    document.getElementById("customerName").value = "";

    document.getElementById("customerPhone").value = "";

    document.getElementById("customerEmail").value = "";

    // Close Modal
    closeCustomerModal();
}



// ================= DELETE CUSTOMER =================

function deleteCustomer(button) {

    button.closest(".customer-row").remove();
}



// ================= EDIT CUSTOMER =================

function editCustomer(button) {

    const row =
    button.closest(".customer-row");

    const name =
    row.querySelector(".customer-name").innerText;

    const phone =
    row.querySelector(".customer-phone").innerText;

    const email =
    row.querySelector(".customer-email").innerText;

    document.getElementById("customerName").value = name;

    document.getElementById("customerPhone").value = phone;

    document.getElementById("customerEmail").value = email;

    openCustomerModal();

    row.remove();
}

// ================= INVOICE =================

function openInvoice() {

    document.getElementById("invoiceModal")
    .classList.remove("hidden");

    const invoiceItems =
    document.getElementById("invoicePreviewItems");

    invoiceItems.innerHTML = "";

    let subtotal = 0;

    cart.forEach(item => {

        const total = item.price * item.qty;

        subtotal += total;

        invoiceItems.innerHTML += `

        <div
        class="grid grid-cols-4 px-6 py-5 border-t border-gray-300 text-xl">

            <div>${item.name}</div>

            <div>${item.qty}</div>

            <div>₹${item.price}</div>

            <div>₹${total}</div>

        </div>

        `;
    });

    const gst = subtotal * 0.05;

    const grandTotal = subtotal + gst;

    document.getElementById("previewSubtotal")
    .innerText = `₹${subtotal}`;

    document.getElementById("previewGST")
    .innerText = `₹${gst.toFixed(2)}`;

    document.getElementById("previewGrandTotal")
    .innerText = `₹${grandTotal.toFixed(2)}`;

    // Date
    const today = new Date();

    document.getElementById("invoiceDate")
    .innerText = today.toLocaleDateString();
}



// Close Invoice
function closeInvoice() {

    document.getElementById("invoiceModal")
    .classList.add("hidden");
}

// Close Invoice + Go To Invoices Page
function closeInvoiceAndGoToInvoices() {

    // Close modal
    document.getElementById("invoiceModal")
    .classList.add("hidden");

    // Open invoices page
    showPage("invoicesPage");
}

// ================= SAVE INVOICE =================

function saveInvoice() {

    // Customer Details
    const customer =
    document.getElementById("customerNameInput").value;

    const email =
    document.getElementById("customerEmailInput").value;

    // Total
    const total =
    document.getElementById("grandTotal").innerText;

    // Date
    const date =
    new Date().toLocaleDateString();

    // Invoice Number
    const invoiceNo =
    "INV-" + Math.floor(Math.random() * 100000);



    // ================= SAVE TO TABLE =================

    const invoiceTable =
    document.getElementById("invoiceTableBody");

    invoiceTable.innerHTML += `

    <div
    class="grid grid-cols-2 md:grid-cols-6 gap-4 px-6 py-5 border-b border-gray-300 items-center">

        <div class="font-semibold">
            ${invoiceNo}
        </div>

        <div>
            ${customer}
        </div>

        <div>
            ${total}
        </div>

        <div>
            ${date}
        </div>

        <div class="text-green-600 font-semibold">
            Paid
        </div>

        <div>

            <button
            onclick="openInvoice()"
            class="text-green-600 text-2xl hover:scale-125 transition">

                <i class="fa-solid fa-eye"></i>

            </button>

        </div>

    </div>

    `;



    // ================= SEND EMAIL =================

    emailjs.send(

        "service_kxuhfbl",
        "template_4df9hql",

        {
            invoice_no: invoiceNo,
            customer_name: customer,
            customer_email: email,
            total_amount: total,
            invoice_date: date
        }

    ).then(() => {

        alert("Invoice Saved & Email Sent");

    }).catch((error) => {

        console.log(error);

        alert("Email Failed");
    });

}

    



// ================= DARK MODE =================

function enableDarkMode() {

    // Body
    document.body.classList.add(
        "bg-gray-900",
        "text-white"
    );

    document.body.classList.remove(
        "bg-[#d9e2e5]"
    );



    // Cards
    document.querySelectorAll(".bg-white").forEach(card => {

        card.classList.remove("bg-white");

        card.classList.add(
            "bg-gray-800",
            "text-white"
        );
    });



    // Inputs
    document.querySelectorAll("input, textarea").forEach(input => {

        input.classList.add(
            "bg-gray-700",
            "text-white",
            "border-gray-600"
        );
    });



    // Active UI
    document.getElementById("darkModeCard")
    .classList.add("border-lime-600", "border-2");

    document.getElementById("lightModeCard")
    .classList.remove("border-lime-600", "border-2");



    // Check Icons
    document.getElementById("darkCheck")
    .classList.remove("hidden");

    document.getElementById("lightCheck")
    .classList.add("hidden");
}



// ================= LIGHT MODE =================

function enableLightMode() {

    // Body
    document.body.classList.remove(
        "bg-gray-900",
        "text-white"
    );

    document.body.classList.add(
        "bg-[#d9e2e5]"
    );



    // Cards
    document.querySelectorAll(".bg-gray-800").forEach(card => {

        card.classList.remove(
            "bg-gray-800",
            "text-white"
        );

        card.classList.add("bg-white");
    });



    // Inputs
    document.querySelectorAll("input, textarea").forEach(input => {

        input.classList.remove(
            "bg-gray-700",
            "text-white",
            "border-gray-600"
        );
    });



    // Active UI
    document.getElementById("lightModeCard")
    .classList.add("border-lime-600", "border-2");

    document.getElementById("darkModeCard")
    .classList.remove("border-lime-600", "border-2");



    // Check Icons
    document.getElementById("lightCheck")
    .classList.remove("hidden");

    document.getElementById("darkCheck")
    .classList.add("hidden");
}
// ================= PRODUCT SEARCH =================

const productSearch =
document.getElementById("productSearch");



if (productSearch) {

    productSearch.addEventListener("keyup", function () {

        const value =
        this.value.toLowerCase();

        const products =
        document.querySelectorAll(".product-row");



        products.forEach((product) => {

            const text =
            product.innerText.toLowerCase();



            if (text.includes(value)) {

                product.style.display = "grid";

            } else {

                product.style.display = "none";

            }

        });

    });

}

// ================= CUSTOMER SEARCH =================

const customerSearch =
document.getElementById("customerSearch");



customerSearch.addEventListener("keyup", function () {

    const value =
    this.value.toLowerCase();

    // Get all customers
    const customers =
    document.querySelectorAll(".customer-row");



    customers.forEach((customer) => {

        const text =
        customer.innerText.toLowerCase();



        if (text.includes(value)) {

            customer.style.display = "grid";

        } else {

            customer.style.display = "none";

        }

    });

});

// ================= INVOICE SEARCH =================

const invoiceSearch =
document.getElementById("invoiceSearch");



invoiceSearch.addEventListener("keyup", function () {

    const value =
    this.value.toLowerCase();

    // Get all invoices
    const invoices =
    document.querySelectorAll(".invoice-row");



    invoices.forEach((invoice) => {

        const text =
        invoice.innerText.toLowerCase();



        if (text.includes(value)) {

            invoice.style.display = "grid";

        } else {

            invoice.style.display = "none";

        }

    });

});

// ================= BILLING SEARCH =================

const billingSearch =
document.getElementById("billingSearch");



if (billingSearch) {

    billingSearch.addEventListener("keyup", function () {

        const value =
        this.value.toLowerCase();

        // All billing rows
        const items =
        document.querySelectorAll(".billing-row");



        items.forEach((item) => {

            const text =
            item.innerText.toLowerCase();



            if (text.includes(value)) {

                item.style.display = "block";

            } else {

                item.style.display = "none";

            }

        });

    });

}