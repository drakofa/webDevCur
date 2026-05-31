package ru.study.marketplace.repositories;

import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;
import ru.study.marketplace.models.Product;

public interface ProductRepository extends JpaRepository<Product, Long>
{
    List<Product> findByStatusId(Long statusId);

    List<Product> findByCategoryId(Long categoryId);

    List<Product> findByOwnerId(Long userId);

    List<Product> findByPriceBetween(Double min, Double max);

}
