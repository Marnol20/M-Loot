<!DOCTYPE html>
<html lang="en">
    <head>
        <meta charset="UTF-8" />
        <title>View Sales History</title>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link
            href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.2/dist/css/bootstrap.min.css"
            rel="stylesheet"
        />
        <link href="/assets/css/navbar-custom.css" rel="stylesheet" />

        <style>
            /* Para dili makita ang whole page inig print sa resibo */
            @media print {
                body * {
                    visibility: hidden;
                }
                #receiptContent,
                #receiptContent * {
                    visibility: visible;
                }
                #receiptContent {
                    position: absolute;
                    left: 0;
                    top: 0;
                    width: 100%;
                }
                .no-print {
                    display: none !important;
                }
            }
        </style>
    </head>
    <body class="">
        <nav class="navbar navbar-expand-lg navbar-dark bg-dark">
            <div class="container-fluid">
                <a class="navbar-brand" href="/admin-dashboard">
                    <img
                        src="{{ asset("assets/img/logo/logo.png") }}"
                        loading="lazy"
                        height="60px"
                    />
                </a>
                <div class="collapse navbar-collapse" id="navbarNav">
                    <ul class="navbar-nav ms-auto">
                        <li class="nav-item">
                            <a class="nav-link" href="/register">Cashier</a>
                        </li>
                        <li
                            class="nav-item d-flex align-items-center mx-2 text-muted"
                        >
                            |
                        </li>
                        <li class="nav-item">
                            <a class="nav-link" href="/customers-admin">
                                Customer
                            </a>
                        </li>
                        <li
                            class="nav-item d-flex align-items-center mx-2 text-muted"
                        >
                            |
                        </li>
                        <li class="nav-item">
                            <a class="nav-link" href="/products">Product</a>
                        </li>
                        <li
                            class="nav-item d-flex align-items-center mx-2 text-muted"
                        >
                            |
                        </li>
                        <li class="nav-item">
                            <a class="nav-link" href="/sales-admin">Sales</a>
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
            <h3>📊 View Sales History</h3>
            <div class="card shadow-sm">
                <div class="card-body">
                    <table class="table table-hover">
                        <thead>
                            <tr>
                                <th>ID</th>
                                <th>Date</th>
                                <th>Customer</th>
                                <th>Grand Total</th>
                                <th>Action</th>
                            </tr>
                        </thead>
                        <tbody>
                            @foreach ($sales as $sale)
                                <tr>
                                    <td>
                                        #{{ str_pad($sale->id, 5, "0", STR_PAD_LEFT) }}
                                    </td>
                                    <td>
                                        {{ $sale->created_at->format("Y-m-d") }}
                                    </td>
                                    <td>
                                        {{ $sale->customer->name ?? "Walk-in" }}
                                    </td>
                                    <td>
                                        ₱{{ number_format($sale->grand_total, 2) }}
                                    </td>
                                    <td>
                                        <button
                                            type="button"
                                            class="btn btn-sm btn-custom-green"
                                            onclick="
                                                viewReceipt({{ $sale->id }})
                                            "
                                        >
                                            View Receipt
                                        </button>
                                    </td>
                                </tr>
                            @endforeach
                        </tbody>
                    </table>
                </div>
                <div class="card-footer bg-white py-3">
                    <div
                        class="d-flex justify-content-between align-items-center"
                    >
                        <div class="text-muted small">
                            Showing {{ $sales->firstItem() }} to
                            {{ $sales->lastItem() }} of {{ $sales->total() }}
                            transactions
                        </div>
                        <div>{{ $sales->links() }}</div>
                    </div>
                </div>
            </div>
        </div>

        <div
            class="modal fade"
            id="receiptModal"
            tabindex="-1"
            aria-hidden="true"
        >
            <div class="modal-dialog modal-lg">
                <div class="modal-content">
                    <div class="modal-header">
                        <h5 class="modal-title">🧾 Sale Receipt</h5>
                        <button
                            type="button"
                            class="btn-close no-print"
                            data-bs-dismiss="modal"
                            aria-label="Close"
                        ></button>
                    </div>
                    <div class="modal-body" id="receiptContent">
                        <div class="text-center py-5">
                            <div
                                class="spinner-border text-primary"
                                role="status"
                            ></div>
                            <p>Loading receipt...</p>
                        </div>
                    </div>
                    <div class="modal-footer no-print">
                        <button
                            type="button"
                            class="btn btn-secondary"
                            data-bs-dismiss="modal"
                        >
                            Close
                        </button>
                        <button
                            type="button"
                            class="btn btn-success"
                            onclick="window.print()"
                        >
                            Print Receipt
                        </button>
                    </div>
                </div>
            </div>
        </div>

        <script src="/assets/js/bootstrap.bundle.min.js"></script>
        <script>
            function viewReceipt(saleId) {
                //shows the receipt modal
                const modal = new bootstrap.Modal(
                    document.getElementById('receiptModal'),
                );
                modal.show();

                //load receipt data gamit ajax
                fetch(`/sales-admin/${saleId}?ajax=1`)
                    .then((response) => response.text())
                    .then((html) => {
                        document.getElementById('receiptContent').innerHTML =
                            html;
                    })
                    .catch((error) => {
                        document.getElementById('receiptContent').innerHTML =
                            '<p class="text-danger">Error loading receipt.</p>';
                    });
            }
        </script>
    </body>
</html>
