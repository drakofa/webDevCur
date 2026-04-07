package ru.study.marketplace.repositories;

import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;
import ru.study.marketplace.models.ProductPhoto;


public interface ProductPhotoRepository extends JpaRepository<ProductPhoto, Long>
{
    List<ProductPhoto> findByProductId(Long productId);
}
