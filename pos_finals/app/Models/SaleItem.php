<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Factories\HasFactory;

class SaleItem extends Model
{
    use HasFactory;

    protected $table = 'sales_items';

    //table col
    protected $fillable = [
        'sale_id',
        'product_id',
        'quantity',
        'unit_price_at_sale', 
        'line_total'
    ];

    //checks if the each item belongs to a sale
    public function sale()
    {
        return $this->belongsTo(Sale::class);
    }

    //checks if the each item belongs to a product
    public function product()
    {
        return $this->belongsTo(Product::class);
    }
}