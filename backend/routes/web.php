<?php

use Illuminate\Support\Facades\Route;

Route::get('/', function () {
    return view('welcome');
});

Route::get('/api/download', function(){
    return "ola otáriooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooo";
});