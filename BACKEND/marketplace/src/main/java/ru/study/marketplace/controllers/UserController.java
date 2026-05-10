package ru.study.marketplace.controllers;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;
import ru.study.marketplace.models.User;
import ru.study.marketplace.repositories.UserRepository;

import java.util.HashMap;
import java.util.Map;

@RestController
@RequestMapping("/api/users")
@CrossOrigin(origins = "http://localhost:5173")
public class UserController {

    @Autowired
    private UserRepository userRepository;

    @GetMapping("/{id}")
    public Object getUser(@PathVariable Long id) {

        return userRepository.findById(id)
                .map(user -> {

                    Map<String, Object> response = new HashMap<>();

                    response.put("id", user.getId());
                    response.put("nickname", user.getNickname());
                    response.put("email", user.getEmail());
                    response.put("login", user.getLogin());
                    response.put("phone", user.getPhone());
                    response.put("address", user.getAddress());

                    return response;
                })
                .orElse(Map.of(
                        "error", "Пользователь не найден"
                ));
    }
}