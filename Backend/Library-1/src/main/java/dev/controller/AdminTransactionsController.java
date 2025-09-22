package dev.controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import dev.model.Transaction;
import dev.model.TransactionService;

@RestController
@RequestMapping("/admintransactions")
@CrossOrigin(origins = "http://localhost:5173") // React frontend
public class AdminTransactionsController {

    @Autowired
    private TransactionService transactionService;

    @GetMapping("/all")
    public List<Transaction> getAllTransactions() {
        return transactionService.getAllTransactions();
    }

    @PostMapping("/add")
    public String addTransaction(@RequestBody Transaction transaction) {
        return transactionService.addTransaction(transaction);
    }

    @DeleteMapping("/delete/{transactionId}")
    public String deleteTransaction(@PathVariable String transactionId) {
        return transactionService.deleteTransaction(transactionId);
    }
}