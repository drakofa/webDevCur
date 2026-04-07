package ru.study.marketplace.models;


import jakarta.persistence.*;
import lombok.*;


@Entity
@Table(name = "view_history")
@Getter @Setter
@NoArgsConstructor @AllArgsConstructor
public class ViewHistory
{
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne
    @JoinColumn(name = "user_id")
    private User user;

    @ManyToOne
    @JoinColumn(name = "product_id")
    private Product product;
}
