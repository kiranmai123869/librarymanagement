package dev.controller;

import java.util.List;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;
import dev.model.AdminUser;
import dev.service.AdminUserService;

@RestController
@RequestMapping("/adminuser")
@CrossOrigin(origins = "http://localhost:5173")
public class AdminUserController {

    @Autowired
    private AdminUserService service;

    @GetMapping("/all")
    public List<AdminUser> getAllUsers() {
        return service.getAllUsers();
    }

    @PostMapping("/signup")
    public AdminUser addUser(@RequestBody AdminUser user) {
        return service.addUser(user);
    }

    @DeleteMapping("/delete/{email}")
    public String deleteUser(@PathVariable String email) {
        service.deleteUser(email);
        return "Deleted user " + email;
    }
}