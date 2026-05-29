package ru.study.marketplace.controllers;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;
import ru.study.marketplace.models.ProductStatus;
import ru.study.marketplace.repositories.ProductStatusRepository;

import java.util.List;

@RestController
@RequestMapping("/api/statuses")
@CrossOrigin(origins = "http://localhost:5173")
public class ProductStatusController {

    @Autowired
    private ProductStatusRepository productStatus;

    @GetMapping
    public List<ProductStatus> getAllStatuses() {
        return productStatus.findAll();
    }
}