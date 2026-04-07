package ru.study.marketplace.models;

import jakarta.persistence.*;
import lombok.*;

@Entity
@Table(name = "product_photos")
@Getter @Setter
@NoArgsConstructor @AllArgsConstructor
public class ProductPhoto
{

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String fileName;

    @ManyToOne
    @JoinColumn(name = "product_id")
    private Product product;

}
