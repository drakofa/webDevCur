package ru.study.marketplace.models;

import jakarta.persistence.*;
import lombok.*;

@Entity
@Table(name = "delivery_methods")
@Getter @Setter
@NoArgsConstructor @AllArgsConstructor
public class DeliveryMethod
{
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String name;
}
