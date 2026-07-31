package com.banking.exception;

/**
 * Thrown when a requested account cannot be found.
 */
public class AccountNotFoundException extends RuntimeException {
    public AccountNotFoundException(String message) {
        super(message);
    }
}
