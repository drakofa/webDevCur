package ru.study.marketplace.models;

import com.fasterxml.jackson.annotation.JsonIgnoreProperties;
import jakarta.persistence.*;
import lombok.*;
import java.util.List; // Не забудь импорт!


@Entity
@Table(name = "products")
@Getter @Setter
@NoArgsConstructor @AllArgsConstructor
public class Product
{
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String title;
    private String description;
    private Double price;

    @ManyToOne
    @JoinColumn(name = "category_id")
    private Category category;

    @ManyToOne
    @JoinColumn(name = "status_id")
    private ProductStatus status;

    @ManyToOne
    @JoinColumn(name = "delivery_method_id")
    private DeliveryMethod deliveryMethod;

    @ManyToOne
    @JoinColumn(name = "user_id")
    @JsonIgnoreProperties({"products", "password"}) // Игнорируем список товаров юзера и его пароль
    private User owner;

    // СВЯЗЬ С ФОТОГРАФИЯМИ:
    // mappedBy = "product" указывает на поле 'product' в классе ProductPhoto
    // cascade = CascadeType.ALL удалит фотки из базы, если удалится товар
    // fetch = FetchType.EAGER заставит Hibernate сразу подтягивать фотки при запросе товара
    @OneToMany(mappedBy = "product", cascade = CascadeType.ALL, fetch = FetchType.EAGER)
    @JsonIgnoreProperties("product") // Предотвращаем бесконечную рекурсию при сериализации в JSON
    private List<ProductPhoto> photos;
}
