<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class ContactInquiry extends Model
{
    protected $fillable = [
        'name', 'email', 'phone', 'organization', 'interest',
        'preferred_language', 'message', 'consent',
    ];

    protected function casts(): array
    {
        return ['consent' => 'boolean'];
    }
}
