<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\Sale;
use App\Models\Product;
use App\Models\Customer;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Auth;

class SaleController extends Controller
{
    public function indexAdmin()
    {
        //pagination
        //use this only if for latest sale to be shown
        $sales = Sale::with('customer')->latest()->paginate(10);
        //$sales = Sale::with('customer')->orderBy('created_at')->paginate(10);
        
        //Route
        return view('sales-admin', compact('sales')); 
    }

public function showAdmin(Request $request, $id)
{
    //load all sale data/details
    $sale = Sale::with(['items.product', 'customer', 'user'])->findOrFail($id);

    //ajax model in the blade
    if ($request->has('ajax')) {
        return view('receipt-content', compact('sale'));
    }
    return view('receipt-content', compact('sale'));
}
public function indexCashier()
    {
        //pagination
        //use this only if for latest sale to be shown
        $sales = Sale::with('customer')->latest()->paginate(10); 
        //$sales = Sale::with('customer')->orderBy('created_at')->paginate(10);
        return view('sales-cashier', compact('sales')); 
    }

public function showCashier(Request $request, $id)
{
    //load all sale data/details
    $sale = Sale::with(['items.product', 'customer', 'user'])->findOrFail($id);

    //ajax model in the blade
    if ($request->has('ajax')) {
        return view('receipt-content', compact('sale'));
    }

    return view('receipt-content', compact('sale'));
}

    //Show the POS screen
    public function create()
    {
        return view('start-new-sale', [
            'customers' => Customer::all(),
            'products' => Product::all()
        ]);
    }

    //checkout
    public function store(Request $request) 
    {
        $items = json_decode($request->items_json, true);

        if (empty($items)) {
            return redirect()->back()->with('error', 'Cart is empty.');
        }

        try {
            return DB::transaction(function () use ($request, $items) {
                $verifiedItems = [];
                $subtotal = 0;

                foreach ($items as $item) {
                    $qty = (int) ($item['qty'] ?? 0);
                    $product = Product::lockForUpdate()->find($item['id'] ?? 0);
                    if (!$product || $qty <= 0) {
                        throw new \Exception('Invalid product or quantity.');
                    }
                    if ($qty > $product->quantity) {
                        throw new \Exception("Insufficient stock for {$product->name}. Only {$product->quantity} available.");
                    }
                    $unitPrice = (float) $product->price;
                    $lineTotal = round($qty * $unitPrice, 2);
                    $subtotal = round($subtotal + $lineTotal, 2);
                    $verifiedItems[] = [
                        'product' => $product,
                        'qty' => $qty,
                        'unit_price' => $unitPrice,
                        'line_total' => $lineTotal,
                    ];
                }

                $discountAmount = round(min($subtotal, max(0, (float) ($request->discount_amount ?? 0))), 2);
                $grandTotal = round($subtotal - $discountAmount, 2);
                $taxAmount = round($grandTotal - ($grandTotal / 1.12), 2);
                $amountReceived = round(max(0, (float) ($request->amount_received ?? 0)), 2);

                if ($amountReceived + 0.001 < $grandTotal) {
                    throw new \Exception('Insufficient payment amount.');
                }

                $changeGiven = round(max(0, $amountReceived - $grandTotal), 2);

                $sale = Sale::create([
                    'customer_id'     => $request->customer_id == 0 ? null : $request->customer_id,
                    'user_id'         => Auth::id(),
                    'subtotal'        => $subtotal,
                    'tax_amount'      => $taxAmount,
                    'tax_rate'        => 12,
                    'discount_amount' => $discountAmount,
                    'grand_total'     => $grandTotal,
                    'total_amount'    => $grandTotal,
                    'amount_received' => $amountReceived,
                    'change_given'    => $changeGiven,
                ]);

                foreach ($verifiedItems as $item) {
                    $sale->items()->create([
                        'product_id'         => $item['product']->id,
                        'quantity'           => $item['qty'],
                        'unit_price_at_sale' => $item['unit_price'],
                        'line_total'         => $item['line_total']
                    ]);

                    $item['product']->decrement('quantity', $item['qty']);
                }

                return redirect()->back()->with('print_sale', $sale->load('items.product', 'customer'));
            });
        } catch (\Exception $e) {
            return redirect()->back()->with('error', $e->getMessage());
        }
    }
}