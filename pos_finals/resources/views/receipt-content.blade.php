<!DOCTYPE html>
<html lang="en">
    <head>
        <meta charset="UTF-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <meta http-equiv="X-UA-Compatible" content="ie=edge" />
        <title>Receipt</title>
    </head>
    <body>
        <div class="container-fluid">
            <div class="d-flex justify-content-between align-items-center mb-3">
                <h3>Sale Details</h3>
            </div>

            <div class="card shadow-sm mb-3">
                <div class="card-body">
                    <div class="row g-3">
                        <div class="col-md-4 col-12">
                            <strong>Sales #:</strong>
                            {{ str_pad($sale->id, 6, "0", STR_PAD_LEFT) }}
                        </div>
                        <div class="col-md-4 col-12">
                            <strong>Date:</strong>
                            {{ $sale->created_at->format("Y-m-d") }}
                        </div>
                        <div class="col-md-4 col-12">
                            <strong>Cashier:</strong>
                            {{ $sale->user->username ?? "N/A" }}
                        </div>
                        <div class="col-md-6 col-12">
                            <strong>Customer:</strong>
                            {{ $sale->customer->name ?? "Walk-in" }}
                        </div>
                    </div>
                </div>
            </div>

            <div class="card shadow-sm mb-3">
                <div class="card-header bg-primary text-white">Items</div>
                <div class="card-body">
                    <div class="table-responsive">
                        <table class="table table-bordered align-middle">
                            <thead class="table-dark">
                                <tr>
                                    <th>Product</th>
                                    <th>Price</th>
                                    <th width="100">Qty</th>
                                    <th>Total</th>
                                </tr>
                            </thead>
                            <tbody>
                                @foreach ($sale->items as $item)
                                    <tr>
                                        <td>{{ $item->product->name }}</td>
                                        <td>
                                            ₱{{ number_format($item->unit_price_at_sale, 2) }}
                                        </td>
                                        <td>{{ $item->quantity }}</td>
                                        <td>
                                            ₱{{ number_format($item->line_total, 2) }}
                                        </td>
                                    </tr>
                                @endforeach
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>

            <div class="row g-3">
                <div class="col-md-6 col-12">
                    <div class="card shadow-sm">
                        <div class="card-header bg-secondary text-white">
                            Summary
                        </div>
                        <div class="card-body">
                            <ul class="list-group">
                                <li
                                    class="list-group-item d-flex justify-content-between"
                                >
                                    <span>Subtotal</span>
                                    <strong>
                                        ₱{{ number_format($sale->subtotal, 2) }}
                                    </strong>
                                </li>
                                @if (($sale->discount_amount ?? 0) > 0)
                                    <li
                                        class="list-group-item d-flex justify-content-between"
                                    >
                                        <span>Discount</span>
                                        <strong>
                                            -₱{{ number_format($sale->discount_amount, 2) }}
                                        </strong>
                                    </li>
                                @endif
                                <li
                                    class="list-group-item d-flex justify-content-between"
                                >
                                    <span>VAT (12%)</span>
                                    <strong>
                                        ₱{{ number_format($sale->tax_amount, 2) }}
                                    </strong>
                                </li>
                                <li
                                    class="list-group-item d-flex justify-content-between bg-light"
                                >
                                    <strong>Grand Total</strong>
                                    <strong>
                                        ₱{{ number_format($sale->grand_total, 2) }}
                                    </strong>
                                </li>
                            </ul>
                        </div>
                    </div>
                </div>
                <div class="col-md-6 col-12">
                    <div class="card shadow-sm">
                        <div class="card-header bg-success text-white">
                            Payment Details
                        </div>
                        <div class="card-body">
                            <p>
                                <strong>Received:</strong>
                                ₱{{ number_format($sale->amount_received, 2) }}
                            </p>
                            <p>
                                <strong>Change:</strong>
                                ₱{{ number_format($sale->change_given, 2) }}
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </body>
</html>
