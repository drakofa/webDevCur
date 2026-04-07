package ru.study.marketplace.repositories;

import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;
import ru.study.marketplace.models.ViewHistory;

public interface ViewHistoryRepository extends JpaRepository<ViewHistory,Long>
{
    List<ViewHistory> findByUserId(Long userId);

    List<ViewHistory> findByProductId(Long productId);
}
