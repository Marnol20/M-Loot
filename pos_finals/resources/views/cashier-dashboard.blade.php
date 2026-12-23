<!DOCTYPE html>
<html lang="en">
    <head>
        <meta charset="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />

        <link href="/assets/css/bootstrap.min.css" rel="stylesheet" />
        <link href="/assets/css/navbar-custom.css" rel="stylesheet" />

        <title>Homepage</title>
    </head>
    <body>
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
                        <span
                            class="fs-4 text-warning ls-md text-uppercase fw-bold"
                        >
                            CASHIER PANEL
                        </span>
                        <h2 class="display-3 mt-4 mb-3 fw-bold">
                            Welcome, Cashier!
                        </h2>
                        <p class="lead px-lg-8 mb-6 fw-semibold">
                            Process sales, manage transactions, and serve
                            customers efficiently.
                        </p>
                        <a
                            href="/start-new-sale"
                            class="btn btn-primary fw-bold"
                        >
                            Start transaction?
                        </a>
                    </div>
                </div>
            </div>
        </div>
        <script src="/assets/js/bootstrap.bundle.min.js"></script>
    </body>
</html>
