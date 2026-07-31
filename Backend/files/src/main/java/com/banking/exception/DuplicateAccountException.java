package com.banking.exception;

/**
 * Thrown when attempting to create an account with an already-registered email.
 */
public class DuplicateAccountException extends RuntimeException {
    public DuplicateAccountException(String message) {
        super(message);
    }
}
