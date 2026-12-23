<!DOCTYPE html>
<html lang="en">
    <head>
        <meta charset="utf-8" />
        <meta
            name="viewport"
            content="width=device-width, initial-scale=1, shrink-to-fit=no"
        />
        <title>Customer</title>
        <script src="/assets/js/bootstrap.bundle.min.js"></script>
        <link rel="stylesheet" href="/assets/css/customer-customize1.css" />
        <link rel="stylesheet" href="/assets/css/customer-customize2.css" />
        <link rel="stylesheet" href="/assets/css/customer-customize3.css" />
        <link rel="stylesheet" href="/assets/css/customer-customize4.css" />
        <link rel="stylesheet" href="/assets/css/customer-styled.css" />
        <link rel="stylesheet" href="/assets/css/bootstrap.min.css" />
        <script src="/assets/js/customer-customize1.js"></script>
        <script src="/assets/js/customer-customize2.js"></script>
        <script src="/assets/js/customer-customize3.js"></script>
        <link href="/assets/css/navbar-custom.css" rel="stylesheet" />
        <script>
            $(document).ready(function(){
                // Activate tooltip
                $('[data-toggle="tooltip"]').tooltip();

                @if ($errors->any())
                    $('#addCustomerModal').modal('show');
                @endif
            });
        </script>
    </head>
    <body>
        <!-- Navbar -->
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
        <!-- Alerts -->
        @if (session("error") || session("success"))
            <div
                class="alert {{ session("error") ? "alert-danger" : "alert-success" }} alert-dismissible fade show"
                role="alert"
            >
                {{ session("error") ?? session("success") }}

                <button
                    type="button"
                    class="btn-close"
                    data-bs-dismiss="alert"
                    aria-label="Close"
                ></button>
            </div>
        @endif

        <!-- Table -->
        <div class="container-xl">
            <div class="table-responsive">
                <div class="table-wrapper">
                    <div class="table-title">
                        <div class="row">
                            <div class="col-sm-6">
                                <h2>
                                    Manage
                                    <b>Customer</b>
                                </h2>
                            </div>
                            <!-- Add Modal Button -->
                            <div class="col-sm-6">
                                <a
                                    href="#addCustomerModal"
                                    class="btn btn-success"
                                    data-toggle="modal"
                                >
                                    <i class="material-icons">&#xE147;</i>
                                    <span>Add New Customer</span>
                                </a>
                            </div>
                        </div>
                    </div>
                    <table class="table table-striped table-hover">
                        <thead>
                            <tr>
                                <th>Customer Name</th>
                                <th>Email</th>
                                <th>Address</th>
                                <th>Phone Number</th>
                                <th>Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            @foreach ($customers as $customer)
                                <tr>
                                    <td>{{ $customer->name }}</td>
                                    <td>{{ $customer->email }}</td>
                                    <td>{{ $customer->address }}</td>
                                    <td>{{ $customer->phone }}</td>
                                    <td>
                                        <a
                                            href="#editCustomerModal{{ $customer->id }}"
                                            class="edit"
                                            data-toggle="modal"
                                        >
                                            <i
                                                class="material-icons"
                                                title="Edit"
                                            >
                                                &#xE254;
                                            </i>
                                        </a>
                                        <a
                                            href="#deleteCustomerModal{{ $customer->id }}"
                                            class="delete"
                                            data-toggle="modal"
                                        >
                                            <i
                                                class="material-icons"
                                                title="Delete"
                                            >
                                                &#xE872;
                                            </i>
                                        </a>
                                    </td>
                                </tr>

                                <!-- Edit Modal -->
                                <div
                                    id="editCustomerModal{{ $customer->id }}"
                                    class="modal fade"
                                >
                                    <div class="modal-dialog">
                                        <div class="modal-content">
                                            <form
                                                action="{{ route("customers-admin.editAdmin", $customer->id) }}"
                                                method="POST"
                                            >
                                                @csrf
                                                @method("PUT")
                                                <div class="modal-header">
                                                    <h4 class="modal-title">
                                                        Edit Customer
                                                    </h4>
                                                </div>
                                                <div class="modal-body">
                                                    <div class="form-group">
                                                        <label>Name</label>
                                                        <input
                                                            type="text"
                                                            name="name"
                                                            class="form-control"
                                                            value="{{ $customer->name }}"
                                                            required
                                                        />
                                                    </div>
                                                    <div class="form-group">
                                                        <label>Email</label>
                                                        <input
                                                            type="email"
                                                            name="email"
                                                            class="form-control"
                                                            value="{{ $customer->email }}"
                                                            required
                                                        />
                                                    </div>
                                                    <div class="form-group">
                                                        <label>Address</label>
                                                        <textarea
                                                            name="address"
                                                            class="form-control"
                                                            required
                                                        >
{{ $customer->address }}</textarea
                                                        >
                                                    </div>
                                                    <div class="form-group">
                                                        <label>Phone</label>
                                                        <input
                                                            type="text"
                                                            name="phone"
                                                            class="form-control"
                                                            value="{{ $customer->phone }}"
                                                            required
                                                        />
                                                    </div>
                                                </div>
                                                <div class="modal-footer">
                                                    <input
                                                        type="button"
                                                        class="btn btn-default"
                                                        data-dismiss="modal"
                                                        value="Cancel"
                                                    />
                                                    <input
                                                        type="submit"
                                                        class="btn btn-info"
                                                        value="Save"
                                                    />
                                                </div>
                                            </form>
                                        </div>
                                    </div>
                                </div>

                                <!-- Delete Modal -->
                                <div
                                    id="deleteCustomerModal{{ $customer->id }}"
                                    class="modal fade"
                                >
                                    <div class="modal-dialog">
                                        <div class="modal-content">
                                            <form
                                                action="{{ route("customers-admin.deleteAdmin", $customer->id) }}"
                                                method="POST"
                                            >
                                                @csrf
                                                @method("DELETE")
                                                <div class="modal-header">
                                                    <h4 class="modal-title">
                                                        Delete Customer
                                                    </h4>
                                                    <button
                                                        type="button"
                                                        class="close"
                                                        data-dismiss="modal"
                                                        aria-hidden="true"
                                                    >
                                                        &times;
                                                    </button>
                                                </div>
                                                <div class="modal-body">
                                                    <p>
                                                        Are you sure you want to
                                                        delete
                                                        <b>
                                                            {{ $customer->name }}
                                                        </b>
                                                        ?
                                                    </p>
                                                    <p class="text-warning">
                                                        <small>
                                                            This action cannot
                                                            be undone.
                                                        </small>
                                                    </p>
                                                </div>
                                                <div class="modal-footer">
                                                    <input
                                                        type="button"
                                                        class="btn btn-default"
                                                        data-dismiss="modal"
                                                        value="Cancel"
                                                    />
                                                    <input
                                                        type="submit"
                                                        class="btn btn-danger"
                                                        value="Delete"
                                                    />
                                                </div>
                                            </form>
                                        </div>
                                    </div>
                                </div>
                            @endforeach
                        </tbody>
                    </table>

                    <!-- Pagination results number idk basta kanang numbering sa ubos sa table -->
                    <div class="clearfix">
                        <div class="hint-text">
                            Showing
                            <b>{{ $customers->firstItem() }}</b>
                            to
                            <b>{{ $customers->lastItem() }}</b>
                            of
                            <b>{{ $customers->total() }}</b>
                            entries
                        </div>
                        {{ $customers->links("pagination::bootstrap-4") }}
                    </div>
                </div>
            </div>
        </div>

        <!-- Add Modal Form -->
        <div id="addCustomerModal" class="modal fade">
            <div class="modal-dialog">
                <div class="modal-content">
                    <form
                        action="{{ route("customers-admin.addAdmin") }}"
                        method="POST"
                    >
                        @csrf
                        <div class="modal-header">
                            <h4 class="modal-title">Add Customer</h4>
                            <button
                                type="button"
                                class="close"
                                data-dismiss="modal"
                                aria-hidden="true"
                            >
                                &times;
                            </button>
                        </div>
                        <div class="modal-body">
                            <div class="form-group mb-3">
                                <label>Name</label>
                                <input
                                    type="text"
                                    name="name"
                                    class="form-control @error("name") is-invalid @enderror"
                                    value="{{ old("name") }}"
                                    required
                                />
                                @error("name")
                                    <small class="text-danger">
                                        {{ $message }}
                                    </small>
                                @enderror
                            </div>
                            <div class="form-group mb-3">
                                <label>Email</label>
                                <input
                                    type="email"
                                    name="email"
                                    class="form-control @error("email") is-invalid @enderror"
                                    value="{{ old("email") }}"
                                    required
                                />
                                @error("email")
                                    <small class="text-danger">
                                        {{ $message }}
                                    </small>
                                @enderror
                            </div>
                            <div class="form-group mb-3">
                                <label>Address</label>
                                <textarea
                                    name="address"
                                    required
                                    class="form-control @error("address") is-invalid @enderror"
                                >
{{ old("address") }}</textarea
                                >
                                @error("address")
                                    <small class="text-danger">
                                        {{ $message }}
                                    </small>
                                @enderror
                            </div>
                            <div class="form-group mb-3">
                                <label>Phone</label>
                                <input
                                    type="text"
                                    name="phone"
                                    class="form-control @error("phone") is-invalid @enderror"
                                    value="{{ old("phone") }}"
                                    required
                                />
                                @error("phone")
                                    <small class="text-danger">
                                        {{ $message }}
                                    </small>
                                @enderror
                            </div>
                        </div>
                        <div class="modal-footer">
                            <input
                                type="button"
                                class="btn btn-default"
                                data-dismiss="modal"
                                value="Cancel"
                            />
                            <input
                                type="submit"
                                class="btn btn-success"
                                value="Add"
                            />
                        </div>
                    </form>
                </div>
            </div>
        </div>
    </body>
</html>
