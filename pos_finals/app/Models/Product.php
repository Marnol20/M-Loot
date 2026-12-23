<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Product extends Model
{
    protected $table = 'products';

    //table col
    protected $fillable = [
        'name',
        'sku',
        'price',
        'quantity'
    ];
    public function saleItems()
    {
        return $this->hasMany(SaleItem::class);
    }
}
