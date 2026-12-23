<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\Product;

class ProductController extends Controller
{
    //Product pagination
    public function index()
    {
        $products = Product::paginate(10);

        return view('products', compact('products'));
    }

    public function add(Request $request)
    {
        $request->validate([
            'name' => 'required|string|max:255|unique:products,name',
            'sku' => 'required|string|max:255|unique:products,sku',
            'price' => 'required|numeric|min:0|max:999999.99',
            'quantity' => 'required|integer|min:0',
        ]);

        Product::create([
            'name' => $request->name,
            'sku' => $request->sku,
            'price' => $request->price,
            'quantity' => $request->quantity,
        ]);

        return redirect()->route('products')->with('success', 'Product added successfully!');
    }

    public function edit(Request $request, $id)
    {
        $request->validate([
            'name' => 'required|string|max:255|unique:products,name,' . $id,
            'sku' => 'required|string|max:255|unique:products,sku,' . $id,
            'price' => 'required|numeric|min:0',
            'quantity' => 'required|integer|min:0',
        ]);

        Product::where('id', $id)->update([
            'name' => $request->name,
            'sku' => $request->sku,
            'price' => $request->price,
            'quantity' => $request->quantity,
        ]);

        return redirect()->route('products')->with('success', 'Product updated successfully!');
    }

    public function delete($id)
    {
        //Find the product first
        $product = Product::findOrFail($id);

        //Check if the product has any associated sale items
        if ($product->saleItems()->exists()) {
            return redirect()->route('products')
                ->with('error', 'Cannot delete product: This item is linked to existing transaction records.');
        }
        $product->delete();

        return redirect()->route('products')->with('success', 'Product deleted successfully!');
    }
}
