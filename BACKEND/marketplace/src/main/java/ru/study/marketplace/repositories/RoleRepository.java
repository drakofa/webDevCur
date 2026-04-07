package ru.study.marketplace.repositories;

import org.springframework.data.jpa.repository.JpaRepository;
import ru.study.marketplace.models.Role;

public interface RoleRepository extends JpaRepository<Role, Long>
{
    Role findByName(String name);
}
