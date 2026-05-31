package ru.study.marketplace.controllers;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;
import ru.study.marketplace.dto.ProductCreateDto;
import ru.study.marketplace.models.Product;
import ru.study.marketplace.repositories.ProductRepository;
import ru.study.marketplace.services.ProductService;

import java.util.List;

@RestController
@RequestMapping("/api/products")
@CrossOrigin(origins = "http://localhost:5173")// Разрешаем фронтенду на Vite (порт 5173) обращаться к бэкенду
public class ProductController {

    @Autowired
    private ProductService productService; // Внедряем сервис вместо репозитория

    //получить все обьявления
    @GetMapping
    public List<Product> getAllProducts() {
        return productService.getAllProducts();
    }

    // Получить одно объявление по id, только id=1
    @GetMapping("/{id}")
    public Product getProductById(@PathVariable Long id) {
        return productService.getProductById(id);
    }

    // получить все товара, вне завичисо от id , работает только с модерацией
    @GetMapping("/moderator-all")
    public List<Product> getAllProductsForModerator() {
        return productService.getAllProductsForModerator();
    }

    // Создать товар (работает в связке с формой на React)
    @PostMapping(consumes = MediaType.MULTIPART_FORM_DATA_VALUE)
    public ResponseEntity<Product> createProduct(
            @RequestPart("product") ProductCreateDto dto,
            @RequestPart(value = "photos", required = false) MultipartFile[] photos) {

        Product createdProduct = productService.createProduct(dto, photos);
        return ResponseEntity.status(HttpStatus.CREATED).body(createdProduct);
    }


    ///  меняем товару значение на заблокировано
   @PutMapping("/{id}/status")
   public  ResponseEntity<Product> changeProductStatus(
           @PathVariable Long id,
           @RequestParam Long statusId) {
       Product updatedProduct = productService.changeProductStatus(id,statusId);
       return ResponseEntity.ok(updatedProduct);
   }

}
