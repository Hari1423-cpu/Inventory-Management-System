package com.inventory.inventory_backend;

import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;

public class PasswordHashGenerator {

    public static void main(String[] args) {

        BCryptPasswordEncoder encoder = new BCryptPasswordEncoder();

        String password = "Hari";

        String hashedPassword = encoder.encode(password);

        System.out.println(hashedPassword);
    }
}