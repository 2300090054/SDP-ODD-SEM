package com.klef.controller;

import com.klef.entity.UserEntity;
import com.klef.service.UserService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/users")
public class UserController {
    @Autowired
    private UserService userService;

    @GetMapping
    public List<UserEntity> getAll() {
        return userService.getAllUsers();
    }

    @GetMapping("/{id}")
    public UserEntity getById(@PathVariable Long id) {
        return userService.getUserById(id);
    }

    @PostMapping
    public UserEntity add(@RequestBody UserEntity user) {
        return userService.addUser(user);
    }

    @PutMapping("/{id}")
    public UserEntity update(@PathVariable Long id, @RequestBody UserEntity user) {
        return userService.updateUser(id, user);
    }

    @DeleteMapping("/{id}")
    public void delete(@PathVariable Long id) {
        userService.deleteUser(id);
    }

    @PostMapping("/login")
    public UserEntity login(@RequestBody Map<String, String> creds) {
        return userService.login(creds.get("email"), creds.get("password"));
    }

    @PostMapping("/register-donor")
    public UserEntity registerDonor(@RequestBody UserEntity donor) {
        return userService.registerDonor(donor);
    }

    @PutMapping("/update-password")
    public void updatePassword(@RequestBody Map<String, String> data) {
        userService.updatePassword(data.get("email"), data.get("newPassword"));
    }

    @GetMapping("/donors")
    public List<UserEntity> getDonors() {
        return userService.getDonors();
    }
}