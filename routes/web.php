<?php

use Illuminate\Support\Facades\Route;

/*
|--------------------------------------------------------------------------
| Web Routes
|--------------------------------------------------------------------------
|
| Here is where you can register web routes for your application. These
| routes are loaded by the RouteServiceProvider and all of them will
| be assigned to the "web" middleware group. Make something great!
|
*/

// Route::statamic('example', 'example-view', [
//    'title' => 'Example'
// ]);


Route::statamic('login', 'preview_login', [
    'layout' => 'layouts/login',
    'protect' => false,
]);
Route::statamic('legals', 'policies', ['layout' => 'layouts/layout']);
Route::statamic('privacy-notice', 'privacy_notice', [
    'layout' => 'layouts/layout',
]);
Route::statamic('privacy-shield-policy', 'privacy_shield', [
    'layout' => 'layouts/layout',
]);
Route::statamic('terms-of-use', 'privacy_terms', [
    'layout' => 'layouts/layout',
]);
Route::statamic('california-consumer-privacy-statement', 'privacy_ccps', [
    'layout' => 'layouts/layout',
]);
Route::statamic('cookie-policy', 'privacy_cookies', [
    'layout' => 'layouts/layout',
]);
