package dev.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import dev.model.Transaction;

@Repository
public interface TransactionRepository extends JpaRepository<Transaction, String> {
    // No additional methods needed; basic CRUD is handled by JpaRepository
}