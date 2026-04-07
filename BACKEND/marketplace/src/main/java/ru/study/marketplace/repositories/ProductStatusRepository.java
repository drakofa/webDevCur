package ru.study.marketplace.repositories;

import org.springframework.data.jpa.repository.JpaRepository;
import ru.study.marketplace.models.ProductStatus;

public interface ProductStatusRepository extends JpaRepository<ProductStatus, Long>
{
    ProductStatus findByName(String name);
}
