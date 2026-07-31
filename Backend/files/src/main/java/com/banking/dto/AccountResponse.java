package com.banking.dto;

import com.banking.model.Account;
import lombok.Data;

import java.math.BigDecimal;
import java.time.LocalDateTime;

/**
 * Account details returned in API responses.
 * We use a DTO instead of the entity directly to control
 * what data is exposed and to decouple the API from the DB schema.
 */
@Data
public class AccountResponse {

    private Long id;
    private String accountNumber;
    private String accountHolderName;
    private String email;
    private BigDecimal balance;
    private Account.AccountType accountType;
    private LocalDateTime createdAt;

    /**
     * Static factory: converts an Account entity to an AccountResponse DTO.
     */
    public static AccountResponse from(Account account) {
        AccountResponse res = new AccountResponse();
        res.setId(account.getId());
        res.setAccountNumber(account.getAccountNumber());
        res.setAccountHolderName(account.getAccountHolderName());
        res.setEmail(account.getEmail());
        res.setBalance(account.getBalance());
        res.setAccountType(account.getAccountType());
        res.setCreatedAt(account.getCreatedAt());
        return res;
    }
}
