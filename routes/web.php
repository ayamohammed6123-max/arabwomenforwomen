<?php

use App\Http\Controllers\ContactController;
use Illuminate\Support\Facades\Route;

Route::inertia('/', 'home')->name('home');
Route::inertia('/about', 'about')->name('about');
Route::inertia('/programs', 'programs')->name('programs');
Route::inertia('/activities-events', 'activities-events')->name('activities-events');
Route::inertia('/impact', 'impact')->name('impact');
Route::inertia('/get-involved', 'get-involved')->name('get-involved');
Route::inertia('/partners', 'partners')->name('partners');
Route::inertia('/contact', 'contact')->name('contact');
Route::post('/contact', ContactController::class)
    ->middleware('throttle:6,1')
    ->name('contact.store');
