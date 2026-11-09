<?php

use App\Http\Controllers\DashboardController;
use App\Http\Controllers\Teams\TeamInvitationController;
use App\Http\Middleware\EnsureTeamMembership;
use Illuminate\Support\Facades\Route;
use Inertia\Inertia;

Route::get('/', function () {
    return Inertia::render('charts');
})->name('home');

Route::get('/dashboard', DashboardController::class)
    ->middleware(['auth', 'verified'])
    ->name('dashboard');

Route::get('/{current_team}/dashboard', DashboardController::class)
    ->middleware(['auth', 'verified', EnsureTeamMembership::class])
    ->name('dashboard.team');

Route::middleware('auth')->group(function () {
    Route::post('/invitations/{invitation}/accept', [TeamInvitationController::class, 'accept'])
        ->name('invitations.accept');
    Route::delete('/invitations/{invitation}/decline', [TeamInvitationController::class, 'decline'])
        ->name('invitations.decline');
});

Route::get('/charts', function () {
    return Inertia::render('charts');
})->name('charts');

require __DIR__.'/settings.php';