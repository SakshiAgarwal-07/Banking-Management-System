package com.banking.dto;

import com.banking.model.Account;
import jakarta.validation.constraints.*;
import lombok.Data;

import java.math.BigDecimal;

/**
 * Request payload for creating a new bank account.
 */
@Data
public class CreateAccountRequest {

    @NotBlank(message = "Account holder name is required")
    @Size(min = 2, max = 100, message = "Name must be between 2 and 100 characters")
    private String accountHolderName;

    @NotBlank(message = "Email is required")
    @Email(message = "Invalid email format")
    private String email;

    @NotNull(message = "Initial deposit is required")
    @DecimalMin(value = "0.00", inclusive = true, message = "Initial deposit cannot be negative")
    private BigDecimal initialDeposit;

    @NotNull(message = "Account type is required (SAVINGS or CURRENT)")
    private Account.AccountType accountType;
}
