package dev.service;

import java.util.List;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import dev.model.AdminUser;
import dev.repository.AdminUserRepository;

@Service
public class AdminUserService {

    @Autowired
    private AdminUserRepository repository;

    public List<AdminUser> getAllUsers() {
        return repository.findAll();
    }

    public AdminUser addUser(AdminUser user) {
        return repository.save(user);
    }

    public void deleteUser(String email) {
        repository.deleteById(email);
    }
}