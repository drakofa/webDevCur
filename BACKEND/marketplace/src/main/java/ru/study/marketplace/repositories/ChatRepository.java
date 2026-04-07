package ru.study.marketplace.repositories;

import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;
import ru.study.marketplace.models.Chat;

public interface ChatRepository extends JpaRepository<Chat, Long>
{
    List<Chat> findBySenderIdOrReceiverId(Long senderId, Long receiverId);
}
