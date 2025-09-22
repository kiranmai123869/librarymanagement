package dev.model;

import java.util.List;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import dev.repository.TransactionRepository;

@Service
public class TransactionService {

    @Autowired
    private TransactionRepository transactionRepository;

    public List<Transaction> getAllTransactions() {
        return transactionRepository.findAll();
    }

    public String addTransaction(Transaction transaction) {
        if (transactionRepository.existsById(transaction.getTransactionId())) {
            return "Transaction ID already exists!";
        }
        transactionRepository.save(transaction);
        return "Transaction added successfully!";
    }

    public String deleteTransaction(String transactionId) {
        if (!transactionRepository.existsById(transactionId)) {
            return "Transaction not found!";
        }
        transactionRepository.deleteById(transactionId);
        return "Transaction deleted successfully!";
    }
}