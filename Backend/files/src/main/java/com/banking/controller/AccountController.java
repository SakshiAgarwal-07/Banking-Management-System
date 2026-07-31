package com.banking.controller;

import com.banking.dto.AccountResponse;
import com.banking.dto.ApiResponse;
import com.banking.dto.CreateAccountRequest;
import com.banking.dto.TransactionRequest;
import com.banking.service.AccountService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

/**
 * REST Controller exposing banking operations via HTTP endpoints.
 *
 * Base URL: /api/v1/accounts
 *
 * Endpoints:
 *   POST   /api/v1/accounts                        → Create account
 *   GET    /api/v1/accounts                        → Get all accounts
 *   GET    /api/v1/accounts/{accountNumber}        → Get account by number
 *   POST   /api/v1/accounts/{accountNumber}/deposit    → Deposit
 *   POST   /api/v1/accounts/{accountNumber}/withdraw   → Withdraw
 *   DELETE /api/v1/accounts/{accountNumber}        → Delete account
 */
@RestController
@RequestMapping("/api/v1/accounts")
@RequiredArgsConstructor
public class AccountController {

    private final AccountService accountService;

    /**
     * POST /api/v1/accounts
     * Opens a new bank account.
     */
    @PostMapping
    public ResponseEntity<ApiResponse<AccountResponse>> createAccount(
            @Valid @RequestBody CreateAccountRequest request) {

        AccountResponse account = accountService.createAccount(request);
        return ResponseEntity
                .status(HttpStatus.CREATED)
                .body(ApiResponse.ok("Account created successfully", account));
    }

    /**
     * GET /api/v1/accounts
     * Returns all bank accounts.
     */
    @GetMapping
    public ResponseEntity<ApiResponse<List<AccountResponse>>> getAllAccounts() {
        List<AccountResponse> accounts = accountService.getAllAccounts();
        return ResponseEntity.ok(
            ApiResponse.ok("Accounts fetched successfully", accounts)
        );
    }

    /**
     * GET /api/v1/accounts/{accountNumber}
     * Returns details for a specific account.
     */
    @GetMapping("/{accountNumber}")
    public ResponseEntity<ApiResponse<AccountResponse>> getAccount(
            @PathVariable String accountNumber) {

        AccountResponse account = accountService.getAccountByNumber(accountNumber);
        return ResponseEntity.ok(
            ApiResponse.ok("Account fetched successfully", account)
        );
    }

    /**
     * POST /api/v1/accounts/{accountNumber}/deposit
     * Deposits money into an account.
     */
    @PostMapping("/{accountNumber}/deposit")
    public ResponseEntity<ApiResponse<AccountResponse>> deposit(
            @PathVariable String accountNumber,
            @Valid @RequestBody TransactionRequest request) {

        AccountResponse account = accountService.deposit(accountNumber, request.getAmount());
        return ResponseEntity.ok(
            ApiResponse.ok(
                "Deposited " + request.getAmount() + " successfully. New balance: " + account.getBalance(),
                account
            )
        );
    }

    /**
     * POST /api/v1/accounts/{accountNumber}/withdraw
     * Withdraws money from an account.
     */
    @PostMapping("/{accountNumber}/withdraw")
    public ResponseEntity<ApiResponse<AccountResponse>> withdraw(
            @PathVariable String accountNumber,
            @Valid @RequestBody TransactionRequest request) {

        AccountResponse account = accountService.withdraw(accountNumber, request.getAmount());
        return ResponseEntity.ok(
            ApiResponse.ok(
                "Withdrew " + request.getAmount() + " successfully. New balance: " + account.getBalance(),
                account
            )
        );
    }

    /**
     * DELETE /api/v1/accounts/{accountNumber}
     * Closes a bank account.
     */
    @DeleteMapping("/{accountNumber}")
    public ResponseEntity<ApiResponse<Void>> deleteAccount(
            @PathVariable String accountNumber) {

        accountService.deleteAccount(accountNumber);
        return ResponseEntity.ok(
            ApiResponse.ok("Account " + accountNumber + " closed successfully", null)
        );
    }
}
