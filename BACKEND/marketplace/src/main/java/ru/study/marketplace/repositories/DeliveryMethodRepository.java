package ru.study.marketplace.repositories;

import org.springframework.data.jpa.repository.JpaRepository;
import ru.study.marketplace.models.DeliveryMethod;

public interface DeliveryMethodRepository extends JpaRepository<DeliveryMethod, Long>
{

}
