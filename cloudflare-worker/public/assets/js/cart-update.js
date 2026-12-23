$(document).ready(function () {
    function escapeHtml(str) {
        return String(str ?? "")
            .replace(/&/g, "&amp;")
            .replace(/</g, "&lt;")
            .replace(/>/g, "&gt;")
            .replace(/"/g, "&quot;")
            .replace(/'/g, "&#39;");
    }

    function findProductOptionByName(name) {
        let matched = null;
        $("#productOptions option").each(function () {
            if ($(this).val() === name) {
                matched = $(this);
                return false;
            }
        });
        return matched;
    }

    // Add to cart
    $("#btnAddProduct").click(function () {
        let name = $("#searchProduct").val().trim();
        let option = findProductOptionByName(name);

        if (option && option.length) {
            let id = option.data("id");
            let price = parseFloat(option.data("price"));
            let stock = parseInt(option.data("stock"), 10);
            let qty = parseInt($("#qtyInput").val(), 10);

            if (isNaN(qty) || qty <= 0) {
                alert("Please enter a quantity of at least 1.");
                $("#qtyInput").val(1);
                return;
            }

            if (stock <= 0) {
                alert("This product is out of stock.");
                return;
            }

            if (qty > stock) {
                alert(`Only ${stock} units available in stock.`);
                return;
            }

            let existingRow = $(`#cartTable tbody tr[data-id="${id}"]`);

            if (existingRow.length) {
                let currentQty = parseInt(existingRow.find(".row-qty").val(), 10) || 0;
                let newQty = currentQty + qty;
                if (newQty > stock) {
                    alert(`Cannot exceed stock limit (${stock}).`);
                    return;
                }
                existingRow.find(".row-qty").val(newQty).trigger("input");
            } else {
                let safeName = escapeHtml(name);
                let row = `
                    <tr data-id="${id}">
                        <td>
                            <span class="fw-bold">${safeName}</span><br>
                            <small class="text-muted">Stock: ${stock}</small>
                        </td>
                        <td>₱${price.toFixed(2)}</td>
                        <td>
                            <input type="number" class="form-control row-qty"
                                   value="${qty}" min="1" max="${stock}"
                                   data-price="${price}">
                        </td>
                        <td class="row-total fw-bold">₱${(qty * price).toFixed(2)}</td>
                        <td><button type="button" class="btn btn-outline-danger btn-sm remove-item">&times;</button></td>
                    </tr>`;
                $("#cartTable tbody").append(row);
            }

            $("#searchProduct").val("");
            $("#qtyInput").val(1);
            updateTotals();
        } else {
            alert("Product not found. Please select from the dropdown.");
        }
    });

    // Live updates & stock warnings
    $(document).on("input", ".row-qty", function () {
        let qty = parseInt($(this).val(), 10);
        let max = parseInt($(this).attr("max"), 10);
        let price = parseFloat($(this).data("price"));

        if (isNaN(qty) || qty < 1) {
            $(this).addClass("is-invalid");
        } else {
            $(this).removeClass("is-invalid");

            if (qty >= max) {
                $(this).addClass("text-danger fw-bold border-danger");
                if (qty > max) {
                    alert(`Limit reached! Only ${max} in stock.`);
                    $(this).val(max);
                    qty = max;
                }
            } else {
                $(this).removeClass("text-danger fw-bold border-danger");
            }

            $(this)
                .closest("tr")
                .find(".row-total")
                .text("₱" + (qty * price).toFixed(2));
            updateTotals();
        }
    });

    // Reset to 1 if user leaves field empty
    $(document).on("blur", ".row-qty", function () {
        if (parseInt($(this).val(), 10) < 1 || isNaN(parseInt($(this).val(), 10))) {
            $(this).val(1).trigger("input");
        }
    });

    // Remove Item
    $(document).on("click", ".remove-item", function () {
        $(this).closest("tr").remove();
        updateTotals();
    });

    // Clamp discount between 0 and 100
    $("#discountPercent").on("input", function () {
        let v = parseFloat($(this).val());
        if (v < 0) $(this).val(0);
        if (v > 100) $(this).val(100);
        updateTotals();
    });

    $("#paymentAmount").on("input", updateTotals);

    // Checkout submission
    $("#btnCheckout").click(function (e) {
        e.preventDefault();

        let items = [];
        let grandTotal =
            parseFloat(
                $("#summaryTotal").text().replace("₱", "").replace(/,/g, ""),
            ) || 0;
        let payment = parseFloat($("#paymentAmount").val()) || 0;

        if ($("#cartTable tbody tr").length === 0)
            return alert("Cart is empty!");
        if (payment < grandTotal)
            return alert("Insufficient payment!");

        $("#cartTable tbody tr").each(function () {
            items.push({
                id: $(this).data("id"),
                qty: parseInt($(this).find(".row-qty").val(), 10),
                price: parseFloat($(this).find(".row-qty").data("price")),
            });
        });

        $("#formCustomerId").val($("#mainCustomerId").val());
        $("#formSubtotal").val(
            $("#summarySubtotal").text().replace("₱", "").replace(/,/g, ""),
        );
        $("#formTaxAmount").val(
            $("#summaryVat").text().replace("₱", "").replace(/,/g, ""),
        );

        let subtotalVal = parseFloat(
            $("#summarySubtotal").text().replace("₱", "").replace(/,/g, ""),
        );
        let discPercent = Math.min(100, Math.max(0, parseFloat($("#discountPercent").val()) || 0));
        $("#formDiscount").val((subtotalVal * (discPercent / 100)).toFixed(2));

        $("#formGrandTotal").val(grandTotal.toFixed(2));
        $("#formTotalAmount").val(grandTotal.toFixed(2));
        $("#formAmountReceived").val(payment.toFixed(2));
        $("#formChangeGiven").val(
            (payment - grandTotal > 0 ? payment - grandTotal : 0).toFixed(2),
        );
        $("#formItemsJson").val(JSON.stringify(items));

        $("#checkoutForm").submit();
    });
});

function updateTotals() {
    let subtotal = 0;
    $(".row-total").each(function () {
        subtotal +=
            parseFloat($(this).text().replace("₱", "").replace(/,/g, "")) || 0;
    });

    let discPerc = Math.min(100, Math.max(0, parseFloat($("#discountPercent").val()) || 0));
    let discountAmount = subtotal * (discPerc / 100);
    let afterDiscount = subtotal - discountAmount;

    // VAT Inclusive (12% PH Standard)
    let vatAmount = afterDiscount - afterDiscount / 1.12;
    let grandTotal = afterDiscount;

    $("#summarySubtotal").text(
        "₱" + subtotal.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 }),
    );
    $("#summaryVat").text(
        "₱" + vatAmount.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 }),
    );
    $("#summaryTotal").text(
        "₱" + grandTotal.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 }),
    );

    let payment = parseFloat($("#paymentAmount").val()) || 0;
    let change = payment - grandTotal;
    $("#paymentChange").text(
        "₱" +
            (change > 0 ? change : 0).toLocaleString(undefined, {
                minimumFractionDigits: 2,
                maximumFractionDigits: 2,
            }),
    );
}
