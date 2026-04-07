package ru.study.marketplace.repositories;

import org.springframework.data.jpa.repository.JpaRepository;
import ru.study.marketplace.models.Category;

public interface CategoryRepository extends JpaRepository<Category, Long>{
}
