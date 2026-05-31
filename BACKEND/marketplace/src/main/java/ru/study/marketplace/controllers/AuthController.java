package ru.study.marketplace.controllers;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import ru.study.marketplace.models.User;
import ru.study.marketplace.repositories.RoleRepository;
import ru.study.marketplace.repositories.UserRepository;

import java.util.Map;

@RestController
@RequestMapping("/api/auth")
@CrossOrigin(origins = "http://localhost:5173")
public class AuthController
{
    @Autowired
    private UserRepository userRepository;

    @Autowired
    private RoleRepository roleRepository;

    @PostMapping("/register")
    public String register(@RequestBody User user) {
        if (userRepository.existsByLogin(user.getLogin())) {
            return "Ошибка: Логин уже занят!";
        }

        // Находим роль "Пользователь" (ID 1), которую ты только что добавил в pgAdmin
        roleRepository.findById(1L).ifPresent(user::setRole);

        userRepository.save(user);
        return "Регистрация успешна!";
    }

    @PostMapping("/login")
    public ResponseEntity<?> login(@RequestBody Map<String, String> credentials) {
        String login = credentials.get("login");
        String password = credentials.get("password");

        return userRepository.findByLogin(login)
                .filter(u -> u.getPassword().equals(password))
                .map(u -> {
                    // Безопасно получаем ID роли, если она назначена пользователю
                    Long roleId = (u.getRole() != null) ? u.getRole().getId() : 1L;

                    return ResponseEntity.ok(
                            Map.of(
                                    "id", u.getId(),
                                    "nickname", u.getNickname(),
                                    "email", u.getEmail(),
                                    "role", roleId // ТЕПЕРЬ ОТПРАВЛЯЕМ ЧИСЛО (например, 3)
                            )
                    );
                })
                .orElse(
                        ResponseEntity.status(401)
                                .body(Map.of("error", "Неверный логин или пароль"))
                );
    }
}
