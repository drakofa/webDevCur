package ru.study.marketplace.controllers;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;
import ru.study.marketplace.models.Product;
import ru.study.marketplace.repositories.ProductRepository;

import java.util.List;
@RestController
@RequestMapping("/api/products")
// Разрешаем фронтенду на Vite (порт 5173) обращаться к бэкенду
@CrossOrigin(origins = "http://localhost:5173")
public class ProductController {
    @Autowired
    private ProductRepository productRepository;

    // Получить все объявления
    @GetMapping
    public List<Product> getAllProducts() {
        return productRepository.findAll();
    }

    // Получить одно объявление по ID
    @GetMapping("/{id}")
    public Product getProductById(@PathVariable Long id) {
        return productRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Товар не найден"));
    }
}
