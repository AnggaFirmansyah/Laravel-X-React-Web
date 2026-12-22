<?php

namespace App\Actions\Fortify;

use App\Concerns\PasswordValidationRules;
use App\Concerns\ProfileValidationRules;
use App\Models\User;
use Illuminate\Support\Facades\Validator;
use Illuminate\Support\Str;
use Laravel\Fortify\Contracts\CreatesNewUsers;

class CreateNewUser implements CreatesNewUsers
{
    use PasswordValidationRules, ProfileValidationRules;

    /**
     * Validate and create a newly registered user.
     *
     * @param  array<string, string>  $input
     */
    public function create(array $input): User
    {
        $normalized = [
            ...$input,
            'name' => trim((string) ($input['name'] ?? '')),
            'email' => Str::lower(trim((string) ($input['email'] ?? ''))),
        ];

        Validator::make($normalized, [
            'name' => $this->nameRules(),
            'email' => $this->emailRules(),
            'password' => $this->passwordRules(),
        ])->validate();

        return User::create([
            'name' => $normalized['name'],
            'email' => $normalized['email'],
            'password' => $normalized['password'],
        ]);
    }
}
