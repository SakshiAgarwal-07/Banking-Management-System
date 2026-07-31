package com.banking.service;

import com.banking.dto.AccountResponse;
import com.banking.dto.CreateAccountRequest;
import com.banking.exception.AccountNotFoundException;
import com.banking.exception.DuplicateAccountException;
import com.banking.exception.InsufficientFundsException;
import com.banking.model.Account;
import com.banking.repository.AccountRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.util.List;
import java.util.Random;
import java.util.stream.Collectors;

/**
 * Service layer containing all banking business logic.
 *
 * Key design decisions (great to discuss in interviews):
 * - @Transactional ensures atomicity on balance updates
 * - Business rules live here, NOT in the controller
 * - Returns DTOs to decouple the API from the DB model
 */
@Service
@RequiredArgsConstructor
@Slf4j
public class AccountService {

    private final AccountRepository accountRepository;

    // ─── Create Account ────────────────────────────────────────────────────────

    /**
     * Opens a new bank account.
     * Validates uniqueness of email and generates a unique account number.
     */
    @Transactional
    public AccountResponse createAccount(CreateAccountRequest request) {
        log.info("Creating account for email: {}", request.getEmail());

        if (accountRepository.existsByEmail(request.getEmail())) {
            throw new DuplicateAccountException(
                "An account with email '" + request.getEmail() + "' already exists."
            );
        }

        Account account = Account.builder()
                .accountHolderName(request.getAccountHolderName())
                .email(request.getEmail())
                .balance(request.getInitialDeposit())
                .accountType(request.getAccountType())
                .accountNumber(generateAccountNumber())
                .build();

        Account saved = accountRepository.save(account);
        log.info("Account created: {}", saved.getAccountNumber());
        return AccountResponse.from(saved);
    }

    // ─── Get Account ───────────────────────────────────────────────────────────

    public AccountResponse getAccountByNumber(String accountNumber) {
        Account account = findByAccountNumber(accountNumber);
        return AccountResponse.from(account);
    }

    public List<AccountResponse> getAllAccounts() {
        return accountRepository.findAll()
                .stream()
                .map(AccountResponse::from)
                .collect(Collectors.toList());
    }

    // ─── Deposit ───────────────────────────────────────────────────────────────

    /**
     * Deposits a positive amount into the account.
     * @Transactional guarantees the balance update is atomic.
     */
    @Transactional
    public AccountResponse deposit(String accountNumber, BigDecimal amount) {
        log.info("Depositing {} into account {}", amount, accountNumber);

        Account account = findByAccountNumber(accountNumber);
        account.setBalance(account.getBalance().add(amount));

        Account updated = accountRepository.save(account);
        log.info("New balance for {}: {}", accountNumber, updated.getBalance());
        return AccountResponse.from(updated);
    }

    // ─── Withdraw ──────────────────────────────────────────────────────────────

    /**
     * Withdraws an amount from the account.
     * Throws InsufficientFundsException if balance would go negative.
     */
    @Transactional
    public AccountResponse withdraw(String accountNumber, BigDecimal amount) {
        log.info("Withdrawing {} from account {}", amount, accountNumber);

        Account account = findByAccountNumber(accountNumber);

        if (account.getBalance().compareTo(amount) < 0) {
            throw new InsufficientFundsException(amount, account.getBalance());
        }

        account.setBalance(account.getBalance().subtract(amount));

        Account updated = accountRepository.save(account);
        log.info("New balance for {}: {}", accountNumber, updated.getBalance());
        return AccountResponse.from(updated);
    }

    // ─── Delete Account ────────────────────────────────────────────────────────

    @Transactional
    public void deleteAccount(String accountNumber) {
        Account account = findByAccountNumber(accountNumber);
        accountRepository.delete(account);
        log.info("Deleted account: {}", accountNumber);
    }

    // ─── Helpers ───────────────────────────────────────────────────────────────

    private Account findByAccountNumber(String accountNumber) {
        return accountRepository.findByAccountNumber(accountNumber)
                .orElseThrow(() -> new AccountNotFoundException(
                    "Account not found with number: " + accountNumber
                ));
    }

    /**
     * Generates a unique 10-digit account number.
     * Retries if a collision occurs (extremely unlikely in practice).
     */
    private String generateAccountNumber() {
        String number;
        do {
            number = String.valueOf(1_000_000_000L + new Random().nextLong(9_000_000_000L));
        } while (accountRepository.existsByAccountNumber(number));
        return number;
    }
}
