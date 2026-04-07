package ru.study.marketplace.models;

import jakarta.persistence.*;
import lombok.*;


@Entity
@Table(name = "product_statuses")
@Getter @Setter
@NoArgsConstructor @AllArgsConstructor
public class ProductStatus
{
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String name;
// что я думаю, чтож продаеться, продано, заблокировано
}
