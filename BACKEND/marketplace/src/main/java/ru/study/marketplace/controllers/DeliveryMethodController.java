package ru.study.marketplace.controllers;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;
import ru.study.marketplace.models.DeliveryMethod;
import ru.study.marketplace.repositories.DeliveryMethodRepository;

import java.util.List;

@RestController
@RequestMapping("/api/delivery-methods")
@CrossOrigin(origins = "http://localhost:5173")
public class DeliveryMethodController {

    @Autowired
    private DeliveryMethodRepository deliveryMethodRepository;

    @GetMapping
    public List<DeliveryMethod> getAllDeliveryMethods() {
        return deliveryMethodRepository.findAll();
    }
}