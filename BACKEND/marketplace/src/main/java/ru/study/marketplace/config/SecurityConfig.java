package ru.study.marketplace.config;

import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.config.annotation.web.configuration.EnableWebSecurity;
import org.springframework.security.web.SecurityFilterChain;
import org.springframework.web.cors.CorsConfiguration;

import java.util.List;

@Configuration
@EnableWebSecurity
public class SecurityConfig {

    @Bean
    public SecurityFilterChain securityFilterChain(HttpSecurity http) throws Exception {
        http
                .csrf(csrf -> csrf.disable()) // Отключаем CSRF для REST API
                .cors(cors -> cors.configurationSource(request -> {
                    CorsConfiguration config = new CorsConfiguration();
                    config.setAllowedOrigins(List.of("http://localhost:5173")); // Разрешаем твой React
                    config.setAllowedMethods(List.of("GET", "POST", "PUT", "DELETE", "OPTIONS"));
                    config.setAllowedHeaders(List.of("*"));
                    config.setAllowCredentials(true); // Разрешаем куки/сессии
                    return config;
                }))
                .authorizeHttpRequests(auth -> auth
                        .requestMatchers("/api/auth/**").permitAll() // Разрешаем вход и регистрацию всем
                        .requestMatchers("/api/products/**").permitAll() // Товары доступны всем (для просмотра)
                        .requestMatchers("/api/users/**").permitAll() // разрешение на просмотр профиля пользователя

                        .requestMatchers("/api/categories", "/api/categories/**").permitAll()
                        .requestMatchers("/api/statuses", "/api/statuses/**").permitAll()
                        .requestMatchers("/api/delivery-methods", "/api/delivery-methods/**").permitAll()

                        .requestMatchers("/images/**").permitAll()
                        .anyRequest().authenticated() // Остальное только для залогиненных
                );

        return http.build();
    }
}