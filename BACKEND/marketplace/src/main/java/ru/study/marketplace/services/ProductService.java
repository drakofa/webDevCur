package ru.study.marketplace.services;

import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.multipart.MultipartFile;
import ru.study.marketplace.dto.ProductCreateDto;
import ru.study.marketplace.models.*;
import ru.study.marketplace.repositories.*;

import java.io.File;
import java.io.IOException;
import java.util.List;
import java.util.UUID;

@Service
@RequiredArgsConstructor // Автоматически создаст конструктор для внедрения репозиториев
public class ProductService {

    // Внедряем все необходимые репозитории
    private final ProductRepository productRepository;
    private final ProductPhotoRepository productPhotoRepository;
    private final CategoryRepository categoryRepository;
    private final ProductStatusRepository productStatusRepository;
    private final DeliveryMethodRepository deliveryMethodRepository;

    // Путь для сохранения картинок
    private final String UPLOAD_DIR = System.getProperty("user.dir") + "/uploads/";

    // Получить все товары
    public List<Product> getAllProducts() {
        return productRepository.findAll();
    }

    // Получить один товар
    public Product getProductById(Long id) {
        return productRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Товар не найден с id: " + id));
    }

    // Создать товар и сохранить его фото
    @Transactional // Если что-то пойдет не так (например, упадет сохранение фото), база откатит создание товара
    public Product createProduct(ProductCreateDto dto, MultipartFile[] photos) {
        try {
            // 1. Собираем сущность Product из DTO
            Product product = new Product();
            product.setTitle(dto.getTitle());
            product.setDescription(dto.getDescription());
            product.setPrice(dto.getPrice());

            // Находим связанные справочники в БД
            product.setCategory(categoryRepository.findById(dto.getCategoryId())
                    .orElseThrow(() -> new RuntimeException("Категория не найдена")));
            product.setStatus(productStatusRepository.findById(dto.getStatusId())
                    .orElseThrow(() -> new RuntimeException("Статус не найден")));
            product.setDeliveryMethod(deliveryMethodRepository.findById(dto.getDeliveryMethodId())
                    .orElseThrow(() -> new RuntimeException("Способ доставки не найден")));

            // Временный заглушечный юзер (заменишь на получение из сессии/JWT)
            User temporaryOwner = new User();
            temporaryOwner.setId(1L);
            product.setOwner(temporaryOwner);

            // Сохраняем сам товар
            Product savedProduct = productRepository.save(product);

            // 2. Если есть фотографии, сохраняем их
            if (photos != null && photos.length > 0) {
                saveProductPhotos(savedProduct, photos);
            }

            return savedProduct;

        } catch (IOException e) {
            throw new RuntimeException("Ошибка при сохранении файлов фотографий", e);
        }
    }

    // Выносим логику сохранения файлов в отдельный приватный метод для чистоты кода
    private void saveProductPhotos(Product savedProduct, MultipartFile[] photos) throws IOException {
        File uploadDir = new File(UPLOAD_DIR);
        if (!uploadDir.exists()) {
            uploadDir.mkdirs();
        }

        for (MultipartFile photo : photos) {
            if (!photo.isEmpty()) {
                String uniqueFileName = UUID.randomUUID().toString() + "_" + photo.getOriginalFilename();
                File destFile = new File(UPLOAD_DIR + uniqueFileName);

                // Физически сохраняем файл на диск
                photo.transferTo(destFile);

                // Записываем инфо о файле в БД
                ProductPhoto productPhoto = new ProductPhoto();
                productPhoto.setFileName(uniqueFileName);
                productPhoto.setProduct(savedProduct);

                productPhotoRepository.save(productPhoto);
            }
        }
    }
}