package com.banking.exception;

import java.math.BigDecimal;

/**
 * Thrown when a withdrawal is attempted with insufficient account balance.
 */
public class InsufficientFundsException extends RuntimeException {

    public InsufficientFundsException(BigDecimal requested, BigDecimal available) {
        super(String.format(
            "Insufficient funds. Requested: %.2f, Available: %.2f",
            requested, available
        ));
    }
}
