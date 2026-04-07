package ru.study.marketplace.repositories;

import org.springframework.data.jpa.repository.JpaRepository;
import java.util.Optional;
import ru.study.marketplace.models.User;

public interface UserRepository extends JpaRepository<User, Long> {

    Optional<User> findByLogin(String login);

    Optional<User> findByEmail(String email);

    boolean existsByLogin(String login);
}