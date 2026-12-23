<?php

use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\AuthController;
use App\Http\Controllers\CustomerController;
use App\Http\Controllers\ProductController;
use App\Http\Controllers\SaleController;       
use App\Http\Controllers\PaymentController;    
                  
//Default Page
Route::get('/', function () {
    return redirect()->route('login');
});

Route::get('/login', [AuthController::class, 'showLogin'])->name('login');
Route::post('/login', [AuthController::class, 'login']);

Route::get('/register', [AuthController::class, 'showRegister'])->name('register');
Route::post('/register', [AuthController::class, 'register']);

Route::middleware(['auth'])->group(function () {

    //Cashier dashboard
    Route::get('/cashier-dashboard', [AuthController::class, 'cashierDashboard'])->name('cashier.dashboard');

    //Admin dashboard
    Route::get('/admin-dashboard', [AuthController::class, 'adminDashboard'])->name('admin.dashboard');

    //Logout
    Route::post('/logout', [AuthController::class, 'logout'])->name('logout');
    Route::get('/logout', [AuthController::class, 'logout']);

    //Customer-Admin
    Route::get('/customers-admin', [CustomerController::class, 'indexAdmin'])->name('customers-admin');
    Route::post('/customers-admin/add', [CustomerController::class, 'addAdmin'])->name('customers-admin.addAdmin');
    Route::put('customers-admin/edit/{id}', [CustomerController::class, 'editAdmin'])->name('customers-admin.editAdmin');
    Route::delete('/customers-admin/delete/{id}', [CustomerController::class, 'deleteAdmin'])->name('customers-admin.deleteAdmin');

    //Customer-Cashier
    Route::get('/customers-cashier', [CustomerController::class, 'indexCashier'])->name('customers-cashier');
    Route::post('/customers-cashier/add', [CustomerController::class, 'addCashier'])->name('customers-cashier.addCashier');
    Route::put('customers-cashier/edit/{id}', [CustomerController::class, 'editCashier'])->name('customers-cashier.editCashier');
    Route::delete('/customers-cashier/delete/{id}', [CustomerController::class, 'deleteCashier'])->name('customers-cashier.deleteCashier');

    //Product
    Route::get('/products', [ProductController::class, 'index'])->name('products');
    Route::post('/products/add', [ProductController::class, 'add'])->name('products.add');
    Route::put('/products/update/{id}', [ProductController::class, 'edit'])->name('products.edit');
    Route::delete('/products/delete/{id}', [ProductController::class, 'delete'])->name('products.delete');

    //Sales
    Route::get('/start-new-sale', [SaleController::class, 'create'])->name('start-new-sale');
    //Sale to checkout
    Route::post('/checkout', [SaleController::class, 'store'])->name('sales.store');

    //List all sales
    Route::get('/sales-admin', [SaleController::class, 'indexAdmin'])->name('sales.indexAdmin');

    //View sale details for admin
    Route::get('/sales-admin/{id}', [SaleController::class, 'showAdmin'])->name('sales.showAdmin');

    Route::get('/sales-cashier', [SaleController::class, 'indexCashier'])->name('sales.indexCashier');

    //View sale details for cashier
    Route::get('/sales-cashier/{id}', [SaleController::class, 'showCashier'])->name('sales.showCashier');
});