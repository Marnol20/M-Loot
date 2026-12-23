<!DOCTYPE html>
<html lang="en">
    <head>
        <meta charset="UTF-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <meta http-equiv="X-UA-Compatible" content="ie=edge" />
        <link rel="stylesheet" href="/assets/css/registration.min.css" />
        <link rel="stylesheet" href="/assets/css/registration-9.css" />
        <link href="/assets/css/auth-customize.css" rel="stylesheet" />

        <title>Add User</title>
        <style>
            body {
                background: black;
            }
            /*black background */
            .table {
                color: white;
            }
            .text-oloot-green {
                color: #28a745;
            }
            /*dark backgrounds */
            .pagination {
                margin-top: 15px;
            }
        </style>
    </head>
    <body>
        <section class="bg-primary py-3 py-md-5 py-xl-8">
            <div class="container">
                <div class="row gy-4 align-items-center">
                    <div class="col-12 col-md-6 col-xl-7">
                        <div
                            class="d-flex justify-content-center text-bg-primary"
                        >
                            <div class="col-12 col-xl-9">
                                <img
                                    class="img-fluid rounded mb-4 logo-animate"
                                    src="{{ asset("assets/img/logo/logo.png") }}"
                                    alt="O-LOOT LOGO"
                                />
                                <!-- Table -->
                                <hr class="border-primary-subtle mb-4" />
                                <h3 class="mb-3 text-white">
                                    Registered Users
                                </h3>
                                <table class="table table-dark table-hover">
                                    <thead>
                                        <tr>
                                            <th scope="col">Id</th>
                                            <th scope="col">Username</th>
                                            <th scope="col">Full Name</th>
                                            <th scope="col">Email</th>
                                            <th scope="col">Role</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        @forelse ($cashiers as $cashier)
                                            <tr>
                                                <th scope="row">
                                                    {{ $cashier->id }}
                                                </th>
                                                <td>
                                                    {{ $cashier->username }}
                                                </td>
                                                <td>{{ $cashier->fullname }}</td>
                                                <td>{{ $cashier->email }}</td>
                                                <td>{{ $cashier->role }}</td>
                                            </tr>
                                        @empty
                                            <tr>
                                                <td
                                                    colspan="5"
                                                    class="text-center"
                                                >
                                                    No cashiers registered yet.
                                                </td>
                                            </tr>
                                        @endforelse
                                    </tbody>
                                </table>

                                <div class="d-flex justify-content-center">
                                    {{ $cashiers->links() }}
                                </div>
                            </div>
                        </div>
                    </div>

                    <!-- Register/Add-->
                    <div class="col-12 col-md-6 col-xl-5">
                        <div class="card border-0 rounded-4">
                            <div class="card-body p-3 p-md-4 p-xl-5">
                                <div class="row">
                                    <div class="col-12">
                                        <div class="mb-4">
                                            <h2 class="h3">Add User</h2>
                                            <h3
                                                class="fs-6 fw-normal text-secondary m-0"
                                            >
                                                Enter details to register.
                                            </h3>
                                        </div>
                                    </div>
                                </div>

                                @if (session("success"))
                                    <div class="alert alert-success">
                                        {{ session("success") }}
                                    </div>
                                @endif

                                <form
                                    action="{{ url("/register") }}"
                                    method="POST"
                                >
                                    @csrf
                                    <div class="row gy-3 overflow-hidden">
                                        <div class="col-12">
                                            <div class="form-floating mb-3">
                                                <input
                                                    type="text"
                                                    class="form-control"
                                                    name="username"
                                                    id="userName"
                                                    placeholder="Username"
                                                    required
                                                    value="{{ old("username") }}"
                                                    autocomplete="off"
                                                />
                                                <label
                                                    for="userName"
                                                    class="form-label"
                                                >
                                                    Username
                                                </label>
                                                @error("username")
                                                    <small class="text-danger">
                                                        {{ $message }}
                                                    </small>
                                                @enderror
                                            </div>
                                        </div>

                                        <div class="col-12">
                                            <div class="form-floating mb-3">
                                                <input
                                                    type="text"
                                                    class="form-control"
                                                    name="fullname"
                                                    id="fullName"
                                                    placeholder="Fullname"
                                                    required
                                                    value="{{ old("fullname") }}"
                                                    autocomplete="off"
                                                />
                                                <label
                                                    for="fullName"
                                                    class="form-label"
                                                >
                                                    Fullname
                                                </label>
                                                @error("fullname")
                                                    <small class="text-danger">
                                                        {{ $message }}
                                                    </small>
                                                @enderror
                                            </div>
                                        </div>

                                        <div class="col-12">
                                            <div class="form-floating mb-3">
                                                <input
                                                    type="email"
                                                    class="form-control"
                                                    name="email"
                                                    id="email"
                                                    placeholder="name@example.com"
                                                    required
                                                    value="{{ old("email") }}"
                                                    autocomplete="off"
                                                />
                                                <label
                                                    for="email"
                                                    class="form-label"
                                                >
                                                    Email
                                                </label>
                                                @error("email")
                                                    <small class="text-danger">
                                                        {{ $message }}
                                                    </small>
                                                @enderror
                                            </div>
                                        </div>

                                        <div class="col-12">
                                            <div class="form-floating mb-3">
                                                <input
                                                    type="password"
                                                    class="form-control"
                                                    name="password"
                                                    id="password"
                                                    placeholder="Password"
                                                    required
                                                    autocomplete="off"
                                                />
                                                <label
                                                    for="password"
                                                    class="form-label"
                                                >
                                                    Password
                                                </label>
                                                @error("password")
                                                    <small class="text-danger">
                                                        {{ $message }}
                                                    </small>
                                                @enderror
                                            </div>
                                        </div>

                                        <div class="col-12">
                                            <div class="form-floating mb-3">
                                                <input
                                                    type="password"
                                                    class="form-control"
                                                    name="password_confirmation"
                                                    id="password_confirmation"
                                                    placeholder="Confirm Password"
                                                    required
                                                    autocomplete="off"
                                                />
                                                <label
                                                    for="password_confirmation"
                                                    class="form-label"
                                                >
                                                    Confirm Password
                                                </label>
                                            </div>
                                        </div>

                                        <div class="col-12">
                                            <div class="form-floating mb-3">
                                                <select
                                                    class="form-select"
                                                    id="role"
                                                    name="role"
                                                    required
                                                    autocomplete="off"
                                                >
                                                    <option value="" disabled>
                                                        Select Role
                                                    </option>
                                                    <option
                                                        value="cashier"
                                                        selected
                                                    >
                                                        Cashier
                                                    </option>
                                                    <option value="admin">
                                                        Admin
                                                    </option>
                                                </select>
                                                <label
                                                    for="role"
                                                    class="form-label"
                                                >
                                                    User Role
                                                </label>
                                                @error("role")
                                                    <small class="text-danger">
                                                        {{ $message }}
                                                    </small>
                                                @enderror
                                            </div>
                                        </div>
                                        <div class="col-12">
                                            <div class="d-grid">
                                                <button
                                                    class="btn btn-primary btn-lg"
                                                    type="submit"
                                                >
                                                    Create User
                                                </button>
                                            </div>
                                        </div>
                                    </div>
                                </form>

                                <div class="row">
                                    <div class="col-12">
                                        <div
                                            class="d-flex gap-2 gap-md-4 flex-column flex-md-row justify-content-md-end mt-4"
                                        >
                                            @auth
                                                <p
                                                    class="m-0 text-secondary text-center small"
                                                >
                                                    Finished adding users?
                                                    <a
                                                        href="{{ strtolower(auth()->user()->role) === "admin" ? route("admin.dashboard") : route("cashier.dashboard") }}"
                                                        class="link-primary text-decoration-none"
                                                    >
                                                        Back to Dashboard
                                                    </a>
                                                </p>
                                            @else
                                                <p
                                                    class="m-0 text-secondary text-center small"
                                                >
                                                    Already have an account?
                                                    <a
                                                        href="{{ route("login") }}"
                                                        class="link-primary text-decoration-none"
                                                    >
                                                        Log in
                                                    </a>
                                                </p>
                                            @endauth
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    </body>
</html>
