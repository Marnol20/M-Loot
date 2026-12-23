<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Factories\HasFactory;

class Sale extends Model
{
    use HasFactory;
    
    //table col
    protected $fillable = [
        'customer_id',
        'user_id',
        'subtotal',
        'discount_amount',
        'tax_rate',
        'tax_amount',
        'grand_total',
        'total_amount',
        'amount_received',
        'change_given'
    ];

    public function items()
    {
        return $this->hasMany(SaleItem::class, 'sale_id');
    }

    public function customer()
    {
        return $this->belongsTo(Customer::class);
    }

    public function user()
    {
        return $this->belongsTo(User::class);
    }
}