<?php

namespace App\Http\Controllers;

use App\Http\Requests\StoreContactInquiryRequest;
use App\Models\ContactInquiry;
use Illuminate\Http\RedirectResponse;

class ContactController extends Controller
{
    public function __invoke(StoreContactInquiryRequest $request): RedirectResponse
    {
        ContactInquiry::create($request->safe()->except('website'));

        return back()->with(
            'success',
            'Thank you for reaching out. We received your message and will respond as soon as possible.',
        );
    }
}
