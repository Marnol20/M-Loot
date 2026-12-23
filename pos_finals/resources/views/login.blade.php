<!DOCTYPE html>
<html lang="en">
    <head>
        <meta charset="UTF-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <meta http-equiv="X-UA-Compatible" content="ie=edge" />
        <link rel="stylesheet" href="/assets/css/login.min.css" />
        <link rel="stylesheet" href="/assets/css/login-9.css" />
        <link href="/assets/css/auth-customize.css" rel="stylesheet" />
        <title>Login</title>
        <style>
            body {
                background: black;
            }
        </style>
    </head>
    <body>
        <!-- Login - Bootstrap Brain Component -->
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
                                <hr class="border-primary-subtle mb-4" />
                                <h2 class="h1 mb-4 text-oloot-green">
                                    Get The Good O-LOOT
                                </h2>
                            </div>
                        </div>
                    </div>
                    <div class="col-12 col-md-6 col-xl-5">
                        <div class="card border-0 rounded-4">
                            <div class="card-body p-3 p-md-4 p-xl-5">
                                <div class="row">
                                    <div class="col-12">
                                        <div class="mb-4">
                                            <h2 class="h3">Login</h2>
                                            <h3
                                                class="fs-6 fw-normal text-secondary m-0"
                                            >
                                                Enter your details to login.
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
                                    action="{{ url("/login") }}"
                                    method="POST"
                                >
                                    @csrf
                                    <div class="row gy-3 overflow-hidden">
                                        <div class="col-12">
                                            <div class="form-floating mb-3">
                                                <input
                                                    type="text"
                                                    class="form-control"
                                                    name="login"
                                                    id="userName"
                                                    placeholder="Username"
                                                    required
                                                    autocomplete="off"
                                                />
                                                <label
                                                    for="text"
                                                    class="form-label"
                                                >
                                                    Username
                                                </label>
                                                @error("login")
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
                                                    value=""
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
                                            <div class="d-grid">
                                                <button
                                                    class="btn btn-primary btn-lg"
                                                    type="submit"
                                                    href=""
                                                >
                                                    Log in
                                                </button>
                                            </div>
                                        </div>
                                    </div>
                                </form>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    </body>
</html>
