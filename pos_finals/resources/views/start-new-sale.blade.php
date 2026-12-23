<!DOCTYPE html>
<html lang="en">
    <head>
        <meta charset="UTF-8" />
        <title>Start Sale</title>
        <meta name="viewport" content="width=device-width, initial-scale=1" />

        <!-- Bootstrap 5 -->
        <link href="/assets/css/bootstrap.min.css" rel="stylesheet" />
        <link href="/assets/css/receipt-print.css" rel="stylesheet" />
        <link href="/assets/css/modal.css" rel="stylesheet" />
        <script src="/assets/js/bootstrap.bundle.min.js"></script>
        <script src="/assets/js/start-sale.min.js"></script>
        <script src="/assets/js/cart-update.js"></script>
        <link href="/assets/css/navbar-custom.css" rel="stylesheet" />

        <meta name="csrf-token" content="{{ csrf_token() }}" />

        <style>
            @media (min-width: 992px) {
                .card-center {
                    max-width: 700px;
                    margin: auto;
                }
                .checkout-sticky {
                    position: sticky;
                    top: 20px;
                }
            }
            .table-responsive {
                overflow-x: auto;
            }
            .receipt-item {
                display: flex;
                justify-content: space-between;
            }
        </style>
    </head>
    <body class="">
        <!-- Navbar -->
        <nav class="navbar navbar-expand-lg navbar-dark bg-dark">
            <div class="container-fluid">
                <a class="navbar-brand" href="/cashier-dashboard">
                    <img
                        src="{{ asset("assets/img/logo/logo.png") }}"
                        loading="lazy"
                        height="60px"
                    />
                </a>

                <button
                    class="navbar-toggler"
                    type="button"
                    data-bs-toggle="collapse"
                    data-bs-target="#navbarNav"
                    aria-controls="navbarNav"
                    aria-expanded="false"
                    aria-label="Toggle navigation"
                >
                    <span class="navbar-toggler-icon"></span>
                </button>

                <div class="collapse navbar-collapse" id="navbarNav">
                    <ul class="navbar-nav ms-auto">
                        <li class="nav-item">
                            <a class="nav-link" href="/start-new-sale">
                                Start a New Sale
                            </a>
                        </li>
                        <li
                            class="nav-item d-flex align-items-center mx-2 text-muted"
                        >
                            |
                        </li>
                        <li class="nav-item">
                            <a class="nav-link" href="/customers-cashier">
                                Customer
                            </a>
                        </li>
                        <li
                            class="nav-item d-flex align-items-center mx-2 text-muted"
                        >
                            |
                        </li>
                        <li class="nav-item">
                            <a class="nav-link" href="/sales-cashier">
                                Show Sales
                            </a>
                        </li>
                        <li
                            class="nav-item d-flex align-items-center mx-2 text-muted"
                        >
                            |
                        </li>
                        <li class="nav-item">
                            <a class="nav-link" href="/logout">Logout</a>
                        </li>
                    </ul>
                </div>
            </div>
        </nav>

        <div class="container py-4">
            <h3 class="mb-4">🧾 New Sale Transaction</h3>

            <div class="row g-4">
                <div class="col-lg-4">
                    <div class="card shadow-sm border-0 mb-4">
                        <div class="card-header bg-primary text-white fw-bold">
                            Sale Information
                        </div>
                        <div class="card-body">
                            <div class="mb-3">
                                <label class="form-label fw-bold">
                                    Select Customer
                                </label>
                                <select class="form-select" id="mainCustomerId">
                                    <option value="0">
                                        -- Walk-in Customer --
                                    </option>
                                    @foreach ($customers as $customer)
                                        <option value="{{ $customer->id }}">
                                            {{ $customer->name }}
                                        </option>
                                    @endforeach
                                </select>
                            </div>
                            <div class="mb-3">
                                <label class="form-label small">Cashier</label>
                                <input
                                    type="text"
                                    class="form-control bg-light"
                                    value="{{ Auth::user()->username ?? "Cashier" }}"
                                    readonly
                                />
                            </div>
                            <div class="mb-3">
                                <label class="form-label small">
                                    Sale Date
                                </label>
                                <input
                                    type="text"
                                    class="form-control bg-light"
                                    value="{{ date("Y-m-d") }}"
                                    readonly
                                />
                            </div>
                        </div>
                    </div>

                    <div class="card shadow-sm border-0 checkout-sticky">
                        <div class="card-header bg-success text-white fw-bold">
                            Payment Summary
                        </div>
                        <div class="card-body">
                            <ul class="list-group list-group-flush mb-3">
                                <li
                                    class="list-group-item d-flex justify-content-between"
                                >
                                    <span>Subtotal</span>
                                    <strong id="summarySubtotal">₱0.00</strong>
                                </li>
                                <li
                                    class="list-group-item d-flex justify-content-between text-muted small"
                                >
                                    <span>VAT (12%)</span>
                                    <span id="summaryVat">₱0.00</span>
                                </li>
                                <li
                                    class="list-group-item d-flex justify-content-between bg-light py-3"
                                >
                                    <span class="h5 mb-0">Total</span>
                                    <strong
                                        class="h5 mb-0 text-success"
                                        id="summaryTotal"
                                    >
                                        ₱0.00
                                    </strong>
                                </li>
                            </ul>
                            <div class="mb-3">
                                <label class="form-label fw-bold">
                                    Discount (%)
                                </label>
                                <input
                                    type="number"
                                    id="discountPercent"
                                    class="form-control text-center"
                                    value="0"
                                    min="0"
                                    max="100"
                                />
                            </div>
                            <div class="mb-3">
                                <label class="form-label fw-bold">
                                    Payment Amount
                                </label>
                                <input
                                    type="number"
                                    id="paymentAmount"
                                    class="form-control form-control-lg text-center"
                                    placeholder="0.00"
                                />
                            </div>
                            <div class="mb-3 d-flex justify-content-between">
                                <span class="text-muted">Change:</span>
                                <strong id="paymentChange">₱0.00</strong>
                            </div>

                            <form
                                id="checkoutForm"
                                action="{{ route("sales.store") }}"
                                method="POST"
                            >
                                <button
                                    type="button"
                                    id="btnCheckout"
                                    class="btn btn-primary btn-lg w-100 shadow-sm mt-3 fw-bold"
                                >
                                    COMPLETE TRANSACTION
                                </button>
                                @csrf
                                <input
                                    type="hidden"
                                    name="customer_id"
                                    id="formCustomerId"
                                />
                                <input
                                    type="hidden"
                                    name="subtotal"
                                    id="formSubtotal"
                                />
                                <input
                                    type="hidden"
                                    name="tax_amount"
                                    id="formTaxAmount"
                                />
                                <input
                                    type="hidden"
                                    name="discount_amount"
                                    id="formDiscount"
                                />
                                <input
                                    type="hidden"
                                    name="grand_total"
                                    id="formGrandTotal"
                                />
                                <input
                                    type="hidden"
                                    name="total_amount"
                                    id="formTotalAmount"
                                />

                                <input
                                    type="hidden"
                                    name="amount_received"
                                    id="formAmountReceived"
                                />
                                <input
                                    type="hidden"
                                    name="change_given"
                                    id="formChangeGiven"
                                />

                                <input
                                    type="hidden"
                                    name="items_json"
                                    id="formItemsJson"
                                />
                            </form>
                        </div>
                    </div>
                </div>

                <div class="col-lg-8">
                    <div class="card shadow-sm border-0 h-100">
                        <div class="card-header bg-dark text-white fw-bold">
                            🛒 Active Cart
                        </div>
                        <div class="card-body">
                            <div class="row g-2 mb-4">
                                <div class="col-md-7">
                                    <input
                                        type="text"
                                        id="searchProduct"
                                        class="form-control"
                                        placeholder="Search product..."
                                        list="productOptions"
                                    />
                                    <datalist id="productOptions">
                                        @foreach ($products as $product)
                                            <option
                                                value="{{ $product->name }}"
                                                data-price="{{ $product->price }}"
                                                data-id="{{ $product->id }}"
                                                data-stock="{{ $product->quantity }}"
                                            >
                                                Stock: {{ $product->quantity }}
                                                |
                                                ₱{{ number_format($product->price, 2) }}
                                            </option>
                                        @endforeach
                                    </datalist>
                                </div>
                                <div class="col-md-2">
                                    <input
                                        type="number"
                                        id="qtyInput"
                                        class="form-control"
                                        min="1"
                                        value="1"
                                    />
                                </div>
                                <div class="col-md-3">
                                    <button
                                        type="button"
                                        id="btnAddProduct"
                                        class="btn btn-success w-100"
                                    >
                                        Add to Cart
                                    </button>
                                </div>
                            </div>

                            <div class="table-responsive">
                                <table class="table table-hover" id="cartTable">
                                    <thead class="table-light">
                                        <tr>
                                            <th>Product</th>
                                            <th>Price</th>
                                            <th width="120">Qty</th>
                                            <th>Total</th>
                                            <th width="50"></th>
                                        </tr>
                                    </thead>
                                    <tbody></tbody>
                                </table>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>

        <div class="modal fade" id="receiptModal" tabindex="-1">
            <div class="modal-dialog modal-dialog-centered w-10 h-50">
                <div class="modal-content">
                    <div
                        class="modal-body"
                        id="receiptContent"
                        style="font-family: monospace; line-height: 1.2"
                    >
                        <div class="text-center">
                            <h5 class="fw-bold mb-0">[LMLOOT]</h5>
                            <small>123 Business St. Cebu City</small>
                            <br />
                            <small>Tel: (032) 123-4567</small>
                        </div>
                        <hr />
                        <div class="small">
                            Date: {{ date("Y-m-d H:i") }}
                            <br />
                            Sales ID:
                            <span id="rec-sale-id">
                                000{{ rand(100, 999) }}
                            </span>
                            <br />
                            Cashier: {{ Auth::user()->username ?? "Cashier" }}
                        </div>
                        <hr />
                        <div class="small">
                            <div class="d-flex justify-content-between fw-bold">
                                <span class="px-1">ITEM</span>
                                <span class="px-1">QTY</span>
                                <span class="px-1">PRICE</span>
                                <span class="px-1">TOTAL</span>
                            </div>
                            <hr />
                            <div id="receiptItemsList"></div>
                        </div>
                        <hr />
                        <div class="receipt-item">
                            <span>SUBTOTAL:</span>
                            <span id="rec-subtotal">0.00</span>
                        </div>
                        <div class="receipt-item">
                            <span id="rec-discount-label">Discount (0%):</span>
                            <span id="rec-discount-val">0.00</span>
                        </div>
                        <div class="receipt-item">
                            <span>VAT (12%):</span>
                            <span id="rec-vat-val">0.00</span>
                        </div>
                        <hr />
                        <div class="receipt-item fw-bold">
                            <span>GRAND TOTAL:</span>
                            <span id="rec-total-final">P 0.00</span>
                        </div>
                        <hr />
                        <div class="small">
                            <div class="receipt-item">
                                <span>Amount Received:</span>
                                <span id="rec-payment-final">0.00</span>
                            </div>
                            <div class="receipt-item">
                                <span>Change:</span>
                                <span id="rec-change-final">0.00</span>
                            </div>
                        </div>
                        <hr />
                        <div class="text-center small mt-3">
                            THANK YOU FOR YOUR PURCHASE!
                            <br />
                            Please come again soon.
                            <br />
                            <strong>No Return, No Exchange Policy</strong>
                        </div>
                    </div>
                    <div class="modal-footer">
                        <button
                            class="btn btn-primary w-100"
                            onclick="window.print()"
                        >
                            Print Receipt
                        </button>
                    </div>
                </div>
            </div>
        </div>
    </body>
    @if (session("print_sale"))
        <script>
            document.addEventListener('DOMContentLoaded', function () {
                const sale = @json(session("print_sale"));

                //Basic Sale Info
                $('#rec-sale-id').text(String(sale.id).padStart(6, '0'));

                //Summary Calculations
                $('#rec-subtotal').text(
                    '₱' + parseFloat(sale.subtotal || 0).toFixed(2),
                );
                $('#rec-vat-val').text(
                    '₱' + parseFloat(sale.tax_amount || 0).toFixed(2),
                );
                $('#rec-discount-val').text(
                    '₱' + parseFloat(sale.discount_amount || 0).toFixed(2),
                );
                $('#rec-total-final').text(
                    '₱' + parseFloat(sale.grand_total || 0).toFixed(2),
                );

                //controller and database columns
                $('#rec-payment-final').text(
                    '₱' + parseFloat(sale.amount_received || 0).toFixed(2),
                );
                $('#rec-change-final').text(
                    '₱' + parseFloat(sale.change_given || 0).toFixed(2),
                );

                //Generate Item Rows
                let html = '';
                sale.items.forEach((item) => {
                    html += `<div class="d-flex justify-content-between small">
                <span>${item.product ? item.product.name : 'Product'} x${item.quantity}</span>
                <span>₱${(item.quantity * item.unit_price_at_sale).toFixed(2)}</span>
            </div>`;
                });
                $('#receiptItemsList').html(html);

                //Trigger Modal
                var myModal = new bootstrap.Modal(
                    document.getElementById('receiptModal'),
                );
                myModal.show();
            });
        </script>
    @endif
</html>
