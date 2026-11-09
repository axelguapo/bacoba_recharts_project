<?php

use Inertia\Testing\AssertableInertia as Assert;

test('returns a successful response', function () {
    $response = $this->get(route('home'));

    $response->assertOk()
        ->assertInertia(fn (Assert $page) => $page->component('charts'));
});

test('charts page is available', function () {
    $response = $this->get(route('charts'));

    $response->assertOk()
        ->assertInertia(fn (Assert $page) => $page->component('charts'));
});
