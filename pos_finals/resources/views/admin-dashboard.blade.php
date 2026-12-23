<!DOCTYPE html>
<html lang="en">
    <head>
        <meta charset="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link href="/assets/css/bootstrap.min.css" rel="stylesheet" />
        <link href="/assets/css/navbar-custom.css" rel="stylesheet" />
        <title>Admin Homepage</title>
    </head>
    <body>
        <!-- navbar with logo -->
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

        <!-- Welcome Phrase -->
        <div
            class="py-8 d-flex align-items-center justify-content-center"
            style="min-height: 80vh"
        >
            <div class="container">
                <div class="row">
                    <div
                        class="offset-lg-2 col-lg-8 col-md-12 col-12 text-center"
                    >
                        <span class="fs-4 ls-md text-uppercase fw-bold">
                            System control and management center
                        </span>
                        <h2 class="display-3 mt-4 mb-3 fw-bold">
                            Welcome, Admin!
                        </h2>
                        <p class="lead px-lg-8 mb-6 fw-semibold">
                            Manages cashier, customer, products, and sales.
                        </p>
                    </div>
                </div>
            </div>
        </div>
        <script src="/assets/js/bootstrap.bundle.min.js"></script>
    </body>
</html>
