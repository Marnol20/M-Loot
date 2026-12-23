<!DOCTYPE html>
<html lang="en">
    <head>
        <meta charset="utf-8" />
        <meta
            name="viewport"
            content="width=device-width, initial-scale=1, shrink-to-fit=no"
        />
        <title>Products</title>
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
                    $('#addProductModal').modal('show');
                @endif
            });
        </script>
    </head>
    <body>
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

        <div class="container-xl">
            <div class="table-responsive">
                <div class="table-wrapper">
                    <div class="table-title">
                        <div class="row">
                            <div class="col-sm-6">
                                <h2>
                                    Manage
                                    <b>Products</b>
                                </h2>
                            </div>
                            <div class="col-sm-6">
                                <a
                                    href="#addProductModal"
                                    class="btn btn-success"
                                    data-toggle="modal"
                                >
                                    <i class="material-icons">&#xE147;</i>
                                    <span>Add New Product</span>
                                </a>
                            </div>
                        </div>
                    </div>
                    <table class="table table-striped table-hover">
                        <thead>
                            <tr>
                                <th>Product Name</th>
                                <th>SKU</th>
                                <th>Price</th>
                                <th>Quantity</th>
                                <th>Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            @foreach ($products as $product)
                                <tr>
                                    <td>{{ $product->name }}</td>
                                    <td>{{ $product->sku }}</td>
                                    <td>
                                        {{ number_format($product->price, 2) }}
                                    </td>
                                    <td>{{ $product->quantity }}</td>
                                    <td>
                                        <a
                                            href="#editProductModal{{ $product->id }}"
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
                                            href="#deleteProductModal{{ $product->id }}"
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

                                <div
                                    id="editProductModal{{ $product->id }}"
                                    class="modal fade"
                                >
                                    <div class="modal-dialog">
                                        <div class="modal-content">
                                            <form
                                                action="{{ route("products.edit", $product->id) }}"
                                                method="POST"
                                            >
                                                @csrf
                                                @method("PUT")
                                                <div class="modal-header">
                                                    <h4 class="modal-title">
                                                        Edit Product
                                                    </h4>
                                                </div>
                                                <div class="modal-body">
                                                    <div
                                                        class="form-group mb-3"
                                                    >
                                                        <label>
                                                            Product Name
                                                        </label>
                                                        <input
                                                            type="text"
                                                            name="name"
                                                            class="form-control"
                                                            value="{{ $product->name }}"
                                                            required
                                                        />
                                                    </div>
                                                    <div
                                                        class="form-group mb-3"
                                                    >
                                                        <label>SKU</label>
                                                        <input
                                                            type="text"
                                                            name="sku"
                                                            class="form-control"
                                                            value="{{ $product->sku }}"
                                                            required
                                                        />
                                                    </div>
                                                    <div
                                                        class="form-group mb-3"
                                                    >
                                                        <label>Price</label>
                                                        <input
                                                            type="number"
                                                            step="0.01"
                                                            name="price"
                                                            class="form-control"
                                                            value="{{ $product->price }}"
                                                            required
                                                        />
                                                    </div>
                                                    <div
                                                        class="form-group mb-3"
                                                    >
                                                        <label>Quantity</label>
                                                        <input
                                                            type="number"
                                                            name="quantity"
                                                            class="form-control"
                                                            value="{{ $product->quantity }}"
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
                                                        value="Save Changes"
                                                    />
                                                </div>
                                            </form>
                                        </div>
                                    </div>
                                </div>

                                <div
                                    id="deleteProductModal{{ $product->id }}"
                                    class="modal fade"
                                >
                                    <div class="modal-dialog">
                                        <div class="modal-content">
                                            <form
                                                action="{{ route("products.delete", $product->id) }}"
                                                method="POST"
                                            >
                                                @csrf
                                                @method("DELETE")
                                                <div class="modal-header">
                                                    <h4 class="modal-title">
                                                        Delete Product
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
                                                            {{ $product->name }}
                                                        </b>
                                                        ?
                                                    </p>
                                                    <p class="text-danger">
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
                    <div class="clearfix">
                        <div class="hint-text">
                            Showing
                            <b>{{ $products->firstItem() }}</b>
                            to
                            <b>{{ $products->lastItem() }}</b>
                            of
                            <b>{{ $products->total() }}</b>
                            entries
                        </div>
                        {{ $products->links("pagination::bootstrap-4") }}
                    </div>
                </div>
            </div>
        </div>

        <div id="addProductModal" class="modal fade">
            <div class="modal-dialog">
                <div class="modal-content">
                    <form action="{{ route("products.add") }}" method="POST">
                        @csrf
                        <div class="modal-header">
                            <h4 class="modal-title">Add New Product</h4>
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
                                <label>Product Name</label>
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
                                <label>SKU</label>
                                <input
                                    type="text"
                                    name="sku"
                                    class="form-control @error("sku") is-invalid @enderror"
                                    value="{{ old("sku") }}"
                                    required
                                />
                                @error("sku")
                                    <small class="text-danger">
                                        {{ $message }}
                                    </small>
                                @enderror
                            </div>
                            <div class="form-group mb-3">
                                <label>Price</label>
                                <input
                                    type="number"
                                    step="0.01"
                                    name="price"
                                    class="form-control @error("price") is-invalid @enderror"
                                    value="{{ old("price") }}"
                                    required
                                />
                                @error("price")
                                    <small class="text-danger">
                                        {{ $message }}
                                    </small>
                                @enderror
                            </div>
                            <div class="form-group mb-3">
                                <label>Quantity</label>
                                <input
                                    type="number"
                                    name="quantity"
                                    class="form-control @error("quantity") is-invalid @enderror"
                                    value="{{ old("quantity") }}"
                                    required
                                />
                                @error("quantity")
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
                                value="Add Product"
                            />
                        </div>
                    </form>
                </div>
            </div>
        </div>
    </body>
</html>
