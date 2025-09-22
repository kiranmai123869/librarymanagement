package dev.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import dev.model.AdminUser;

@Repository
public interface AdminUserRepository extends JpaRepository<AdminUser, String> {
}